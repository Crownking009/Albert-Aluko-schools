/* =====================================================
   CRENOVA STUDIO
   SCHOOL ERP DISCOVERY PORTAL

   OPTIONAL BRANDING UPLOAD HANDLER
===================================================== */

let uploadedFiles = {};

const allowedFileTypes = [
    "image/png",
    "image/jpeg",
    "image/jpg",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

const maximumFileSize = 5 * 1024 * 1024;

function initializeUploads() {
    const uploadInputs = document.querySelectorAll(".file-upload");

    uploadInputs.forEach((input) => {
        const box = input.closest(".upload-box");

        input.addEventListener("change", function (event) {
            handleFileUpload(event.target);
        });

        if (box) {
            box.addEventListener("dragover", function (event) {
                event.preventDefault();
                box.classList.add("upload-dragover");
            });

            box.addEventListener("dragleave", function () {
                box.classList.remove("upload-dragover");
            });

            box.addEventListener("drop", function (event) {
                event.preventDefault();
                box.classList.remove("upload-dragover");
                const droppedFile = event.dataTransfer.files[0];
                if (!droppedFile) {
                    return;
                }

                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(droppedFile);
                input.files = dataTransfer.files;
                handleFileUpload(input);
            });
        }
    });
}

function handleFileUpload(input) {
    const file = input.files[0];

    if (!file) {
        return;
    }

    if (!allowedFileTypes.includes(file.type)) {
        showUploadMessage("This file type is not supported.");
        input.value = "";
        return;
    }

    if (file.size > maximumFileSize) {
        showUploadMessage("File size must be less than 5MB.");
        input.value = "";
        return;
    }

    uploadedFiles[input.name] = file;
    createFilePreview(input, file);
}

function createFilePreview(input, file) {
    const previewContainer = input.parentElement.querySelector(".file-preview");
    if (!previewContainer) {
        return;
    }

    const isImage = file.type.startsWith("image/");
    const previewUrl = isImage ? URL.createObjectURL(file) : "";

    previewContainer.innerHTML = `
        <div class="uploaded-file">
            ${isImage ? `<img src="${previewUrl}" alt="${file.name}" class="uploaded-thumb">` : ""}
            <strong>${file.name}</strong>
            <small>${(file.size / 1024).toFixed(1)} KB</small>
            <button type="button" class="remove-upload" data-remove-upload="${input.name}">Remove</button>
        </div>
    `;

    if (isImage && previewUrl) {
        setTimeout(() => URL.revokeObjectURL(previewUrl), 1000);
    }

    const removeButton = previewContainer.querySelector("[data-remove-upload]");
    if (removeButton) {
        removeButton.addEventListener("click", function () {
            removeUploadedFile(input);
        });
    }
}

function removeUploadedFile(input) {
    delete uploadedFiles[input.name];
    input.value = "";

    const previewContainer = input.parentElement.querySelector(".file-preview");
    if (previewContainer) {
        previewContainer.innerHTML = "";
    }
}

function showUploadMessage(message) {
    const alert = document.createElement("div");
    alert.className = "upload-alert";
    alert.textContent = message;

    document.body.appendChild(alert);

    setTimeout(() => {
        alert.remove();
    }, 4000);
}

function getUploadedFiles() {
    return uploadedFiles;
}

function clearUploadedFiles() {
    uploadedFiles = {};
}

const uploadStyle = document.createElement("style");

uploadStyle.innerHTML = `
.upload-alert {
    position:fixed;
    top:25px;
    right:25px;
    background:#fff3cd;
    color:#664d03;
    padding:15px 25px;
    border-radius:12px;
    box-shadow:0 10px 30px rgba(0,0,0,.1);
    z-index:9999;
    animation:fadeUp .4s ease;
}

.upload-dragover {
    border-color: var(--primary-color);
    background: var(--accent-color);
}

.uploaded-file {
    display:flex;
    flex-direction:column;
    gap:8px;
    background:#f8f6fb;
    padding:15px;
    border-radius:12px;
    margin-top:15px;
}

.uploaded-thumb {
    width: 100%;
    max-height: 140px;
    object-fit: cover;
    border-radius: 12px;
}

.uploaded-file small {
    color:#666;
}

.remove-upload {
    align-self:flex-start;
    border:0;
    background:transparent;
    color:var(--primary-color);
    font-weight:600;
    cursor:pointer;
    padding:0;
}
`;

document.head.appendChild(uploadStyle);

document.addEventListener("DOMContentLoaded", function () {
    initializeUploads();
});
