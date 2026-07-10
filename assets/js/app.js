/* =====================================================
   CRENOVA STUDIO
   SCHOOL ERP DISCOVERY PORTAL

   MAIN APPLICATION SCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
    const startButtons = [
        document.getElementById("startAssessment"),
        document.getElementById("startAssessmentSecondary")
    ].filter(Boolean);

    const assessmentArea = document.getElementById("assessmentArea");
    const heroSection = document.querySelector(".hero-section");

    function openWizard() {
        if (heroSection) {
            heroSection.style.transition = "0.5s ease";
            heroSection.style.opacity = "0";
            heroSection.style.transform = "translateY(-20px)";
        }

        setTimeout(function () {
            if (heroSection) {
                heroSection.style.display = "none";
            }

            if (assessmentArea) {
                assessmentArea.hidden = false;
                assessmentArea.style.display = "block";
                assessmentArea.classList.add("page-enter");
                assessmentArea.scrollIntoView({ behavior: "smooth" });
            }

            if (typeof initializeWizard === "function") {
                initializeWizard();
            }
        }, heroSection ? 500 : 0);
    }

    function resetPortal() {
        if (assessmentArea) {
            assessmentArea.hidden = true;
            assessmentArea.style.display = "none";
        }

        if (heroSection) {
            heroSection.style.display = "";
            heroSection.style.opacity = "";
            heroSection.style.transform = "";
            heroSection.scrollIntoView({ behavior: "smooth" });
        }

        if (typeof initializeWizard === "function") {
            initializeWizard();
        }
    }

    startButtons.forEach((button) => {
        button.addEventListener("click", openWizard);
    });

    window.CrenovaPortal = {
        companyName: "CRENOVA STUDIO",
        whatsapp: "09048239391",
        email: "crenovastudio009@gmail.com",
        currentStep: 0,
        totalSteps: 9,
        formData: {},
        openWizard,
        resetPortal
    };
});
