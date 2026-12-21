/* Contact form integration for Shriyansh.io using Formspree */
(() => {
    "use strict";

    const source = window.PORTFOLIO_SOURCE || {};
    const formspreeSource = source.integrations?.formspree || {};
    const profileSource = source.profile || {};
    const PLACEHOLDER_ENDPOINT = formspreeSource.placeholderEndpoint || "https://formspree.io/f/replace-me";
    const CONFIG = {
        directEmail: profileSource.email || "",
        minimumMessageLength: formspreeSource.minimumMessageLength || 10,
        minimumSubmitDelayMs: formspreeSource.minimumSubmitDelayMs || 1200
    };


    const fieldRules = {
        name: {
            message: "Please enter your name.",
            validate: (value) => value.trim().length >= 2
        },
        email: {
            message: "Please enter a valid email address.",
            validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        },
        subject: {
            message: "Please enter a subject.",
            validate: (value) => value.trim().length >= 3
        },
        message: {
            message: "Please enter a message with at least 10 characters.",
            validate: (value) => value.trim().length >= CONFIG.minimumMessageLength
        }
    };

    function getForm() {
        return document.getElementById("contactForm");
    }

    function firstNameOf(value) {
        const first = String(value || "").trim().split(/\s+/)[0].replace(/[^\p{L}\p{N}'\-]/gu, "");
        if (!first) return "there";
        return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
    }

    function thanksMessage(value) {
        return `Hey ${firstNameOf(value)}, your message just landed in my inbox. I'll get back to you soon. Talk soon!`;
    }

    function setMessage(message, type = "info") {
        const status = document.getElementById("formMessage");
        if (!status) return;

        status.textContent = message;
        status.className = `form-message ${type}`;
    }

    function setFieldError(field, message = "") {
        if (!field) return;

        const id = `${field.id}Error`;
        const error = document.getElementById(id) || field.parentElement?.querySelector(".form-error");

        field.setAttribute("aria-invalid", message ? "true" : "false");
        if (error) error.textContent = message;
    }

    function validateForm(form) {
        let valid = true;

        Object.entries(fieldRules).forEach(([name, rule]) => {
            const field = form.elements[name];
            const fieldValid = field && rule.validate(field.value);
            setFieldError(field, fieldValid ? "" : rule.message);
            valid = valid && Boolean(fieldValid);
        });

        return valid;
    }

    function getEndpoint(form) {
        return (formspreeSource.endpoint || form.dataset.formspreeEndpoint || form.getAttribute("action") || "").trim();
    }

    function validateEndpoint(endpoint) {
        return endpoint &&
            endpoint !== PLACEHOLDER_ENDPOINT &&
            /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
    }

    function setLoading(form, loading) {
        const button = form.querySelector('button[type="submit"]');
        if (!button) return;

        if (!button.dataset.originalHtml) {
            button.dataset.originalHtml = button.innerHTML;
        }

        button.disabled = loading;
        button.setAttribute("aria-busy", String(loading));
        button.innerHTML = loading
            ? '<span>Sending</span><i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i>'
            : button.dataset.originalHtml;
    }

    function isSpam(form) {
        const honeypot = form.elements._gotcha;
        const startedAt = Number(form.elements.started_at?.value || 0);
        const tooFast = startedAt && Date.now() - startedAt < CONFIG.minimumSubmitDelayMs;
        return Boolean(honeypot && honeypot.value.trim()) || tooFast;
    }

    function openMailFallback(form) {
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const subject = form.elements.subject.value.trim() || "Portfolio Inquiry";
        const message = form.elements.message.value.trim();
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

        window.location.href = `mailto:${CONFIG.directEmail}?subject=${encodeURIComponent(subject)}&body=${body}`;
    }

    async function sendFormspree(form) {
        const endpoint = getEndpoint(form);

        if (!validateEndpoint(endpoint)) {
            throw new Error("Formspree endpoint is not configured. Add your real Formspree endpoint in portfolio-source.js.");
        }

        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const subject = form.elements.subject.value.trim();
        const message = form.elements.message.value.trim();

        const data = new FormData();
        const clean = window.__clean || ((value, max) => String(value).trim().slice(0, max));
        data.append("name", clean(name, 80));
        data.append("email", clean(email, 120));
        data.append("_replyto", clean(email, 120));
        data.append("subject", clean(subject, 120));
        data.append("_subject", `Portfolio inquiry: ${clean(subject, 120)}`);
        data.append("message", clean(message, 2000));

        const response = await fetch(endpoint, {
            method: "POST",
            body: data,
            headers: {
                Accept: "application/json"
            }
        });

        const contentType = response.headers.get("content-type") || "";
        const payload = contentType.includes("application/json")
            ? await response.json()
            : {};

        if (!response.ok) {
            const fieldError = Array.isArray(payload.errors)
                ? payload.errors.map((error) => error.message || error.field).filter(Boolean).join(" ")
                : "";
            throw new Error(fieldError || payload.error || `Formspree returned HTTP ${response.status}`);
        }

        return payload;
    }

    async function sendMail(form) {
        if (!form) return false;

        setMessage("", "info");

        if (!validateForm(form)) {
            setMessage("Please fix the highlighted fields and try again.", "error");
            window.portfolioAudio?.play("error");
            return false;
        }

        if (isSpam(form)) {
            const spamName = form.elements.name?.value || "";
            form.reset();
            setMessage(thanksMessage(spamName), "success");
            window.portfolioAudio?.play("success");
            return true;
        }

        const cooldown = window.__sendGuard?.wait?.() || 0;
        if (cooldown) {
            setMessage(`Easy there. Give it ${cooldown}s before sending another message.`, "error");
            window.portfolioAudio?.play("error");
            return false;
        }

        const senderName = form.elements.name?.value || "";
        setLoading(form, true);
        setMessage("Sending your message...", "info");

        try {
            await sendFormspree(form);
            window.__sendGuard?.mark?.();
            form.reset();
            if (form.elements.started_at) form.elements.started_at.value = String(Date.now());
            setMessage(thanksMessage(senderName), "success");
            window.portfolioAudio?.play("success");
            return true;
        } catch (error) {
            console.error("Formspree submission failed.", error);
            setMessage(`${error.message} You can also email me directly using the email card.`, "error");
            window.portfolioAudio?.play("error");
            return false;
        } finally {
            setLoading(form, false);
        }
    }

    function bindValidation(form) {
        Object.keys(fieldRules).forEach((name) => {
            const field = form.elements[name];
            if (!field) return;

            field.addEventListener("blur", () => {
                const rule = fieldRules[name];
                setFieldError(field, rule.validate(field.value) ? "" : rule.message);
            });

            field.addEventListener("input", () => {
                if (field.getAttribute("aria-invalid") === "true") {
                    const rule = fieldRules[name];
                    setFieldError(field, rule.validate(field.value) ? "" : rule.message);
                }
            });
        });
    }

    function initContactForm() {
        const form = getForm();
        if (!form) return;
        if (form.dataset.contactBound === "true") return;
        form.dataset.contactBound = "true";

        const endpoint = getEndpoint(form);
        if (endpoint) {
            form.action = endpoint;
            form.dataset.formspreeEndpoint = endpoint;
        }

        if (form.elements.started_at) form.elements.started_at.value = String(Date.now());

        bindValidation(form);

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            sendMail(form);
        });
    }

    document.addEventListener("DOMContentLoaded", initContactForm);

    window.sendMail = sendMail;
    window.initPortfolioContactForm = initContactForm;
    window.formspreePortfolioConfig = {
        endpoint: getForm() ? getEndpoint(getForm()) : "",
        version: "1"
    };
})();
