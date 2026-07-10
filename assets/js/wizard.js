/* =====================================================
   CRENOVA STUDIO
   SCHOOL ERP DISCOVERY PORTAL

   ASSESSMENT WIZARD CONTROLLER
===================================================== */

let currentStep = 0;
const draftStorageKey = "crenova-discovery-draft";

const assessmentSteps = [
    {
        title: "School Information",
        description:
            "Tell us the essential details about your school and your primary contact.",
        render: renderSchoolInfoStep
    },
    {
        title: "Current Challenges",
        description:
            "Select the areas where your school needs improvement right now.",
        render: renderChallengesStep
    },
    {
        title: "Modules Required",
        description:
            "Choose the core modules you want inside your custom School ERP.",
        render: renderModulesStep
    },
    {
        title: "Additional Features",
        description:
            "Pick the extra features and communication tools you want included.",
        render: renderFeaturesStep
    },
    {
        title: "Branding",
        description:
            "Upload optional branding files so we can match your school identity.",
        render: renderBrandingStep
    },
    {
        title: "Budget & Timeline",
        description:
            "Help us understand your preferred implementation window and budget range.",
        render: renderBudgetStep
    },
    {
        title: "Additional Notes",
        description:
            "Share anything else that will help us scope the project correctly.",
        render: renderNotesStep
    },
    {
        title: "Review",
        description:
            "Check your details before we send the discovery brief to CRENOVA STUDIO.",
        render: renderReviewStep
    },
    {
        title: "Submit",
        description:
            "Confirm and submit the completed discovery questionnaire.",
        render: renderSubmitStep
    }
];

function initializeWizard() {
    currentStep = 0;
    restoreDraft();
    renderStep();
}

function renderStep() {
    const container = document.getElementById("stepContainer");
    const step = assessmentSteps[currentStep];

    if (!container || !step) {
        return;
    }

    container.innerHTML = `
        <div class="step-container" data-step="${currentStep}">
            <div class="step-header">
                <h2>${step.title}</h2>
                <p>${step.description}</p>
            </div>
            ${step.render()}
            <div class="step-buttons">
                ${
                    currentStep > 0
                        ? `<button type="button" class="secondary-btn" onclick="previousStep()">Back</button>`
                        : `<span></span>`
                }
                <button type="button" class="primary-btn" onclick="nextStep()">
                    ${currentStep === assessmentSteps.length - 1 ? "Submit" : "Continue"} →
                </button>
            </div>
        </div>
    `;

    updateProgress();
    renderStepIndicator();
    bindStepEvents();

    if (currentStep === 2 && typeof renderModules === "function") {
        renderModules();
        syncSelectedModulesUI();
    }

    if (currentStep === 4 && typeof initializeUploads === "function") {
        initializeUploads();
    }

    if (currentStep === 7 && typeof generateReview === "function") {
        generateReview();
    }

    persistDraft();
}

function goToStep(stepIndex) {
    if (stepIndex < 0 || stepIndex >= assessmentSteps.length) {
        return;
    }

    saveCurrentStep();
    currentStep = stepIndex;
    renderStep();
    scrollStepIntoView();
}

function nextStep() {
    if (
        typeof validateCurrentStep === "function" &&
        !validateCurrentStep()
    ) {
        return;
    }

    saveCurrentStep();

    if (currentStep < assessmentSteps.length - 1) {
        currentStep += 1;
        renderStep();
        scrollStepIntoView();
        return;
    }

    if (typeof submitAssessment === "function") {
        submitAssessment();
    }
}

function previousStep() {
    saveCurrentStep();

    if (currentStep > 0) {
        currentStep -= 1;
        renderStep();
        scrollStepIntoView();
    }
}

