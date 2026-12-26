
// ===================================
// PORTFOLIO INITIALIZATION
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    // ===================================
    // LUCIDE ICON INITIALIZATION
    // ===================================

    function refreshIcons() {
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }

    refreshIcons();


    // ===================================
    // MOBILE NAVIGATION
    // ===================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function closeMobileMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

        if (window.lucide && typeof window.lucide.createIcons === "function") {
            menuToggle.innerHTML = '<i data-lucide="menu"></i>';
            refreshIcons();
        } else {
            menuToggle.textContent = "☰";
        }
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            if (window.lucide && typeof window.lucide.createIcons === "function") {
                menuToggle.innerHTML = isOpen
                    ? '<i data-lucide="x"></i>'
                    : '<i data-lucide="menu"></i>';

                refreshIcons();
            } else {
                menuToggle.textContent = isOpen ? "×" : "☰";
            }
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMobileMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });
    }


    // ===================================
    // FOOTER CURRENT YEAR
    // ===================================

    const footerCopyright = document.querySelector(
        ".footer-bottom p:first-child"
    );

    if (footerCopyright) {
        footerCopyright.textContent =
            `© ${new Date().getFullYear()} Sabbir Ahamed. All Rights Reserved.`;
    }


    // ===================================
    // PROFILE PHOTO ZOOM
    // ===================================

    const profilePhoto = document.getElementById("profilePhoto");
    const zoomIn = document.getElementById("zoomIn");
    const zoomOut = document.getElementById("zoomOut");
    const zoomReset = document.getElementById("zoomReset");

    let zoomLevel = 1;

    function updateZoom() {
        if (!profilePhoto) return;
        profilePhoto.style.transform = `scale(${zoomLevel})`;
    }

    if (profilePhoto && zoomIn && zoomOut && zoomReset) {

        zoomIn.addEventListener("click", function () {
            zoomLevel = Math.min(zoomLevel + 0.2, 3);
            updateZoom();
        });

        zoomOut.addEventListener("click", function () {
            zoomLevel = Math.max(zoomLevel - 0.2, 1);
            updateZoom();
        });

        zoomReset.addEventListener("click", function () {
            zoomLevel = 1;
            updateZoom();
        });
    }


    // ===================================
    // CINEMATIC VIDEO INTRO
    // ===================================

    const intro = document.getElementById("welcomeIntro");
    const video = document.getElementById("introVideo");
    const startButton = document.getElementById("startIntro");
    const overlay = document.getElementById("introOverlay");
    const skipButton = document.getElementById("skipIntro");

    if (intro && video && startButton && overlay && skipButton) {

        let introSeen = false;

        try {
            introSeen =
                sessionStorage.getItem("sabbirIntroSeen") === "true";
        } catch (error) {
            introSeen = false;
        }

        // Intro already played in this browser session
        if (introSeen) {

            intro.classList.add("hidden");

        } else {

            // Start video after button click
            startButton.addEventListener("click", async function () {

                overlay.style.display = "none";

                try {
                    video.currentTime = 0;
                    video.muted = false;

                    await video.play();

                } catch (error) {

                    console.error("Video playback failed:", error);

                    overlay.style.display = "flex";
                    startButton.textContent = "TRY AGAIN";
                }
            });


            // Close intro
            function closeVideoIntro() {

                video.pause();
                intro.classList.add("hidden");

                try {
                    sessionStorage.setItem("sabbirIntroSeen", "true");
                } catch (error) {
                    console.log("Session storage unavailable.");
                }
            }


            // Video finished
            video.addEventListener("ended", closeVideoIntro);


            // Skip intro
            skipButton.addEventListener("click", closeVideoIntro);
        }
    }

});
// CONTACT FORM AJAX SUBMISSION
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );
        const status = document.getElementById("contactFormStatus");

        const originalText = submitButton.innerText;

        submitButton.disabled = true;
        submitButton.innerText = "Sending...";
        status.textContent = "Please wait, sending your message...";
        status.style.color = "#facc15";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            const data = await response.json();

            if (!response.ok || data.success === false) {
                throw new Error("Message could not be sent.");
            }

            status.textContent = "✓ Message sent successfully!";
            status.style.color = "#22c55e";

            contactForm.reset();

        } catch (error) {
            status.textContent =
                "Message sending failed. Please try again.";
            status.style.color = "#ef4444";

        } finally {
            submitButton.disabled = false;
            submitButton.innerText = originalText;
        }
    });
}