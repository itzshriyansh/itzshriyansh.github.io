/* Single source of truth for reusable Shriyansh.io portfolio data. */
(() => {
    "use strict";

    window.PORTFOLIO_SOURCE = {
        site: {
            name: "Shriyansh.io",
            sentFrom: "Shriyansh.io portfolio"
        },
        profile: {
            fullName: "Shriyansh Singh",
            role: "Software Engineer II",
            headline: "Software Engineer II | Healthcare IT Specialist | Data Enthusiast",
            email: "singhshriyansh.official@gmail.com",
            phoneDisplay: "+91 910 683 6711",
            phoneE164: "+919106836711",
            currentCompany: "Philips",
            currentLocation: "Bangalore, India",
            birthPlace: "Varanasi, Uttar Pradesh, India"
        },
        social: {
            linkedinUrl: "https://www.linkedin.com/in/shriyansh-singh-connects-care",
            linkedinDisplay: "linkedin.com/in/shriyansh-singh-connects-care",
            githubUrl: "https://github.com/itzshriyansh",
            githubDisplay: "github.com/itzshriyansh",
            githubUsername: "itzshriyansh"
        },
        resume: {
            file: "Images/ShriyanshResume_2026.pdf",
            downloadName: "ShriyanshResume_2026.pdf",
            atsFile: "Images/ATS_Resume.pdf"
        },
        integrations: {
            formspree: {
                endpoint: "https://formspree.io/f/meewyagb",
                placeholderEndpoint: "https://formspree.io/f/replace-me",
                minimumMessageLength: 10,
                minimumSubmitDelayMs: 1200
            }
        },
        assets: {
            logo: "Images/HeaderLogo.png",
            certificates: {
                hl7Essentials: "Images/HL7Essential.jpg",
                rhapsodyCore: "Images/RhapsodyCore.jpg",
                hl7Fhir: "Images/HL7 FHIR.jpg"
            }
        }
    };
})();
