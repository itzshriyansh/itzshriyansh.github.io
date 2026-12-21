/* Tiny safety layer loaded first on every page. No secrets live in this site. */
(() => {
    "use strict";

    // Clickjacking: this site must not be embedded in another site's frame.
    // Browsers often block a framed page from navigating the top window, so hide the content first.
    if (window.top !== window.self) {
        document.documentElement.style.display = "none";
        try { window.top.location.href = window.self.location.href; } catch (error) { /* stay hidden */ }
    }

    // Only ever trust known values from localStorage.
    try {
        const allowed = { "portfolio-theme": ["light", "dark"], "portfolio-sound": ["on", "off"] };
        Object.keys(allowed).forEach((key) => {
            const value = localStorage.getItem(key);
            if (value !== null && !allowed[key].includes(value)) localStorage.removeItem(key);
        });
    } catch (error) { /* storage unavailable */ }

    document.documentElement.classList.add("js");

    // Strip control characters and cap length before anything is sent anywhere.
    window.__clean = (value, max) => String(value == null ? "" : value)
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, "")
        .trim()
        .slice(0, max || 500);

    // Client-side cooldown so the contact form is harder to spam.
    const KEY = "portfolio-last-send";
    const COOLDOWN_MS = 45000;
    window.__sendGuard = {
        wait() {
            try {
                const left = COOLDOWN_MS - (Date.now() - Number(localStorage.getItem(KEY) || 0));
                return left > 0 ? Math.ceil(left / 1000) : 0;
            } catch (error) { return 0; }
        },
        mark() {
            try { localStorage.setItem(KEY, String(Date.now())); } catch (error) { /* ignore */ }
        }
    };

    // If scripts fail part-way, never leave sections invisible.
    window.addEventListener("load", () => {
        window.setTimeout(() => {
            const hidden = document.querySelectorAll(".reveal");
            if (hidden.length && !document.querySelector(".reveal.is-visible")) {
                hidden.forEach((node) => node.classList.add("is-visible"));
            }
        }, 4000);
    });
})();