function scrollStepIntoView() {
    const card = document.querySelector(".step-container");
    if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function renderStepIndicator() {
    const indicator = document.getElementById("stepIndicator");
    const stepCounter = document.getElementById("stepCounter");
    const progressFill = document.getElementById("progressFill");

    if (!indicator) {
        return;
    }

    indicator.innerHTML = assessmentSteps
        .map((step, index) => {
            const state =
                index === currentStep
                    ? "active"
                    : index < currentStep
                        ? "complete"
                        : "";
            return `<li class="${state}"><span>${index + 1}</span>${step.title}</li>`;
        })
        .join("");

    if (stepCounter) {
        stepCounter.textContent = `Step ${currentStep + 1} of ${assessmentSteps.length}`;
    }

    if (progressFill) {
        progressFill.style.width = `${((currentStep + 1) / assessmentSteps.length) * 100}%`;
    }
}

function updateProgress() {
    renderStepIndicator();
}

function bindStepEvents() {
    const stepRoot = document.querySelector(".step-container");
    if (!stepRoot) {
        return;
    }

    const state = window.CrenovaPortal?.formData || {};

    setValueIfExists("schoolName", state.schoolName || "");
    setValueIfExists("schoolCategory", state.schoolCategory || "");
    setValueIfExists("studentPopulation", state.studentPopulation || "");
    setValueIfExists("contactPerson", state.contactPerson || "");
    setValueIfExists("email", state.email || "");
    setValueIfExists("phone", state.phone || "");
    setValueIfExists("challengeOthersText", state.challengeOthersText || "");
    setValueIfExists("featureOthersText", state.featureOthersText || "");
    setValueIfExists("budget", state.budget || "");
    setValueIfExists("timeline", state.timeline || "");
    setValueIfExists("additionalNotes", state.additionalNotes || "");

    toggleOtherField("challengeOthersToggle", "challengeOthersWrap");
    toggleOtherField("featureOthersToggle", "featureOthersWrap");

    attachToggleHandlers();
    attachSelectableCardHandlers();
    syncSelectableCards();
}

function attachToggleHandlers() {
    const toggles = [
        ["challengeOthersToggle", "challengeOthersWrap"],
        ["featureOthersToggle", "featureOthersWrap"]
    ];

    toggles.forEach(([toggleId, wrapId]) => {
        const toggle = document.getElementById(toggleId);
        if (toggle) {
            toggle.addEventListener("change", () => toggleOtherField(toggleId, wrapId));
        }
    });
}

function attachSelectableCardHandlers() {
    document.querySelectorAll(".option-card input").forEach((input) => {
        input.addEventListener("change", syncSelectableCards);
    });
}

function syncSelectableCards() {
    document.querySelectorAll(".option-card").forEach((card) => {
        const input = card.querySelector("input");
        if (!input) {
            return;
        }
        card.classList.toggle("active", input.checked);
    });
}

function toggleOtherField(toggleId, wrapId) {
    const toggle = document.getElementById(toggleId);
    const wrap = document.getElementById(wrapId);
    if (!toggle || !wrap) {
        return;
    }
    wrap.hidden = !toggle.checked;
}

function setValueIfExists(id, value) {
    const field = document.getElementById(id);
    if (field && typeof field.value !== "undefined") {
        field.value = value;
    }
}

function saveCurrentStep() {
    if (typeof window.CrenovaPortal !== "object") {
        return;
    }

    const data = window.CrenovaPortal.formData;

    if (currentStep === 0) {
        data.schoolName = getInputValue("schoolName");
        data.schoolCategory = getInputValue("schoolCategory");
        data.studentPopulation = getInputValue("studentPopulation");
        data.contactPerson = getInputValue("contactPerson");
        data.email = getInputValue("email");
    data.phone = getInputValue("phone");
    data.existingWebsite = getInputValue("existingWebsite");
        persistDraft();
        return;
    }

    if (currentStep === 1) {
        data.challenges = getCheckedValues('input[name="challenge"]');
        data.challengeOthersText = getInputValue("challengeOthersText");
        persistDraft();
        return;
    }

    if (currentStep === 2) {
        data.modules = typeof getSelectedModules === "function" ? getSelectedModules() : [];
        persistDraft();
        return;
    }

    if (currentStep === 3) {
        data.features = getCheckedValues('input[name="feature"]');
        data.featureOthersText = getInputValue("featureOthersText");
        persistDraft();
        return;
    }

    if (currentStep === 4) {
        data.uploads = typeof getUploadedFiles === "function" ? getUploadedFiles() : {};
        persistDraft();
        return;
    }

    if (currentStep === 5) {
        data.timeline = getSelectedValue("timeline");
        data.budget = getSelectedValue("budget");
        persistDraft();
        return;
    }

    if (currentStep === 6) {
        data.projectSuccessNotes = getInputValue("projectSuccessNotes");
        data.additionalNotes = getInputValue("additionalNotes");
        persistDraft();
    }
}

function getInputValue(id) {
    const input = document.getElementById(id);
    return input ? input.value.trim() : "";
}

function getSelectedValue(name) {
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : "";
}

function getCheckedValues(selector) {
    return Array.from(document.querySelectorAll(`${selector}:checked`)).map((input) => input.value);
}

function persistDraft() {
    if (!window.CrenovaPortal) {
        return;
    }
    try {
        const { uploads, ...draftData } = window.CrenovaPortal.formData || {};
        localStorage.setItem(draftStorageKey, JSON.stringify(draftData));
    } catch (error) {
        console.warn("Unable to persist draft", error);
    }
}

function restoreDraft() {
    try {
        const saved = localStorage.getItem(draftStorageKey);
        if (saved) {
            const parsed = JSON.parse(saved);
            delete parsed.uploads;
            window.CrenovaPortal.formData = {
                ...(window.CrenovaPortal.formData || {}),
                ...parsed
            };
        }
    } catch (error) {
        console.warn("Unable to restore draft", error);
    }
}

function clearDraft() {
    try {
        localStorage.removeItem(draftStorageKey);
    } catch (error) {
        console.warn("Unable to clear draft", error);
    }
}

function syncSelectedModulesUI() {
    const selected = new Set(window.CrenovaPortal?.formData?.modules || []);
    if (typeof selectedModules !== "undefined") {
        selectedModules = Array.from(selected);
    }
    document.querySelectorAll(".module-card").forEach((card) => {
        const checked = selected.has(card.dataset.moduleId);
        card.classList.toggle("selected", checked);
        card.setAttribute("aria-pressed", checked ? "true" : "false");
    });
}

function renderSchoolInfoStep() {
    const state = window.CrenovaPortal?.formData || {};
    return `
        <div class="grid-two">
            <div class="form-group">
                <label class="form-label" for="schoolName">School Name</label>
                <input type="text" class="form-control" id="schoolName" placeholder="Enter school name" value="${escapeHtml(state.schoolName || "")}">
            </div>
            <div class="form-group">
                <label class="form-label" for="schoolCategory">School Category</label>
                <select class="form-control" id="schoolCategory">
                    <option value="">Select category</option>
                    ${renderSelectOption("Nursery", state.schoolCategory)}
                    ${renderSelectOption("Primary", state.schoolCategory)}
                    ${renderSelectOption("Secondary", state.schoolCategory)}
                </select>
            </div>
        </div>
        <div class="grid-two">
            <div class="form-group">
                <label class="form-label" for="studentPopulation">Approximate Student Population</label>
                <select class="form-control" id="studentPopulation">
                    <option value="">Select population</option>
                    ${renderSelectOption("Under 100", state.studentPopulation)}
                    ${renderSelectOption("100-300", state.studentPopulation)}
                    ${renderSelectOption("300-600", state.studentPopulation)}
                    ${renderSelectOption("600+", state.studentPopulation)}
                </select>
            </div>
            <div class="form-group">
                <label class="form-label" for="contactPerson">Contact Person</label>
                <input type="text" class="form-control" id="contactPerson" placeholder="Name of contact person" value="${escapeHtml(state.contactPerson || "")}">
            </div>
        </div>
        <div class="grid-two">
            <div class="form-group">
                <label class="form-label" for="phone">Phone Number</label>
                <input type="tel" class="form-control" id="phone" placeholder="08012345678" value="${escapeHtml(state.phone || "")}">
            </div>
            <div class="form-group">
                <label class="form-label" for="email">Email Address</label>
                <input type="email" class="form-control" id="email" placeholder="name@school.com" value="${escapeHtml(state.email || "")}">
            </div>
        </div>
        <div class="form-group">
            <label class="form-label" for="existingWebsite">Existing Website <span class="section-note">(Optional)</span></label>
            <input type="url" class="form-control" id="existingWebsite" placeholder="https://your-school-website.com" value="${escapeHtml(state.existingWebsite || "")}">
        </div>
    `;
}

function renderChallengesStep() {
    const state = window.CrenovaPortal?.formData || {};
    const selected = new Set(state.challenges || []);
    const challengeItems = [
        "Admissions",
        "Attendance",
        "Results",
        "Fees",
        "Accounting",
        "Payroll",
        "Communication",
        "Timetable",
        "Student Records",
        "Library",
        "Transport",
        "Hostel",
        "Inventory",
        "Staff Management",
        "CBT",
        "Others"
    ];

    return `
        <div class="option-grid">
            ${challengeItems
                .map((label) => {
                    const checked = selected.has(label) ? "checked" : "";
                    const isOther = label === "Others";
                    return `
                        <label class="option-card ${checked ? "active" : ""}">
                            <input type="checkbox" name="challenge" value="${label}" ${isOther ? 'id="challengeOthersToggle"' : ""} ${checked}>
                            <div class="option-icon">•</div>
                            <div class="option-title">${label}</div>
                            <div class="option-description">Select if this area needs attention.</div>
                        </label>
                        ${isOther ? `
                            <div class="form-group" id="challengeOthersWrap" hidden>
                                <label class="form-label" for="challengeOthersText">Tell us more about the challenge</label>
                                <textarea class="form-control" id="challengeOthersText" placeholder="Describe the challenge in a few words">${escapeHtml(state.challengeOthersText || "")}</textarea>
                            </div>
                        ` : ""}
                    `;
                })
                .join("")}
        </div>
    `;
}

function renderModulesStep() {
    return `
        <div class="section-note">Select one or more modules. You can edit this later during review.</div>
        <div id="moduleContainer" class="module-grid"></div>
    `;
}

function renderFeaturesStep() {
    const state = window.CrenovaPortal?.formData || {};
    const selected = new Set(state.features || []);
    const items = [
        "SMS",
        "WhatsApp",
        "Push Notifications",
        "Bulk SMS",
        "Bulk Email",
        "Email Notifications",
        "AI Assistant",
        "Chat",
        "Parent Chat",
        "Teacher Chat",
        "Video Lessons",
        "GPS Tracking",
        "Bus Tracking",
        "Online Classes",
        "Cloud Backup",
        "Audit Logs",
        "Others"
    ];

    return `
        <div class="option-grid">
            ${items
                .map((label) => {
                    const checked = selected.has(label) ? "checked" : "";
                    const isOther = label === "Others";
                    return `
                        <label class="option-card ${checked ? "active" : ""}">
                            <input type="checkbox" name="feature" value="${label}" ${isOther ? 'id="featureOthersToggle"' : ""} ${checked}>
                            <div class="option-icon">•</div>
                            <div class="option-title">${label}</div>
                            <div class="option-description">Premium feature option.</div>
                        </label>
                        ${isOther ? `
                            <div class="form-group" id="featureOthersWrap" hidden>
                                <label class="form-label" for="featureOthersText">Specify the additional feature</label>
                                <textarea class="form-control" id="featureOthersText" placeholder="Describe the feature you want">${escapeHtml(state.featureOthersText || "")}</textarea>
                            </div>
                        ` : ""}
                    `;
                })
                .join("")}
        </div>
    `;
}

function renderBrandingStep() {
    return `
        <p class="section-note">Branding uploads are optional. We validate file type and size before keeping them for review.</p>
        <div class="branding-grid">
            ${renderUploadField("schoolLogo", "Logo")}
            ${renderUploadField("reportSheet", "Report Sheet")}
            ${renderUploadField("receipt", "Receipt")}
            ${renderUploadField("admissionForm", "Admission Form")}
            ${renderUploadField("prospectus", "Prospectus")}
            ${renderUploadField("schoolBrochure", "School Brochure")}
        </div>
    `;
}

function renderUploadField(name, label) {
    return `
        <div class="upload-box">
            <label class="form-label" for="${name}">${label}</label>
            <input type="file" class="file-upload" id="${name}" name="${name}" accept=".png,.jpg,.jpeg,.pdf,.doc,.docx,image/png,image/jpeg,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document">
            <div class="file-preview" data-preview-for="${name}"></div>
        </div>
    `;
}

function renderBudgetStep() {
    const state = window.CrenovaPortal?.formData || {};
    return `
        <div class="stacked-options">
            <div class="form-group">
                <label class="form-label">Timeline</label>
                ${renderRadioGroup("timeline", [
                    "Immediately",
                    "Within One Month",
                    "1–3 Months",
                    "Just Exploring"
                ], state.timeline || "")}
            </div>
            <div class="form-group">
                <label class="form-label">Budget</label>
                ${renderRadioGroup("budget", [
                    "Below ₦500,000",
                    "₦500k–₦1M",
                    "₦1M–₦3M",
                    "₦3M+",
                    "Prefer Not To Say"
                ], state.budget || "")}
            </div>
        </div>
    `;
}

function renderRadioGroup(name, options, selectedValue) {
    return `
        <div class="option-grid">
            ${options
                .map((option) => {
                    const checked = selectedValue === option ? "checked" : "";
                    return `
                        <label class="option-card ${checked ? "active" : ""}">
                            <input type="radio" name="${name}" value="${escapeAttribute(option)}" ${checked}>
                            <div class="option-icon">•</div>
                            <div class="option-title">${option}</div>
                            <div class="option-description">Select one option.</div>
                        </label>
                    `;
                })
                .join("")}
        </div>
    `;
}

function renderNotesStep() {
    const state = window.CrenovaPortal?.formData || {};
    return `
        <div class="grid-two">
            <div class="form-group">
                <label class="form-label" for="projectSuccessNotes">What would make this project successful for your school?</label>
                <textarea class="form-control" id="projectSuccessNotes" placeholder="Describe the outcome you want to achieve.">${escapeHtml(state.projectSuccessNotes || "")}</textarea>
            </div>
            <div class="form-group">
                <label class="form-label" for="additionalNotes">Is there anything else you would like us to know?</label>
                <textarea class="form-control" id="additionalNotes" placeholder="Share any extra requirements, goals, or concerns here.">${escapeHtml(state.additionalNotes || "")}</textarea>
            </div>
        </div>
    `;
}

function renderReviewStep() {
    return `
        <div id="reviewContainer"></div>
    `;
}

function renderSubmitStep() {
    return `
        <div class="review-confirmation">
            <label>
                <input type="checkbox" id="confirmReview">
                I confirm that the information provided is accurate and I agree to be contacted by CRENOVA STUDIO.
            </label>
        </div>
        <div class="submit-stage">
            <p>When you submit, we will send the full discovery brief to CRENOVA STUDIO and route the submission through the deployed form handler.</p>
        </div>
    `;
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function escapeAttribute(value) {
    return escapeHtml(value);
}

function renderSelectOption(optionValue, selectedValue) {
    const selected = selectedValue === optionValue ? "selected" : "";
    return `<option value="${escapeAttribute(optionValue)}" ${selected}>${optionValue}</option>`;
}
