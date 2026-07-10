/* =====================================================
   CRENOVA STUDIO
   SCHOOL ERP DISCOVERY PORTAL

   FORM SUBMISSION SYSTEM
===================================================== */

async function submitAssessment() {
    const confirmBox = document.getElementById("confirmReview");

    if (
        confirmBox &&
        typeof reviewConfirmed === "function" &&
        !reviewConfirmed()
    ) {
        showSubmitMessage("Please confirm that your information is correct.");
        return;
    }

    const portalData = window.CrenovaPortal?.formData || {};
    const form = document.getElementById("discoveryForm");
    if (!form) {
        showSubmitMessage("The submission form is unavailable.");
        return;
    }

    const formData = new FormData();
    formData.append("form-name", "school-erp-discovery-portal");
    formData.append(
        "subject",
        portalData.schoolName
            ? `New School ERP Discovery Portal submission - ${portalData.schoolName}`
            : "New School ERP Discovery Portal submission"
    );
    formData.append("school_name", portalData.schoolName || "");
    formData.append("school_category", portalData.schoolCategory || "");
    formData.append("student_population", portalData.studentPopulation || "");
    formData.append("contact_person", portalData.contactPerson || "");
    formData.append("email", portalData.email || "");
    formData.append("phone", portalData.phone || "");
    formData.append("existing_website", portalData.existingWebsite || "");
    formData.append("current_challenges", (portalData.challenges || []).join(", "));
    formData.append("challenge_others", portalData.challengeOthersText || "");
    formData.append("selected_modules", (portalData.modules || []).join(", "));
    formData.append("selected_features", (portalData.features || []).join(", "));
    formData.append("feature_others", portalData.featureOthersText || "");
    formData.append("timeline", portalData.timeline || "");
    formData.append("budget", portalData.budget || "");
    formData.append("additional_notes", portalData.additionalNotes || "");
    formData.append("project_success_notes", portalData.projectSuccessNotes || "");
    formData.append("submission_summary", buildSubmissionSummary(portalData));
    formData.append("submitted_from", "CRENOVA STUDIO School ERP Discovery Portal");

    const uploads = portalData.uploads || {};
    Object.keys(uploads).forEach((key) => {
        if (uploads[key] instanceof File) {
            formData.append(key, uploads[key], uploads[key].name);
        }
    });

    if (isLocalDevelopment()) {
        showSubmitMessage(
            "Local preview is ready, but submissions only complete after deployment to Netlify."
        );
        return;
    }

    showSubmitMessage("Sending your requirements...");

    try {
        const response = await fetch("/", {
            method: "POST",
            body: formData
        });

        if (response.ok) {
            clearDraft();
            if (typeof clearUploadedFiles === "function") {
                clearUploadedFiles();
            }
            showSuccess();
            return;
        }

        throw new Error("Submission failed");
    } catch (error) {
        console.error(error);
        showSubmitMessage(
            "Something went wrong. Please contact CRENOVA STUDIO directly."
        );
    }
}

function isLocalDevelopment() {
    const { protocol, hostname } = window.location;
    return (
        protocol === "file:" ||
        hostname === "localhost" ||
        hostname === "127.0.0.1" ||
        hostname === "::1"
    );
}

function buildSubmissionSummary(data) {
    const modules = Array.isArray(data.modules) ? data.modules.join(", ") : "";
    const challenges = Array.isArray(data.challenges) ? data.challenges.join(", ") : "";
    const features = Array.isArray(data.features) ? data.features.join(", ") : "";
    const uploads = data.uploads || {};

    return [
        `School Name: ${data.schoolName || "Not provided"}`,
        `School Category: ${data.schoolCategory || "Not provided"}`,
        `Student Population: ${data.studentPopulation || "Not provided"}`,
        `Contact Person: ${data.contactPerson || "Not provided"}`,
        `Email: ${data.email || "Not provided"}`,
        `Phone: ${data.phone || "Not provided"}`,
        `Existing Website: ${data.existingWebsite || "Not provided"}`,
        `Current Challenges: ${challenges || "Not provided"}`,
        `Challenge Notes: ${data.challengeOthersText || "Not provided"}`,
        `Modules Required: ${modules || "Not provided"}`,
        `Additional Features: ${features || "Not provided"}`,
        `Feature Notes: ${data.featureOthersText || "Not provided"}`,
        `Timeline: ${data.timeline || "Not provided"}`,
        `Budget: ${data.budget || "Not provided"}`,
        `Project Success: ${data.projectSuccessNotes || "Not provided"}`,
        `Additional Notes: ${data.additionalNotes || "Not provided"}`,
        `Uploads: ${Object.keys(uploads).length ? Object.keys(uploads).join(", ") : "Not provided"}`
    ].join("\n");
}

function showSuccess() {
    const container = document.getElementById("assessmentArea");

    if (container) {
        container.innerHTML = `
        <div class="success-card success-animation">
            <div style="font-size:80px" aria-hidden="true">&#10003;</div>
            <h2>Thank You!</h2>
            <p>Thank you for completing the School ERP Discovery Portal.</p>
            <p>Our team will review your submission and contact you shortly.</p>
            <div class="step-buttons" style="justify-content:center; gap:12px; flex-wrap:wrap;">
                <a href="https://wa.me/2349048239391" class="primary-btn">
                    Chat on WhatsApp
                </a>
                <button type="button" class="secondary-btn" onclick="window.CrenovaPortal && window.CrenovaPortal.resetPortal && window.CrenovaPortal.resetPortal()">
                    Back to Home
                </button>
            </div>
        </div>
        `;
    }
}

function showSubmitMessage(message) {
    let box = document.querySelector(".submit-message");

    if (box) {
        box.remove();
    }

    box = document.createElement("div");
    box.className = "submit-message";
    box.textContent = message;
    document.body.appendChild(box);

    setTimeout(() => {
        box.remove();
    }, 4000);
}

const submitStyle = document.createElement("style");

submitStyle.innerHTML = `
.submit-message {
    position:fixed;
    bottom:30px;
    right:30px;
    background:white;
    padding:18px 25px;
    border-radius:15px;
    box-shadow:0 15px 40px rgba(0,0,0,.15);
    z-index:9999;
    animation:fadeUp .4s ease;
    border-left:5px solid var(--primary-color);
    max-width: 320px;
}
`;

document.head.appendChild(submitStyle);
