/* =====================================================
   CRENOVA STUDIO
   SCHOOL ERP DISCOVERY PORTAL

   FINAL REVIEW SYSTEM
===================================================== */

function generateReview() {
    const container = document.getElementById("reviewContainer");
    if (!container) {
        return;
    }

    const data = window.CrenovaPortal?.formData || {};
    const missing = getMissingReviewFields(data);
    const uploads = data.uploads || {};

    container.innerHTML = `
        <div class="review-summary">
            ${missing.length ? renderReviewNotice(missing) : ""}
            ${renderReviewCard("School Information", [
                ["School Name", data.schoolName],
                ["School Category", data.schoolCategory],
                ["Student Population", data.studentPopulation],
                ["Contact Person", data.contactPerson],
                ["Email", data.email],
                ["Phone", data.phone],
                ["Existing Website", data.existingWebsite]
            ], 0)}

            ${renderReviewCard("Current Challenges", [
                ["Selected Challenges", renderList(data.challenges)],
                ["Other Challenge Notes", data.challengeOthersText]
            ], 1)}

            ${renderReviewCard("Modules Required", [
                ["Selected Modules", renderList(data.modules)]
            ], 2)}

            ${renderReviewCard("Additional Features", [
                ["Selected Features", renderList(data.features)],
                ["Other Feature Notes", data.featureOthersText]
            ], 3)}

            ${renderUploadReviewCard(uploads)}

            ${renderReviewCard("Budget & Timeline", [
                ["Timeline", data.timeline],
                ["Budget", data.budget]
            ], 5)}

            ${renderReviewCard("Additional Notes", [
                ["Project Success", data.projectSuccessNotes],
                ["Notes", data.additionalNotes]
            ], 6)}
        </div>
    `;
}

function renderReviewNotice(missing) {
    return `
        <div class="review-warning">
            <strong>Missing information</strong>
            <p>Please review the items below before submitting:</p>
            <ul>${missing.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
    `;
}

function renderReviewCard(title, items, stepIndex) {
    return `
        <article class="review-card">
            <div class="review-card-header">
                <h4>${title}</h4>
                <button type="button" class="review-edit" onclick="goToStep(${stepIndex})">Edit</button>
            </div>
            <div class="review-list">
                ${items
                    .map(([label, value]) => `
                        <div class="review-item">
                            <span>${label}</span>
                            <strong>${formatReviewValue(value)}</strong>
                        </div>
                    `)
                    .join("")}
            </div>
        </article>
    `;
}

function renderUploadReviewCard(uploads) {
    const keys = [
        ["schoolLogo", "Logo"],
        ["reportSheet", "Report Sheet"],
        ["receipt", "Receipt"],
        ["admissionForm", "Admission Form"],
        ["prospectus", "Prospectus"],
        ["schoolBrochure", "School Brochure"]
    ];

    return `
        <article class="review-card">
            <div class="review-card-header">
                <h4>Branding Uploads</h4>
                <button type="button" class="review-edit" onclick="goToStep(4)">Edit</button>
            </div>
            <div class="review-list">
                ${keys
                    .map(([key, label]) => `
                        <div class="review-item">
                            <span>${label}</span>
                            <strong>${uploads[key] ? uploads[key].name : "Not uploaded"}</strong>
                        </div>
                    `)
                    .join("")}
            </div>
        </article>
    `;
}

function renderList(values) {
    if (!values || !values.length) {
        return "Not provided";
    }

    return values.map((value) => formatReviewValue(value)).join(", ");
}

function formatReviewValue(value) {
    if (Array.isArray(value)) {
        return value.length ? value.join(", ") : "Not provided";
    }

    if (!value || String(value).trim() === "") {
        return "Not provided";
    }

    return String(value);
}

function getMissingReviewFields(data) {
    const missing = [];

    if (!data.schoolName) missing.push("School name");
    if (!data.schoolCategory) missing.push("School category");
    if (!data.studentPopulation) missing.push("Student population");
    if (!data.contactPerson) missing.push("Contact person");
    if (!data.email) missing.push("Email");
    if (!data.phone) missing.push("Phone");

    return missing;
}

function saveReviewData() {
    if (typeof window.CrenovaPortal !== "object") {
        return;
    }

    const data = window.CrenovaPortal.formData;
    data.schoolName = document.getElementById("schoolName")?.value.trim() || data.schoolName || "";
    data.schoolCategory = document.getElementById("schoolCategory")?.value || data.schoolCategory || "";
    data.studentPopulation = document.getElementById("studentPopulation")?.value || data.studentPopulation || "";
    data.contactPerson = document.getElementById("contactPerson")?.value.trim() || data.contactPerson || "";
    data.email = document.getElementById("email")?.value.trim() || data.email || "";
    data.phone = document.getElementById("phone")?.value.trim() || data.phone || "";
    data.existingWebsite = document.getElementById("existingWebsite")?.value.trim() || data.existingWebsite || "";
    data.projectSuccessNotes = document.getElementById("projectSuccessNotes")?.value.trim() || data.projectSuccessNotes || "";
    data.additionalNotes = document.getElementById("additionalNotes")?.value.trim() || data.additionalNotes || "";
}

function reviewConfirmed() {
    const checkbox = document.getElementById("confirmReview");
    return Boolean(checkbox && checkbox.checked);
}

const reviewStyle = document.createElement("style");

reviewStyle.innerHTML = `
.review-summary {
    display: grid;
    gap: 18px;
}

.review-warning {
    background: #fff7e8;
    border: 1px solid #f0d59a;
    border-left: 5px solid var(--secondary-color);
    padding: 18px 20px;
    border-radius: 16px;
}

.review-warning strong {
    display: block;
    margin-bottom: 6px;
}

.review-warning ul {
    margin: 12px 0 0 18px;
}

.review-card-header {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: center;
    margin-bottom: 16px;
}

.review-edit {
    border: 0;
    background: transparent;
    color: var(--primary-color);
    font-weight: 600;
    cursor: pointer;
}

.review-list {
    display: grid;
    gap: 10px;
}

.review-confirmation {
    margin-top: 30px;
    padding: 20px;
    background: #f8f6fb;
    border-radius: 15px;
}

.review-confirmation input {
    margin-right: 10px;
}
`;

document.head.appendChild(reviewStyle);
