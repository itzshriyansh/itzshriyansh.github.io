import * as THREE from "./vendor/three.module.min.js";

THREE.ColorManagement.enabled = false;

const DOT_COUNT = 66000;
const PHOTO_URL = "Images/portrait-photo.jpg";
const MAP_URL = "Images/portrait-map.png";
const EXPECTED_BYTES = { [PHOTO_URL]: 122048, [MAP_URL]: 356342 };

// Photo-space to world-space mapping for the 768 x 1024 portrait
const PX_TO_WORLD = 0.0066;
const ORIGIN_X = 368;
const ORIGIN_Y = 312;
const TOP_Y = 2.01;
const DEPTH_SCALE = 1.0;
const BUST_BOTTOM = TOP_Y - (1024 - ORIGIN_Y) * PX_TO_WORLD;

const TAN15 = Math.tan(THREE.MathUtils.degToRad(15));
const LOOK_Y = -0.15;
const LIGHT_PLANE_Z = 2.6;

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const page = document.querySelector(".page");
const stage = document.querySelector(".stage");
const loader = document.querySelector(".loader");
const counter = document.querySelector(".counter");
const label = document.querySelector(".label");
const ringSvg = document.querySelector(".ring");

/* ---------- Loader ring ---------- */
const ringDots = [];
for (let i = 0; i < 96; i++) {
    const a = (i / 96) * Math.PI * 2 - Math.PI / 2;
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", (92 * Math.cos(a)).toFixed(2));
    c.setAttribute("cy", (92 * Math.sin(a)).toFixed(2));
    c.setAttribute("r", "1.6");
    ringSvg.appendChild(c);
    ringDots.push(c);
}

function setProgress(p) {
    p = Math.max(0, Math.min(1, p));
    const pct = Math.round(p * 100);
    counter.textContent = String(pct).padStart(3, "0");
    loader.setAttribute("aria-valuenow", String(pct));
    for (let i = 0; i < ringDots.length; i++) {
        if (i / 96 < p) ringDots[i].setAttribute("data-on", "");
        else ringDots[i].removeAttribute("data-on");
    }
}

function fail(reason) {
    if (reason) console.warn("Portrait unavailable, showing the photo fallback:", reason);
    page.dataset.phase = "error";
    counter.textContent = "";
    label.textContent = "";
}

/* ---------- Download with real byte progress ---------- */
async function fetchAssets(urls, onProgress) {
    const loaded = {};
    const expected = { ...EXPECTED_BYTES };
    const report = () => {
        const done = Object.values(loaded).reduce((a, b) => a + b, 0);
        const total = Object.values(expected).reduce((a, b) => a + b, 0);
        onProgress(Math.min(0.99, done / total));
    };
    return Promise.all(urls.map(async (url) => {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`${url}: ${res.status}`);
        const length = Number(res.headers.get("content-length"));
        if (length) expected[url] = length;
        const reader = res.body.getReader();
        const chunks = [];
        loaded[url] = 0;
        for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            loaded[url] += value.length;
            report();
        }
        return new Blob(chunks, { type: res.headers.get("content-type") || "" });
    }));
}

async function readPixels(blob, keepColor) {
    const bmp = await createImageBitmap(blob, keepColor ? {} : { colorSpaceConversion: "none", premultiplyAlpha: "none" });
    const canvas = document.createElement("canvas");
    canvas.width = bmp.width;
    canvas.height = bmp.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(bmp, 0, 0);
    return { width: bmp.width, height: bmp.height, data: ctx.getImageData(0, 0, bmp.width, bmp.height).data };
}

