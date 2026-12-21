const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const page = document.querySelector(".page");

/* ---------- Click sounds (same preference key as the other pages) ---------- */
const AudioContextClass = window.AudioContext || window.webkitAudioContext;
const soundButton = document.querySelector(".sound-button");
const soundState = soundButton.querySelector("b");
let soundOn = localStorage.getItem("portfolio-sound") !== "off";
let audio = null;
let unlocked = false;
let lastSoundAt = 0;

const patterns = {
    open: [
        { from: 277.18, to: 415.3, start: 0, duration: 0.16, gain: 0.018, type: "sine", pan: -0.28, filter: 2200 },
        { from: 554.37, to: 659.25, start: 0.07, duration: 0.18, gain: 0.017, type: "triangle", pan: 0.18, filter: 3200 },
        { from: 830.61, to: 987.77, start: 0.15, duration: 0.24, gain: 0.012, type: "sine", pan: 0.32, filter: 4200 }
    ],
    click: [
        { from: 960, to: 1220, start: 0, duration: 0.055, gain: 0.013, type: "triangle", pan: -0.1, filter: 3600 },
        { from: 1760, to: 1420, start: 0.018, duration: 0.045, gain: 0.006, type: "sine", pan: 0.16, filter: 5200 }
    ],
    tick: [
        { from: 1500, to: 1900, start: 0, duration: 0.03, gain: 0.005, type: "sine", pan: 0, filter: 5200 }
    ],
    navigate: [
        { from: 329.63, to: 493.88, start: 0, duration: 0.14, gain: 0.017, type: "sine", pan: -0.28, filter: 2600 },
        { from: 739.99, to: 987.77, start: 0.055, duration: 0.16, gain: 0.012, type: "triangle", pan: 0.24, filter: 4200 }
    ],
    close: [
        { from: 830.61, to: 622.25, start: 0, duration: 0.075, gain: 0.012, type: "triangle", pan: 0.18, filter: 3400 },
        { from: 415.3, to: 277.18, start: 0.035, duration: 0.11, gain: 0.01, type: "sine", pan: -0.22, filter: 1800 }
    ],
    success: [
        { from: 523.25, to: 587.33, start: 0, duration: 0.1, gain: 0.016, type: "sine", pan: -0.25, filter: 3000 },
        { from: 659.25, to: 783.99, start: 0.07, duration: 0.12, gain: 0.015, type: "triangle", pan: 0.08, filter: 3900 },
        { from: 1046.5, to: 1318.51, start: 0.16, duration: 0.19, gain: 0.01, type: "sine", pan: 0.28, filter: 5200 }
    ]
};

function play(name) {
    if (!soundOn || !AudioContextClass) return;
    if (!audio) audio = new AudioContextClass();
    if (audio.state === "suspended" && !unlocked) return;
    const now = performance.now();
    if (now - lastSoundAt < (name === "tick" ? 40 : name === "click" ? 70 : 28)) return;
    lastSoundAt = now;

    const compressor = audio.createDynamicsCompressor();
    const master = audio.createGain();
    master.gain.value = 0.5;
    master.connect(compressor);
    compressor.connect(audio.destination);

    for (const tone of patterns[name] || patterns.click) {
        const start = audio.currentTime + 0.012 + tone.start;
        const end = start + tone.duration;
        const osc = audio.createOscillator();
        const filter = audio.createBiquadFilter();
        const gain = audio.createGain();
        osc.type = tone.type;
        osc.frequency.setValueAtTime(tone.from, start);
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, tone.to), end);
        filter.type = "lowpass";
        filter.frequency.value = tone.filter;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(tone.gain, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, end);
        osc.connect(filter);
        filter.connect(gain);
        if (audio.createStereoPanner) {
            const panner = audio.createStereoPanner();
            panner.pan.value = tone.pan;
            gain.connect(panner);
            panner.connect(master);
        } else {
            gain.connect(master);
        }
        osc.start(start);
        osc.stop(end + 0.03);
    }
}

function unlock() {
    if (!soundOn || !AudioContextClass) return;
    if (!audio) audio = new AudioContextClass();
    audio.resume().then(() => {
        const first = !unlocked;
        unlocked = true;
        if (first) play("open");
    }).catch(() => {});
}

function syncSound() {
    soundButton.setAttribute("aria-pressed", String(soundOn));
    soundButton.setAttribute("aria-label", soundOn ? "Turn click sounds off" : "Turn click sounds on");
    soundState.textContent = soundOn ? "On" : "Off";
}

