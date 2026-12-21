const CACHE_NAME = "shriyansh-portfolio-v37";
const CORE_ASSETS = [
    "index.html", "about.html", "experience.html", "projects.html", "skills.html",
    "certifications.html", "assistant.html", "resume.html", "contact.html", "404.html",
    "styles.css", "dots.css", "home.css", "guard.js", "dots.js", "home.js", "home-ui.js",
    "portfolio-source.js", "script.js", "email_script.js", "manifest.webmanifest",
    "vendor/three.module.min.js", "vendor/gsap.min.js", "vendor/ScrollTrigger.min.js",
    "vendor/fonts/geist.woff2", "vendor/fonts/geist-mono.woff2", "vendor/fonts/instrument-serif.woff2",
    "vendor/fontawesome/css/all.min.css",
    "vendor/fontawesome/webfonts/fa-solid-900.woff2", "vendor/fontawesome/webfonts/fa-brands-400.woff2",
    "vendor/fontawesome/webfonts/fa-regular-400.woff2",
    "Images/HeaderLogo.png", "Images/Image.jpg", "Images/portrait-photo.jpg", "Images/portrait-map.png",
    "Images/linkedin-card.png", "Images/HL7Essential.jpg", "Images/HL7 FHIR.jpg", "Images/RhapsodyCore.jpg",
    "Images/ShriyanshResume_2026.pdf"
];

self.addEventListener("install", (event) => {
    // One missing file must never block the whole install
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => Promise.allSettled(CORE_ASSETS.map((asset) => cache.add(asset))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    const request = event.request;
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    // Only handle this site's own files; leave Formspree, GitHub and anything else alone
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(request)
            .then((response) => {
                if (response.ok && response.type === "basic") {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => undefined);
                }
                return response;
            })
            .catch(() => caches.match(request).then((cached) => {
                if (cached) return cached;
                if (request.mode === "navigate") return caches.match("index.html");
                return Response.error();
            }))
    );
});

self.addEventListener("message", (event) => {
    if (event.data === "SKIP_WAITING") self.skipWaiting();
});