/* ---------- Build the dots from the photo ---------- */
function mulberry32(seed) {
    return () => {
        seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function buildDots(photo, map) {
    const { width: W, height: H } = map;
    const rand = mulberry32(66000);
    const m = map.data;
    const p = photo.data;
    const depthAt = (x, y) => {
        x = Math.min(W - 1, Math.max(0, x | 0));
        y = Math.min(H - 1, Math.max(0, y | 0));
        return m[(y * W + x) * 4] / 255;
    };
    const toneAt = (x, y) => {
        x = Math.min(W - 1, Math.max(0, x | 0));
        y = Math.min(H - 1, Math.max(0, y | 0));
        return m[(y * W + x) * 4 + 1] / 255;
    };

    let area = 0;
    for (let i = 0; i < m.length; i += 4) if (m[i]) area++;

    // Jittered grid gives an even, blue-noise-like spread; weighted picking then thins the dark areas
    // so light and shadow read as stippling as well as brightness
    const cell = Math.sqrt(area / DOT_COUNT) * 0.66;
    const pool = [];
    for (let gy = 0; gy < H; gy += cell) {
        for (let gx = 0; gx < W; gx += cell) {
            const x = gx + rand() * cell;
            const y = gy + rand() * cell;
            if (x < W && y < H && depthAt(x, y) > 0 && m[((y | 0) * W + (x | 0)) * 4 + 2] < 100) pool.push(x, y);
        }
    }
    const candidates = pool.length / 2;

    // The sunglasses get their own finer grid so the frame, bridge and lenses stay crisp
    const glassCell = cell * 0.52;
    const glassDots = [];
    for (let gy = 0; gy < H; gy += glassCell) {
        for (let gx = 0; gx < W; gx += glassCell) {
            const x = gx + rand() * glassCell;
            const y = gy + rand() * glassCell;
            if (x >= W || y >= H) continue;
            const level = m[((y | 0) * W + (x | 0)) * 4 + 2];
            if (level < 100) continue;
            if (level > 245 && rand() > 0.45) continue;
            glassDots.push(x, y);
        }
    }
    const glassCount = glassDots.length / 2;
    const scores = new Float32Array(candidates);
    for (let i = 0; i < candidates; i++) {
        const x = pool[i * 2];
        const y = pool[i * 2 + 1];
        const ix = x | 0;
        const iy = y | 0;
        const glasses = m[(iy * W + ix) * 4 + 2] > 100;
        const weight = glasses ? 0.75 : iy < 470 ? Math.max(0.42, 0.1 + 0.9 * Math.pow(toneAt(ix, iy), 0.7)) : 0.1 + 0.9 * Math.pow(toneAt(ix, iy), iy < 610 ? 0.7 : 1.15);
        // Interleaved gradient noise acts as a blue-noise dither threshold, so tone reads as halftone
        const threshold = (52.9829189 * (((0.06711056 * x + 0.00583715 * y) % 1 + 1) % 1)) % 1;
        scores[i] = weight - threshold + rand() * 0.04;
    }
    const order = Array.from({ length: candidates }, (_, i) => i).sort((a, b) => scores[b] - scores[a]);
    order.length = Math.min(order.length, DOT_COUNT - glassCount);
    while (order.length < DOT_COUNT - glassCount) order.push(order[(rand() * candidates) | 0]);
    for (let i = 0; i < glassCount; i++) pool.push(glassDots[i * 2], glassDots[i * 2 + 1]);
    for (let i = 0; i < glassCount; i++) order.push(candidates + i);

    const position = new Float32Array(DOT_COUNT * 3);
    const normal = new Float32Array(DOT_COUNT * 3);
    const color = new Float32Array(DOT_COUNT * 3);
    const shade = new Float32Array(DOT_COUNT * 2);
    const tone = new Float32Array(DOT_COUNT);
    const part = new Float32Array(DOT_COUNT);
    const aRand = new Float32Array(DOT_COUNT);

    const k = (DEPTH_SCALE / PX_TO_WORLD) * 0.4;
    let glintMin = Infinity;
    let glintMax = -Infinity;

    for (let i = 0; i < DOT_COUNT; i++) {
        const px = pool[order[i] * 2];
        const py = pool[order[i] * 2 + 1];
        const ix = px | 0;
        const iy = py | 0;
        const o = (iy * W + ix) * 4;
        const depth = depthAt(px, py);
        const level = m[o + 2];
        const glasses = level > 100;

        const wx = (px - ORIGIN_X) * PX_TO_WORLD;
        const wy = TOP_Y - (py - ORIGIN_Y) * PX_TO_WORLD;
        const wz = (depth - 0.5) * DEPTH_SCALE;

        const gx = (depthAt(px + 3, py) - depthAt(px - 3, py)) / 6;
        const gy = (depthAt(px, py + 3) - depthAt(px, py - 3)) / 6;
        // Photo texture acts as a bump map so weave, hair and creases catch the light
        const tx = (toneAt(px + 2, py) - toneAt(px - 2, py)) / 4;
        const ty = (toneAt(px, py + 2) - toneAt(px, py - 2)) / 4;
        let nx = -gx * k - tx * 3.2;
        let ny = gy * k + ty * 3.2;
        if (level > 100) { nx *= 0.15; ny *= 0.15; }
        const nl = Math.hypot(nx, ny, 1);
        nx /= nl; ny /= nl;

        const r = p[o] / 255, g = p[o + 1] / 255, b = p[o + 2] / 255;
        const peak = Math.max(r, g, b, 0.001);

        let t = toneAt(px, py);
        if (py < 610) t = Math.pow(t, 0.65);
        const luma = 0.299 * r + 0.587 * g + 0.114 * b;
        // solid black lens body (sparse faint dots) with a thin bright outline
        const arm = false;
        if (level > 245) t = 0.05 + luma * 0.3;
        else if (glasses) t = 0.45;
        else if (py < 470) t = Math.max(t, 0.36);

        position.set([wx, wy, wz], i * 3);
        normal.set([nx, ny, 1 / nl], i * 3);
        color.set([r / peak, g / peak, b / peak], i * 3);
        tone[i] = t;
        part[i] = level > 245 ? 2 : glasses ? 1 : 0;
        aRand[i] = rand();
        const edge = Math.min(1, Math.max(0, (depth - 0.02) / 0.28));
        shade[i * 2] = 0;
        shade[i * 2 + 1] = 1 - edge * edge * (3 - 2 * edge);

        if (glasses) {
            glintMin = Math.min(glintMin, wx);
            glintMax = Math.max(glintMax, wx);
        }
    }

    return { position, normal, color, shade, tone, part, aRand, glintMin, glintMax };
}

/* ---------- Shaders ---------- */
const BUST_VERTEX = /* glsl */ `
    attribute float aRand;
    attribute vec2 aShade;
    attribute float aTone;
    attribute float aPart;
    attribute vec3 aCol;

    uniform float uTime, uAssemble, uSize, uGlint, uShine, uRingRadius, uFadeOn, uBottom, uFrameGain, uLensGain;
    uniform vec2 uHead;
    uniform vec3 uLight, uRingCenter;

    varying float vBright, vAlpha, vShine, vGlint, vLens;
    varying vec3 vCol;

    mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
    mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }

    void main() {
        vec3 p = position;
        vec3 n = normal;

        float head = smoothstep(-0.5, 0.25, p.y);
        mat3 R = rotY(uHead.x * (0.25 + 0.75 * head)) * rotX(uHead.y * head);
        vec3 pivot = vec3(0., -0.2, 0.);
        vec3 home = R * (p - pivot) + pivot;
        n = normalize(R * n);
        home += n * sin(uTime * 1.4 + aRand * 60.) * 0.006;

        float r2 = fract(sin(aRand * 91.7) * 43758.5453);
        float t = clamp((uAssemble - aRand * 0.45) / 0.55, 0., 1.);
        float e = t < 0.5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.;

        float ang = aRand * 6.2831853;
        float rad = uRingRadius * (1. + (r2 - 0.5) * 0.06);
        vec3 start = uRingCenter + vec3(sin(ang) * rad, cos(ang) * rad, 0.);
        vec3 pos = mix(start, home, e);
        pos += vec3(sin(aRand * 40. + uTime * 0.3), cos(aRand * 31.), 0.9 + r2 * 1.4) * sin(e * 3.14159265) * 0.45;

        vec3 toL = uLight - pos;
        float lit = max(dot(n, normalize(toL)), 0.) / (1. + dot(toL, toL) * 0.32);
        float key = max(dot(n, normalize(vec3(-0.5, 0.6, 0.7))), 0.);

        vec4 mv = modelViewMatrix * vec4(pos, 1.);
        float facing = normalize(normalMatrix * n).z;
        float rim = pow(1. - abs(facing), 3.);

        float base = 0.05 + pow(aTone, 0.8) * 0.85;
        float b = base * (0.8 + key * 0.3) + lit * (0.2 + aTone * 0.9) * 0.75 + rim * 0.12;
        b *= mix(0.55, 1., smoothstep(-0.3, 0.25, facing));
        b += aShade.y * (0.16 + key * 0.2) * (0.4 + aTone);
        if (aPart > 3.5) b *= uFrameGain * 1.15;
        else if (aPart > 1.5) b *= uLensGain;
        else if (aPart > 0.5) b *= uFrameGain;
        b *= 0.82 + r2 * 0.36;

        float glint = smoothstep(0.09, 0., abs(p.x - uGlint)) * min(aPart, 1.);
        b += glint * 1.2;

        float band = (R * (p - pivot) + pivot).y - (R * (p - pivot) + pivot).x * 0.5 - uShine;
        float shine = exp(-band * band * 4.);
        b += shine * 1.1;

        float fade = mix(1., smoothstep(uBottom, uBottom + 1.1, p.y), uFadeOn);

        vBright = b * fade * 1.1;
        vAlpha = mix(0.75, 1., e);
        vShine = shine;
        vGlint = glint;
        vLens = aPart;
        vCol = aCol;

        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * (0.5 + r2 * r2 * 0.6) * mix(1., 0.72, step(0.5, aPart)) * (1. + shine * 0.6) / -mv.z;
    }
`;

const BUST_FRAGMENT = /* glsl */ `
    uniform vec3 uInk, uBlue, uCream, uFrameCol, uLensCol, uArmCol;
    varying float vBright, vAlpha, vShine, vGlint, vLens;
    varying vec3 vCol;

    void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r2 = dot(c, c);
        if (r2 > 0.25) discard;
        float a = exp(-16. * r2) * vAlpha;
        vec3 ink = mix(uInk, vCol, 0.5);
        ink = mix(ink, uCream, vShine * 0.6);
        float arm = step(3.5, vLens);
        float lens = step(1.5, vLens) * (1. - arm);
        float frame = step(0.5, vLens) * (1. - step(1.5, vLens));
        ink = mix(ink, uFrameCol, frame * 0.85);
        ink = mix(ink, uLensCol, lens * 0.8);
        ink = mix(ink, uArmCol, arm * 0.9);
        ink = mix(ink, uBlue, vGlint * 0.5);
        vec3 c3 = ink * vBright * a;
        gl_FragColor = vec4(c3, max(c3.r, max(c3.g, c3.b)));
    }
`;

const LIGHT_VERTEX = /* glsl */ `
    uniform float uOn, uDpr;
    void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = 240. * uDpr * uOn / -mv.z;
    }
`;

const LIGHT_FRAGMENT = /* glsl */ `
    uniform vec3 uCream;
    void main() {
        float r = 2. * length(gl_PointCoord - 0.5);
        if (r > 1.) discard;
        float core = smoothstep(0.14, 0.08, r);
        float glow = exp(-4. * r) * 0.45 + exp(-12. * r) * 0.7;
        vec3 c3 = mix(uCream, vec3(1.), core) * (core + glow) * 0.55;
        gl_FragColor = vec4(c3, max(c3.r, max(c3.g, c3.b)));
    }
`;

const DUST_VERTEX = /* glsl */ `
    attribute float aRand;
    uniform float uTime, uSize, uOn;
    varying float vBright;
    void main() {
        vec3 p = position;
        p.y = mod(p.y + 6. + uTime * (0.03 + aRand * 0.05), 12.) - 6.;
        p.x += sin(uTime * 0.2 + aRand * 40.) * 0.15;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * (0.5 + aRand) / -mv.z;
        vBright = (0.1 + aRand * 0.18) * uOn;
    }
`;

const DUST_FRAGMENT = /* glsl */ `
    uniform vec3 uInk;
    varying float vBright;
    void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r2 = dot(c, c);
        if (r2 > 0.25) discard;
        vec3 c3 = uInk * vBright * exp(-16. * r2);
        gl_FragColor = vec4(c3, max(c3.r, max(c3.g, c3.b)));
    }
`;

/* ---------- Sunglasses: black frame, smoked lenses, sage marbled temple (as in the photo) ---------- */
const variant = { frame: "#d9e4cf", lens: "#8a948c", arm: "#d9e4cf", frameGain: 0.75, lensGain: 0.45 };

/* ---------- Scene ---------- */
function startScene(dots) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const renderer =     new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(dpr);
        renderer.setClearColor(0x0f110d, 0);
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    const target = new THREE.Vector3(0, LOOK_Y, 0);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(dots.position, 3));
    geometry.setAttribute("normal", new THREE.BufferAttribute(dots.normal, 3));
    geometry.setAttribute("aCol", new THREE.BufferAttribute(dots.color, 3));
    geometry.setAttribute("aShade", new THREE.BufferAttribute(dots.shade, 2));
    geometry.setAttribute("aTone", new THREE.BufferAttribute(dots.tone, 1));
    geometry.setAttribute("aPart", new THREE.BufferAttribute(dots.part, 1));
    geometry.setAttribute("aRand", new THREE.BufferAttribute(dots.aRand, 1));

    const hex = (v) => new THREE.Color(v);
    const bustUniforms = {
        uTime: { value: 0 },
        uAssemble: { value: reduced ? 1 : 0 },
        uSize: { value: 26 * dpr },
        uGlint: { value: -9 },
        uShine: { value: 99 },
        uHead: { value: new THREE.Vector2() },
        uLight: { value: new THREE.Vector3(-1.4, 1.2, 1.6) },
        uRingCenter: { value: new THREE.Vector3(0, LOOK_Y, 0) },
        uRingRadius: { value: 1 },
        uFadeOn: { value: 0 },
        uBottom: { value: BUST_BOTTOM },
        uFrameCol: { value: hex(variant.frame) },
        uLensCol: { value: hex(variant.lens) },
        uArmCol: { value: hex(variant.arm) },
        uFrameGain: { value: variant.frameGain },
        uLensGain: { value: variant.lensGain },
        uInk: { value: hex("#c9d4b8") },
        uBlue: { value: hex("#7fa8a3") },
        uCream: { value: hex("#f0e5c8") }
    };
    const additive = {
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendEquation: THREE.AddEquation,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneFactor,
        blendSrcAlpha: THREE.OneFactor,
        blendDstAlpha: THREE.OneFactor
    };

    const bust = new THREE.Points(geometry, new THREE.ShaderMaterial({
        ...additive, uniforms: bustUniforms, vertexShader: BUST_VERTEX, fragmentShader: BUST_FRAGMENT
    }));
    bust.frustumCulled = false;
    scene.add(bust);

    const lightUniforms = { uOn: { value: reduced ? 1 : 0 }, uDpr: { value: dpr }, uCream: { value: hex("#f0e5c8") } };
    const lightGeometry = new THREE.BufferGeometry();
    lightGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3));
    const lightPoint = new THREE.Points(lightGeometry, new THREE.ShaderMaterial({
        ...additive, uniforms: lightUniforms, vertexShader: LIGHT_VERTEX, fragmentShader: LIGHT_FRAGMENT
    }));
    lightPoint.frustumCulled = false;
    scene.add(lightPoint);

    const DUST = 900;
    const dustPos = new Float32Array(DUST * 3);
    const dustRand = new Float32Array(DUST);
    for (let i = 0; i < DUST; i++) {
        dustPos.set([Math.random() * 18 - 9, Math.random() * 12 - 6, Math.random() * 8 - 6], i * 3);
        dustRand[i] = Math.random();
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    dustGeometry.setAttribute("aRand", new THREE.BufferAttribute(dustRand, 1));
    const dustUniforms = {
        uTime: { value: 0 }, uSize: { value: 22 * dpr }, uOn: { value: reduced ? 1 : 0 }, uInk: { value: hex("#c9d4b8") }
    };
    const dust = new THREE.Points(dustGeometry, new THREE.ShaderMaterial({
        ...additive, uniforms: dustUniforms, vertexShader: DUST_VERTEX, fragmentShader: DUST_FRAGMENT
    }));
    dust.frustumCulled = false;
    scene.add(dust);

    function resize() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        const distance = Math.max(2.35 / TAN15, 1.95 / (TAN15 * camera.aspect));
        camera.position.set(0, LOOK_Y, distance);
        camera.lookAt(target);
        camera.updateProjectionMatrix();
        bustUniforms.uRingRadius.value = 92 * ((2 * distance * TAN15) / h);
        const viewBottom = LOOK_Y - distance * TAN15;
        bustUniforms.uFadeOn.value = viewBottom < BUST_BOTTOM - 0.1 ? 1 : 0;
    }
    resize();
    window.addEventListener("resize", resize);

    /* Pointer / light */
    const ndc = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -LIGHT_PLANE_Z);
    const hit = new THREE.Vector3();
    const lightTarget = new THREE.Vector3(1.9, 0.5, LIGHT_PLANE_Z);
    const headTarget = new THREE.Vector2();
    const head = new THREE.Vector2();
    let pointerActive = false;
    let pointerType = "mouse";
    let lastPointer = 0;

    const onPointer = (event) => {
        pointerType = event.pointerType || "mouse";
        pointerActive = true;
        lastPointer = performance.now();
        ndc.set((event.clientX / window.innerWidth) * 2 - 1, -(event.clientY / window.innerHeight) * 2 + 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { pointerActive = false; });

    /* Timeline */
    const clock = new THREE.Clock();
    let elapsed = 0;
    let ready = false;

    renderer.domElement.addEventListener("webglcontextlost", (event) => {
        event.preventDefault();
        renderer.setAnimationLoop(null);
        fail("WebGL context lost");
    });

    renderer.setAnimationLoop(() => {
        const dt = Math.min(clock.getDelta(), 0.05);
        elapsed += dt;
        const t = elapsed;

        const assemble = reduced ? 1 : Math.min(1, t / 2.6);
        bustUniforms.uAssemble.value = assemble;
        bustUniforms.uTime.value = reduced ? 0 : t;
        dustUniforms.uTime.value = reduced ? 0 : t;

        if (!ready && assemble > 0.55) {
            ready = true;
            page.dataset.phase = "ready";
        }

        if (!reduced) {
            const lightOn = Math.min(1, 1.6 * assemble);
            lightUniforms.uOn.value += (lightOn - lightUniforms.uOn.value) * (1 - Math.exp(-dt * 4));
            dustUniforms.uOn.value += (1 - dustUniforms.uOn.value) * (1 - Math.exp(-dt * 0.8));

            if (t > 2.34 && t < 4.54) {
                const s = (t - 2.34) / 2.2;
                bustUniforms.uShine.value = 2.8 - (1 - (1 - s) * (1 - s)) * 7.4;
            } else {
                bustUniforms.uShine.value = 99;
            }

            const tg = t - 4.6;
            if (tg >= 0 && tg % 4.2 < 0.9) {
                const f = (tg % 4.2) / 0.9;
                bustUniforms.uGlint.value = (dots.glintMin - 0.15) + f * (dots.glintMax - dots.glintMin + 0.3);
            } else {
                bustUniforms.uGlint.value = -9;
            }
        }

        const following = pointerActive && (pointerType !== "touch" || performance.now() - lastPointer < 1500);
        let lightRate = 5;
        let headRate = 3;
        if (following) {
            raycaster.setFromCamera(ndc, camera);
            if (raycaster.ray.intersectPlane(plane, hit)) lightTarget.copy(hit);
            headTarget.set(ndc.x * 0.42, ndc.y * 0.16);
        } else {
            lightTarget.set(1.9 * Math.sin(0.45 * t), 0.5 + 0.8 * Math.cos(0.33 * t), LIGHT_PLANE_Z);
            headTarget.set(0.3 * Math.sin(0.45 * t), 0.1 * Math.cos(0.33 * t));
            headRate = 1.5;
        }
        if (reduced) {
            bustUniforms.uLight.value.copy(lightTarget);
        } else {
            bustUniforms.uLight.value.lerp(lightTarget, 1 - Math.exp(-dt * lightRate));
            head.lerp(headTarget, 1 - Math.exp(-dt * headRate));
            bustUniforms.uHead.value.set(head.x, -head.y);
        }
        lightPoint.position.copy(bustUniforms.uLight.value);

        renderer.render(scene, camera);
    });
}

/* ---------- Boot ---------- */
async function boot() {
    try {
        setProgress(0);
        const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Portrait download timed out")), 30000));
        const [photoBlob, mapBlob] = await Promise.race([fetchAssets([PHOTO_URL, MAP_URL], setProgress), timeout]);
        const [photo, map] = await Promise.all([readPixels(photoBlob, true), readPixels(mapBlob, false)]);
        if (photo.width !== map.width || photo.height !== map.height) throw new Error("Portrait map size mismatch");
        const dots = buildDots(photo, map);
        setProgress(1);
        if (!reduced) await new Promise((resolve) => setTimeout(resolve, 380));
        startScene(dots);
    } catch (error) {
        fail(error);
    }
}

boot();
