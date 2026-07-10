/* =====================================================
   CRENOVA STUDIO
   SCHOOL ERP DISCOVERY PORTAL

   FORM VALIDATION SYSTEM
===================================================== */

function showValidationError(message) {
    let existingAlert = document.querySelector(".validation-alert");
    if (existingAlert) {
        existingAlert.remove();
    }

    const alertBox = document.createElement("div");
    alertBox.className = "validation-alert";
    alertBox.innerHTML = `
        <strong>Please check:</strong>
        <p>${message}</p>
    `;

    const container = document.querySelector(".step-container");
    if (container) {
        container.prepend(alertBox);
        setTimeout(() => {
            alertBox.remove();
        }, 5000);
    }
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
    return /^[0-9+\s()-]{10,}$/.test(phone);
}

function validateCurrentStep() {
    if (typeof currentStep === "undefined") {
        return true;
    }

    if (currentStep === 0) {
        const schoolName = document.getElementById("schoolName");
        const schoolCategory = document.getElementById("schoolCategory");
        const studentPopulation = document.getElementById("studentPopulation");
        const contactPerson = document.getElementById("contactPerson");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const existingWebsite = document.getElementById("existingWebsite");

        if (!schoolName?.value.trim()) {
            showValidationError("Please enter your school name.");
            return false;
        }

        if (!schoolCategory?.value) {
            showValidationError("Please select your school category.");
            return false;
        }

        if (!studentPopulation?.value) {
            showValidationError("Please select the approximate student population.");
            return false;
        }

        if (!contactPerson?.value.trim()) {
            showValidationError("Please enter the contact person's name.");
            return false;
        }

        if (email?.value && !validateEmail(email.value)) {
            showValidationError("Please enter a valid email address.");
            return false;
        }

        if (phone?.value && !validatePhone(phone.value)) {
            showValidationError("Please enter a valid phone number.");
            return false;
        }

        if (existingWebsite?.value) {
            try {
                new URL(existingWebsite.value);
            } catch (error) {
                showValidationError("Please enter a valid website URL.");
                return false;
            }
        }
    }

    if (currentStep === 1) {
        const hasChallenges = document.querySelectorAll('input[name="challenge"]:checked').length > 0;
        if (document.getElementById("challengeOthersToggle")?.checked && !document.getElementById("challengeOthersText")?.value.trim()) {
            showValidationError("Please describe the other challenge.");
            return false;
        }
        if (!hasChallenges) {
            showValidationError("Please select at least one current challenge.");
            return false;
        }
    }

    if (currentStep === 3) {
        if (document.getElementById("featureOthersToggle")?.checked && !document.getElementById("featureOthersText")?.value.trim()) {
            showValidationError("Please describe the other feature.");
            return false;
        }
    }

    if (currentStep === 4) {
        const files = typeof getUploadedFiles === "function" ? getUploadedFiles() : {};
        const hasFile = Object.keys(files || {}).length > 0;
        if (hasFile) {
            const invalid = Object.values(files).find((file) => file.size > 5 * 1024 * 1024);
            if (invalid) {
                showValidationError("Uploaded files must be smaller than 5MB.");
                return false;
            }
        }
    }

    if (currentStep === 5) {
        if (!document.querySelector('input[name="timeline"]:checked')) {
            showValidationError("Please select a timeline.");
            return false;
        }

        if (!document.querySelector('input[name="budget"]:checked')) {
            showValidationError("Please select a budget range.");
            return false;
        }
    }

    if (currentStep === 6) {
        if (!document.getElementById("projectSuccessNotes")?.value.trim()) {
            showValidationError("Please tell us what would make this project successful for your school.");
            return false;
        }
    }

    return true;
}

const validationStyle = document.createElement("style");

validationStyle.innerHTML = `
.validation-alert {
    background:#fff3f3;
    border-left:5px solid #d93025;
    padding:18px 20px;
    border-radius:12px;
    margin-bottom:25px;
    color:#7a1c1c;
    animation:fadeUp .4s ease;
}

.validation-alert strong {
    display:block;
    margin-bottom:5px;
}

.validation-alert p {
    margin:0;
}
`;

document.head.appendChild(validationStyle);
