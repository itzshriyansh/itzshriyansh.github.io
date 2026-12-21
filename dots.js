(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    /* Pointer-lit dot field (page backdrop) */
    let pending = false;
    let px = innerWidth / 2;
    let py = innerHeight * 0.3;
    window.addEventListener("pointermove", (event) => {
        px = event.clientX;
        py = event.clientY;
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            pending = false;
            root.style.setProperty("--mx", `${px}px`);
            root.style.setProperty("--my", `${py}px`);
        });
    }, { passive: true });

    /* Cards light their dots around the pointer */
    document.addEventListener("pointermove", (event) => {
        const card = event.target.closest?.(".story-card, .experience-card, .project-card, .skill-category, .achievement-card, .certificate-card, .activity-card, .proof-card, .learning-card, .stat-tile, .launch-card, .availability-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--cx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--cy", `${event.clientY - rect.top}px`);
    }, { passive: true });

    /* Click burst of dots */
    if (!reduced) {
        window.addEventListener("pointerdown", (event) => {
            if (event.button !== 0) return;
            const count = 12;
            for (let i = 0; i < count; i++) {
                const dot = document.createElement("i");
                dot.className = "burst-dot";
                dot.style.left = `${event.clientX}px`;
                dot.style.top = `${event.clientY}px`;
                document.body.appendChild(dot);
                const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
                const dist = 24 + Math.random() * 34;
                dot.animate([
                    { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                    { transform: `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px)) scale(0.2)`, opacity: 0 }
                ], { duration: 550 + Math.random() * 250, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }).onfinish = () => dot.remove();
            }
        }, { passive: true });
    }

    /* Dot-wave canvas inside each page hero */
    const heroes = new WeakMap();
    const STEP = 22;

    function mountHero(hero) {
        if (heroes.has(hero) || hero.querySelector(".hero-dots")) return;
        const canvas = document.createElement("canvas");
        canvas.className = "hero-dots";
        canvas.setAttribute("aria-hidden", "true");
        hero.prepend(canvas);
        const ctx = canvas.getContext("2d");
        const state = { visible: true, w: 0, h: 0, dpr: 1, mx: -999, my: -999 };
        heroes.set(hero, state);

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            state.dpr = Math.min(devicePixelRatio || 1, 2);
            state.w = rect.width;
            state.h = rect.height;
            canvas.width = Math.max(1, Math.round(rect.width * state.dpr));
            canvas.height = Math.max(1, Math.round(rect.height * state.dpr));
            ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
            if (reduced) draw(0);
        };

        const light = () => getComputedStyle(root).getPropertyValue("--dot-hot").trim() || "#d6ff57";
        let hot = light();
        const base = () => document.documentElement.dataset.theme === "light" ? "26,28,20" : "201,212,184";

        function draw(t) {
            ctx.clearRect(0, 0, state.w, state.h);
            const rgb = base();
            const cols = Math.ceil(state.w / STEP);
            const rows = Math.ceil(state.h / STEP);
            for (let j = 0; j <= rows; j++) {
                for (let i = 0; i <= cols; i++) {
                    const x = i * STEP + (j % 2) * (STEP / 2);
                    const y = j * STEP;
                    const wave = Math.sin(x * 0.011 + y * 0.007 + t * 0.0009) * 0.5 + 0.5;
                    const fade = Math.min(1, x / (state.w * 0.45) + 0.18);
                    let r = 0.7 + wave * 1.1 * fade;
                    let color = `rgba(${rgb},${(0.1 + wave * 0.28 * fade).toFixed(3)})`;
                    const dx = x - state.mx;
                    const dy = y - state.my;
                    const d = Math.hypot(dx, dy);
                    if (d < 180) {
                        const k = 1 - d / 180;
                        r += k * k * 3.2;
                        color = hot;
                        ctx.globalAlpha = 0.35 + k * 0.65;
                    }
                    ctx.beginPath();
                    ctx.arc(x, y, r, 0, Math.PI * 2);
                    ctx.fillStyle = color;
                    ctx.fill();
                    ctx.globalAlpha = 1;
                }
            }
        }

        let frame = 0;
        const loop = (t) => {
            if (!hero.isConnected) return;
            if (state.visible && !document.hidden) draw(t);
            frame = requestAnimationFrame(loop);
        };

        resize();
        new ResizeObserver(resize).observe(hero);
        new IntersectionObserver(([entry]) => { state.visible = entry.isIntersecting; }).observe(hero);
        hero.addEventListener("pointermove", (event) => {
            const rect = canvas.getBoundingClientRect();
            state.mx = event.clientX - rect.left;
            state.my = event.clientY - rect.top;
        }, { passive: true });
        hero.addEventListener("pointerleave", () => { state.mx = state.my = -999; });
        new MutationObserver(() => { hot = light(); }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
        if (!reduced) frame = requestAnimationFrame(loop);
    }

    function mountMarquee() {
        const footer = document.querySelector(".site-footer");
        if (!footer || document.querySelector(".dot-marquee")) return;
        const strip = document.createElement("div");
        strip.className = "dot-marquee";
        strip.setAttribute("aria-hidden", "true");
        const text = "HL7 \u2726 FHIR \u2726 EMR \u2726 Rhapsody \u2726 Philips IntelliBridge \u2726 Python \u2726 SQL \u2726 PowerBI \u2726 Bangalore \u2726 ";
        strip.innerHTML = `<span>${text.repeat(4)}</span>`;
        footer.before(strip);
    }

    function mount() {
        document.querySelectorAll(".page-hero").forEach(mountHero);
        mountMarquee();
    }

    mount();
    // Pages swap #main on soft navigation, so remount when a new hero appears
    new MutationObserver(() => {
        if (document.querySelector(".page-hero:not(:has(.hero-dots))")) mount();
    }).observe(document.body, { childList: true, subtree: true });
})();

