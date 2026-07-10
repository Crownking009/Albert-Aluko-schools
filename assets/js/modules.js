/* =====================================================
   CRENOVA STUDIO
   SCHOOL ERP DISCOVERY PORTAL

   SCHOOL SOFTWARE MODULES
===================================================== */

const schoolModules = [
    { id: "student-management", title: "Student Management", description: "Complete student profiles, records, documents and history management." },
    { id: "admissions", title: "Admissions", description: "Digital admission forms, applications and approval processes." },
    { id: "attendance", title: "Attendance", description: "Track student and staff attendance digitally." },
    { id: "results", title: "Results", description: "Automated result processing, report cards and academic reports." },
    { id: "fee-management", title: "Fee Management", description: "Manage school fees, payments, receipts and outstanding balances." },
    { id: "teacher-portal", title: "Teacher Portal", description: "Teachers can manage attendance, results, assignments and notes." },
    { id: "parent-portal", title: "Parent Portal", description: "Parents can monitor results, attendance, fees and announcements." },
    { id: "student-portal", title: "Student Portal", description: "Students access assignments, results and school information." },
    { id: "payroll", title: "Payroll", description: "Staff salaries, payment records and payroll reports." },
    { id: "accounting", title: "Accounting", description: "Track income, expenses and financial reports." },
    { id: "hr", title: "HR", description: "Staff profiles, leave management and employee records." },
    { id: "library", title: "Library", description: "Manage books, borrowing and returns." },
    { id: "inventory", title: "Inventory", description: "Track school assets, equipment and supplies." },
    { id: "transport", title: "Transport", description: "Manage school buses, routes and transport records." },
    { id: "hostel", title: "Hostel", description: "Manage boarding students, rooms and allocations." },
    { id: "timetable", title: "Timetable", description: "Create and manage class and teacher timetables." },
    { id: "communication", title: "Communication", description: "Announcements, notifications and messages." },
    { id: "sms", title: "SMS", description: "Send important school updates through SMS." },
    { id: "whatsapp", title: "WhatsApp", description: "Communicate with parents through WhatsApp." },
    { id: "assignments", title: "Assignments", description: "Assign and monitor student homework and tasks." },
    { id: "lesson-notes", title: "Lesson Notes", description: "Teachers upload and manage lesson materials." },
    { id: "homework", title: "Homework", description: "Assign and monitor student homework." },
    { id: "cbt", title: "CBT", description: "Computer based tests with automatic grading." },
    { id: "analytics", title: "Analytics", description: "Dashboard reports and performance insights." },
    { id: "visitor-management", title: "Visitor Management", description: "Track visitors entering the school." },
    { id: "medical-records", title: "Medical Records", description: "Store student health and medical information securely." },
    { id: "alumni-management", title: "Alumni Management", description: "Keep alumni records and engagement history." },
    { id: "school-calendar", title: "School Calendar", description: "Manage academic events and school schedules." },
    { id: "news", title: "News", description: "Publish school updates and announcements." },
    { id: "events", title: "Events", description: "Share and organize school events." },
    { id: "certificate", title: "Certificate Generator", description: "Generate official school certificates." },
    { id: "id-card", title: "ID Card Generator", description: "Create student and staff identification cards." },
    { id: "document-management", title: "Document Management", description: "Store and manage school documents securely." },
    { id: "biometric-attendance", title: "Biometric Attendance", description: "Advanced attendance verification systems." },
    { id: "fingerprint", title: "Fingerprint Attendance", description: "Fingerprint-based attendance control." },
    { id: "face-recognition", title: "Face Recognition", description: "Automated face recognition attendance and access." },
    { id: "qr-attendance", title: "QR Attendance", description: "Quick attendance capture using QR scanning." },
    { id: "online-payment", title: "Online Payment", description: "Accept school fee payments online." },
    { id: "google-classroom", title: "Google Classroom", description: "Integrate with Google Classroom workflows." },
    { id: "microsoft-teams", title: "Microsoft Teams", description: "Integrate with Microsoft Teams workflows." },
    { id: "api-integration", title: "API Integration", description: "Connect external tools and services." },
    { id: "ai-report-comments", title: "AI Report Comments", description: "Automated narrative comments for report cards." },
    { id: "mobile-app", title: "Mobile App", description: "Dedicated Android and iOS application." },
    { id: "multi-branch", title: "Multi-Branch Management", description: "Manage multiple school branches centrally." },
    { id: "roles-permissions", title: "Role & Permission Management", description: "Control access for administrators, teachers and staff." },
    { id: "custom-module", title: "Custom Module", description: "Add a module tailored to your school." }
];

let selectedModules = [];

function renderModules() {
    const container = document.getElementById("moduleContainer");
    if (!container) return;

    container.innerHTML = "";

    schoolModules.forEach((module) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "module-card";
        card.dataset.moduleId = module.id;
        card.setAttribute("aria-pressed", "false");
        card.innerHTML = `
            <span class="module-check" aria-hidden="true">✓</span>
            <div class="module-icon" aria-hidden="true">${getModuleIconSvg(module.id)}</div>
            <div class="option-title">${module.title}</div>
            <div class="option-description">${module.description}</div>
        `;

        card.addEventListener("click", function () {
            toggleModule(module.id, card);
        });

        container.appendChild(card);
    });
}

function toggleModule(id, card) {
    if (selectedModules.includes(id)) {
        selectedModules = selectedModules.filter((item) => item !== id);
        card.classList.remove("selected");
        card.setAttribute("aria-pressed", "false");
    } else {
        selectedModules.push(id);
        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");
    }

    if (window.CrenovaPortal?.formData) {
        window.CrenovaPortal.formData.modules = selectedModules;
    }
}

function getSelectedModules() {
    return selectedModules;
}

function getModuleIconSvg(moduleId) {
    const map = {
        default: `
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 4l7 4v8l-7 4-7-4V8l7-4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M12 12l7-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M12 12v8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M5 8l7 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg>`
    };

    return map[moduleId] || map.default;
}
