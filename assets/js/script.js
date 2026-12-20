
document.addEventListener("DOMContentLoaded", () => {

    // BUSINESS WHATSAPP NUMBER
    // Replace this placeholder with the confirmed number.
    // Use international format without +, spaces or brackets.
    const BUSINESS_WHATSAPP = "27XXXXXXXXX";

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    // MOBILE NAVIGATION
    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("open");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
            });
        });

        document.addEventListener("click", event => {
            if (
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                mainNav.classList.remove("open");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
            }
        });
    }

    // AUTOMATIC FOOTER YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            const target = document.querySelector(href);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                // Close mobile navigation after selecting a section
                if (mainNav && menuToggle) {
                    mainNav.classList.remove("open");
                    menuToggle.classList.remove("active");
                    menuToggle.setAttribute("aria-expanded", "false");
                    menuToggle.setAttribute("aria-label", "Open navigation");
                }
            }
        });
    });

    // QUOTE FORM - WHATSAPP
    const quoteForm = document.getElementById("quoteForm");

    if (quoteForm) {
        quoteForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!quoteForm.reportValidity()) return;

            if (
                BUSINESS_WHATSAPP === "27XXXXXXXXX" ||
                !/^[0-9]{10,15}$/.test(BUSINESS_WHATSAPP)
            ) {
                alert(
                    "The business WhatsApp number has not been configured yet. Please add the correct number in script.js."
                );
                return;
            }

            const name = document.getElementById("customerName").value.trim();
            const phone = document.getElementById("customerPhone").value.trim();
            const email = document.getElementById("customerEmail").value.trim();
            const projectType = document.getElementById("projectType").value;
            const details = document.getElementById("projectDetails").value.trim();

            const message =
`Hello Tensons Custom Builds,

I'd like to request a quote for a project.

Full name: ${name}
Phone / WhatsApp: ${phone}
Email: ${email || "Not provided"}
Project type: ${projectType}

Project details:
${details}

Please get back to me with more information. Thank you.`;

            const whatsappURL =
                `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`;

            window.open(whatsappURL, "_blank", "noopener,noreferrer");
        });
    }

});