/* LinkedIn card tilt */
(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.addEventListener("pointermove", (event) => {
        const link = event.target.closest?.(".linkedin-card-link");
        if (!link) return;
        const card = link.querySelector(".linkedin-card");
        const rect = link.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
        card.style.setProperty("--rx", `${(-y * 14).toFixed(2)}deg`);
    }, { passive: true });
    document.addEventListener("pointerout", (event) => {
        const link = event.target.closest?.(".linkedin-card-link");
        if (!link || link.contains(event.relatedTarget)) return;
        const card = link.querySelector(".linkedin-card");
        card.style.removeProperty("--ry");
        card.style.removeProperty("--rx");
    }, { passive: true });
})();

/* Full-time corporate work counter (experience page) */
(() => {
    const IST_OFFSET = 5.5 * 3600000;
    const fmt = new Intl.NumberFormat("en-IN");
    const pad = (n) => String(n).padStart(2, "0");
    let timerId = 0;

    function tick(root) {
        const [y, mo, d] = (root.dataset.since || "2023-05-11").split("-").map(Number);
        const startUtc = Date.UTC(y, mo - 1, d) - IST_OFFSET;
        const now = Date.now();
        const diff = Math.max(0, now - startUtc);

        const days = Math.floor(diff / 86400000);
        const rem = diff % 86400000;
        const hours = Math.floor(rem / 3600000);
        const minutes = Math.floor((rem % 3600000) / 60000);
        const seconds = Math.floor((rem % 60000) / 1000);

        // Calendar years / months / days measured in IST
        const a = new Date(startUtc + IST_OFFSET);
        const b = new Date(now + IST_OFFSET);
        let years = b.getUTCFullYear() - a.getUTCFullYear();
        let months = b.getUTCMonth() - a.getUTCMonth();
        let dayPart = b.getUTCDate() - a.getUTCDate();
        if (dayPart < 0) {
            months -= 1;
            dayPart += new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 0)).getUTCDate();
        }
        if (months < 0) { years -= 1; months += 12; }

        // Working days: Monday to Friday between the start date and today (inclusive)
        const fullWeeks = Math.floor(days / 7);
        let workdays = fullWeeks * 5;
        const startDow = a.getUTCDay();
        for (let i = 0; i <= days % 7; i++) {
            const dow = (startDow + fullWeeks * 7 + i) % 7;
            if (dow !== 0 && dow !== 6) workdays += 1;
        }

        const set = (key, value) => {
            const node = root.querySelector(`[data-wt="${key}"]`);
            if (node && node.textContent !== String(value)) node.textContent = value;
        };
        set("days", fmt.format(days));
        set("years", years);
        set("months", months);
        set("d", dayPart);
        set("h", pad(hours));
        set("m", pad(minutes));
        set("s", pad(seconds));
        set("weeks", fmt.format(Math.floor(days / 7)));
        set("workdays", fmt.format(workdays));
    }

    function mount() {
        const root = document.querySelector("[data-work-timer]");
        if (!root || root.dataset.running) return;
        root.dataset.running = "true";
        tick(root);
        window.clearInterval(timerId);
        timerId = window.setInterval(() => {
            if (!root.isConnected) { window.clearInterval(timerId); return; }
            if (!document.hidden) tick(root);
        }, 1000);
    }

    mount();
    new MutationObserver(() => {
        if (document.querySelector("[data-work-timer]:not([data-running])")) mount();
    }).observe(document.body, { childList: true, subtree: true });
})();