soundButton.addEventListener("click", () => {
    if (soundOn) {
        play("close");
        soundOn = false;
    } else {
        soundOn = true;
        unlock();
        setTimeout(() => play("success"), 80);
    }
    localStorage.setItem("portfolio-sound", soundOn ? "on" : "off");
    syncSound();
});
syncSound();
window.portfolioAudio = { play, unlock, isEnabled: () => soundOn };

document.addEventListener("pointerdown", unlock, { once: true, passive: true });
document.addEventListener("keydown", unlock, { once: true });

document.addEventListener("click", (event) => {
    const el = event.target.closest("a, button, [role='button']");
    if (!el || el.closest(".sound-button")) return;
    const href = el.getAttribute("href");
    const internal = el.tagName === "A" && href && !href.startsWith("#") && !el.target && !/^(https?:|mailto:|tel:)/.test(href);
    if (internal && !event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0 && soundOn && unlocked) {
        event.preventDefault();
        play("navigate");
        setTimeout(() => { location.href = el.href; }, 170);
        return;
    }
    play("click");
}, { capture: true });

document.addEventListener("pointerover", (event) => {
    if (event.pointerType === "mouse" && event.target.closest(".menu a")) play("tick");
});

window.addEventListener("load", () => setTimeout(() => play("open"), 700), { once: true });

/* ---------- Menu ---------- */
const menu = document.querySelector(".menu");
const menuButton = document.querySelector(".menu-button");
const menuLabel = menuButton.querySelector("span");

function setMenu(open) {
    if (open) menu.setAttribute("data-open", "");
    else menu.removeAttribute("data-open");
    menu.inert = !open;
    menuButton.setAttribute("aria-expanded", String(open));
    menuLabel.textContent = open ? "Close" : "Menu";
    page.classList.toggle("menu-open", open);
    if (open) menu.querySelector("a").focus({ preventScroll: true });
}
setMenu(false);
menuButton.addEventListener("click", () => setMenu(!menu.hasAttribute("data-open")));
window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.hasAttribute("data-open")) {
        setMenu(false);
        menuButton.focus();
    }
});

/* ---------- Dot grid that wakes up around the cursor ---------- */
window.addEventListener("pointermove", (event) => {
    page.style.setProperty("--mx", `${event.clientX}px`);
    page.style.setProperty("--my", `${event.clientY}px`);
}, { passive: true });

/* ---------- Click burst: a little ring of dots ---------- */
if (!reduced) {
    window.addEventListener("pointerdown", (event) => {
        if (event.target.closest(".menu")) return;
        const count = 14;
        for (let i = 0; i < count; i++) {
            const dot = document.createElement("i");
            dot.className = "burst-dot";
            dot.style.left = `${event.clientX}px`;
            dot.style.top = `${event.clientY}px`;
            page.appendChild(dot);
            const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
            const dist = 26 + Math.random() * 38;
            dot.animate([
                { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                { transform: `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px)) scale(0.2)`, opacity: 0 }
            ], { duration: 600 + Math.random() * 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }).onfinish = () => dot.remove();
        }
    }, { passive: true });
}

/* ---------- Live Bangalore clock ---------- */
const clock = document.querySelector("[data-clock]");
function tickClock() {
    clock.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date());
}
tickClock();
setInterval(tickClock, 15000);

/* ---------- Tagline that decodes itself out of dots ---------- */
const scrambler = document.querySelector("[data-scramble]");
const phrases = [
    "Healthcare data, engineered to flow",
    "HL7 + FHIR, but make it smooth",
    "Messy clinical data → clean signal",
    "Integrations that actually ship"
];
const glyphs = "·•∙○◦+*";
let phraseIndex = 0;
let scrambling = 0;

function decode(text) {
    cancelAnimationFrame(scrambling);
    const total = 26;
    let frame = 0;
    const step = () => {
        const reveal = (frame / total) * text.length;
        scrambler.textContent = [...text].map((ch, i) => (ch === " " || i < reveal ? ch : glyphs[(Math.random() * glyphs.length) | 0])).join("");
        if (frame++ < total) scrambling = requestAnimationFrame(step);
    };
    step();
}

scrambler.textContent = phrases[0];
if (!reduced) {
    const start = () => {
        setInterval(() => {
            if (document.hidden) return;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            decode(phrases[phraseIndex]);
        }, 4600);
    };
    if (page.dataset.phase === "ready") start();
    else {
        const observer = new MutationObserver(() => {
            if (page.dataset.phase === "ready") {
                observer.disconnect();
                setTimeout(start, 2200);
            }
        });
        observer.observe(page, { attributes: true, attributeFilter: ["data-phase"] });
    }
}

/* ---------- Offline support ---------- */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").then((registration) => {
            registration.update().catch(() => undefined);
        }).catch(() => undefined);
    });
}