/* Funky layer: stickers, tape, headline highlights, scroll bar */
(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const PAGES = ["about", "experience", "projects", "skills", "certifications", "assistant", "resume", "contact"];

    const STICKERS = {
        about: [["Born in Varanasi", "", 74, 16, -6], ["Bangalore based", "is-ghost", 80, 44, 4], ["B.E. Computer Eng", "is-cream", 72, 70, -3]],
        experience: [["3.5+ yrs in healthcare IT", "", 70, 15, -5], ["HL7 + FHIR", "is-ghost", 82, 43, 5], ["ICU / OT rollouts", "is-cream", 72, 70, -4]],
        projects: [["Hospital-grade", "", 74, 16, -4], ["21-day Android app", "is-ghost", 72, 44, 5], ["Shipped, not slideware", "is-cream", 70, 70, -3]],
        skills: [["Python", "", 76, 16, -6], ["HL7 / FHIR", "is-ghost", 82, 44, 4], ["Rhapsody", "is-cream", 74, 70, -3]],
        certifications: [["3 Philips certs", "", 72, 16, -5], ["HL7 FHIR \u2713", "is-ghost", 80, 44, 4], ["Multiple top performer", "is-cream", 68, 70, -4]],
        assistant: [["Ask anything", "", 74, 16, -5], ["No cloud AI", "is-ghost", 80, 44, 5], ["TL;DR mode", "is-cream", 74, 70, -3]],
        resume: [["PDF ready", "", 74, 16, -5], ["Print friendly", "is-ghost", 80, 44, 4], ["Updated 2026", "is-cream", 74, 70, -3]],
        contact: [["Reply < 24h", "", 74, 16, -5], ["Remote friendly", "is-ghost", 80, 44, 4], ["Say hi", "is-cream", 78, 70, -3]]
    };
    const TAPES = {
        about: ["Healthcare technologist", "Builder energy", "Varanasi to Bangalore"],
        experience: ["Philips", "Altera", "Namah Softech Pvt. Ltd.", "BrainyBeam", "HL7", "FHIR"],
        projects: ["Case studies", "Hospital rollouts", "Sunrise EMR", "Capsule", "MDIP", "Dashboards"],
        skills: ["Python", "SQL", "HL7", "FHIR", "Rhapsody", "PowerBI", "Tableau", "AWS", "Git"],
        certifications: ["HL7 Essentials", "Rhapsody 6.x Core", "HL7 FHIR", "Forage", "PowerBI"],
        assistant: ["Ask Shri", "Prompt playground", "TL;DR", "Fun fact", "Why hire"],
        resume: ["Summary", "Experience", "Skills", "Education", "Certifications"],
        contact: ["Say hi", "Open to roles", "Collab friendly", "Remote worldwide"]
    };

    const progress = (() => {
        let bar = document.querySelector(".dot-progress");
        if (!bar) {
            bar = document.createElement("div");
            bar.className = "dot-progress";
            bar.setAttribute("aria-hidden", "true");
            document.body.appendChild(bar);
        }
        let pending = false;
        const update = () => {
            pending = false;
            const max = document.documentElement.scrollHeight - innerHeight;
            bar.style.setProperty("--p", max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
        };
        addEventListener("scroll", () => { if (!pending) { pending = true; requestAnimationFrame(update); } }, { passive: true });
        addEventListener("resize", update);
        return update;
    })();

    function highlightLastWord(el) {
        if (el.dataset.hl || el.querySelector(".hl")) return;
        el.dataset.hl = "1";
        const last = el.lastChild;
        if (!last || last.nodeType !== 3) return;
        const m = last.textContent.match(/^([\s\S]*?)(\S+?)([.!?,;:]*\s*)$/);
        if (!m) return;
        const span = document.createElement("span");
        span.className = "hl";
        span.textContent = m[2];
        last.textContent = m[1];
        el.append(span, document.createTextNode(m[3]));
    }

    function makeDraggable(node, bounds) {
        let sx = 0, sy = 0, ox = 0, oy = 0, drag = false;
        node.addEventListener("pointerdown", (event) => {
            drag = true;
            node.setPointerCapture(event.pointerId);
            node.classList.add("is-dragging");
            sx = event.clientX; sy = event.clientY;
            ox = parseFloat(node.style.getPropertyValue("--tx")) || 0;
            oy = parseFloat(node.style.getPropertyValue("--ty")) || 0;
            event.preventDefault();
        });
        node.addEventListener("pointermove", (event) => {
            if (!drag) return;
            const rect = bounds.getBoundingClientRect();
            const nr = node.getBoundingClientRect();
            let x = ox + event.clientX - sx;
            let y = oy + event.clientY - sy;
            const dx = x - ox, dy = y - oy;
            if (nr.left + dx < rect.left - 40) x = ox - (nr.left - rect.left + 40);
            if (nr.right + dx > rect.right + 40) x = ox + (rect.right + 40 - nr.right);
            if (nr.top + dy < rect.top) y = oy - (nr.top - rect.top);
            if (nr.bottom + dy > rect.bottom) y = oy + (rect.bottom - nr.bottom);
            node.style.setProperty("--tx", `${x}px`);
            node.style.setProperty("--ty", `${y}px`);
        });
        const end = () => { drag = false; node.classList.remove("is-dragging"); };
        node.addEventListener("pointerup", end);
        node.addEventListener("pointercancel", end);
    }

    function decorate() {
        const page = document.body.dataset.page;
        const hero = document.querySelector(".page-hero");

        document.querySelectorAll(".page-hero h1, .section-heading h2").forEach(highlightLastWord);

        if (hero && !hero.dataset.funky && PAGES.includes(page)) {
            hero.dataset.funky = "1";

            const index = document.createElement("div");
            index.className = "hero-index";
            index.setAttribute("aria-hidden", "true");
            index.innerHTML = `<b>${String(PAGES.indexOf(page) + 2).padStart(2, "0")}</b> / 09 \u2014 ${page}`;
            hero.appendChild(index);

            (STICKERS[page] || []).forEach(([text, cls, left, top, rot], i) => {
                const sticker = document.createElement("span");
                sticker.className = `sticker ${cls}`.trim();
                sticker.textContent = text;
                sticker.setAttribute("aria-hidden", "true");
                sticker.style.left = `${left}%`;
                sticker.style.top = `${top}%`;
                sticker.style.setProperty("--rot", `${rot}deg`);
                sticker.style.setProperty("--delay", `${i * 0.7}s`);
                hero.appendChild(sticker);
                makeDraggable(sticker, hero);
            });

            const words = TAPES[page];
            if (words && !hero.nextElementSibling?.classList.contains("tape-wrap")) {
                const wrap = document.createElement("div");
                wrap.className = "tape-wrap";
                wrap.setAttribute("aria-hidden", "true");
                const line = words.map((w) => `${w} \u2726`).join(" ");
                const mk = (alt) => `<div class="tape${alt ? " is-alt" : ""}"><span>${(line + " ").repeat(6)}</span></div>`;
                wrap.innerHTML = mk(false) + mk(true);
                hero.after(wrap);
            }
        }
        progress();
    }

    let queued = false;
    const schedule = () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => { queued = false; decorate(); });
    };

    decorate();
    new MutationObserver(() => {
        const hero = document.querySelector(".page-hero");
        const stale = document.querySelector(".page-hero:not([data-funky])") ||
            document.querySelector(".page-hero h1:not([data-hl]), .section-heading h2:not([data-hl])");
        if (hero && stale) schedule();
    }).observe(document.body, { childList: true, subtree: true });
})();
