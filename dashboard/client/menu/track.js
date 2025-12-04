/* ============================================================
   SAMPLE DATA (You can replace with API later)
============================================================ */
const sampleApps = [
  {
    refID: "REQ-2025-001",
    type: "Permit Application",
    date: "2025-11-25",
    status: "In-Process",
    remarks: "Under review by staff.",
    files: ["requirements.pdf", "site-plan.png"],
    timeline: [
      "📄 Submitted on 2025-11-25",
      "👀 Reviewed by staff on 2025-11-26",
      "🔄 In-Process on 2025-11-28"
    ]
  },
  {
    refID: "REQ-2025-002",
    type: "Certificate Request",
    date: "2025-11-20",
    status: "Approved",
    remarks: "All documents complete.",
    files: ["certificate-form.pdf"],
    timeline: [
      "📄 Submitted on 2025-11-20",
      "👀 Reviewed on 2025-11-21",
      "✅ Approved on 2025-11-22"
    ]
  }
];

/* ============================================================
   DOM ELEMENTS
============================================================ */
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const detailsSection = document.getElementById("detailsSection");

const refIDEl = document.getElementById("refID");
const reqTypeEl = document.getElementById("reqType");
const dateEl = document.getElementById("dateSubmitted");
const statusEl = document.getElementById("appStatus");
const remarksEl = document.getElementById("staffRemarks");
const filesEl = document.getElementById("attachedFiles");
const timelineEl = document.getElementById("timelineList");

/* ============================================================
   STATUS BADGE COLORS
============================================================ */
const statusBadge = {
  "Pending": "🟡 Pending",
  "In-Process": "🔄 In-Process",
  "Approved": "🟢 Approved",
  "Rejected": "🔴 Rejected",
  "Completed": "✅ Completed"
};

/* ============================================================
   DISPLAY ERROR MESSAGE
============================================================ */
function showError(msg) {
  detailsSection.style.display = "none";

  const oldErr = document.querySelector(".error-box");
  if (oldErr) oldErr.remove();

  const errorBox = document.createElement("div");
  errorBox.className = "error-box";
  errorBox.textContent = msg;

  document.body.appendChild(errorBox);

  setTimeout(() => errorBox.remove(), 3000);
}

/* ============================================================
   CLEAR PREVIOUS DETAILS
============================================================ */
function clearDetails() {
  refIDEl.textContent = "";
  reqTypeEl.textContent = "";
  dateEl.textContent = "";
  statusEl.textContent = "";
  remarksEl.textContent = "";
  filesEl.innerHTML = "";
  timelineEl.innerHTML = "";
}

/* ============================================================
   RENDER APPLICATION DETAILS
============================================================ */
function renderApplication(app) {
  clearDetails();

  refIDEl.textContent = app.refID;
  reqTypeEl.textContent = app.type;
  dateEl.textContent = app.date;

  statusEl.innerHTML = `<span class="status-pill">${statusBadge[app.status]}</span>`;
  remarksEl.textContent = app.remarks || "No remarks yet";

  // Attached files list
  filesEl.innerHTML = app.files.length
    ? app.files.map(f => `<li><a href="#">📎 ${f}</a></li>`).join("")
    : "<li>No attached files</li>";

  // Timeline list
  timelineEl.innerHTML = app.timeline.length
    ? app.timeline.map(t => `<li>${t}</li>`).join("")
    : "<li>No history available</li>";

  // Show the section with animation
  detailsSection.style.display = "block";
  detailsSection.classList.add("fadeIn");
}

/* ============================================================
   SEARCH FUNCTION
============================================================ */
function searchApplication() {
  const query = searchInput.value.trim();

  if (query === "") {
    showError("Please enter a reference ID.");
    return;
  }

  const found = sampleApps.find(a => a.refID.toLowerCase() === query.toLowerCase());

  if (!found) {
    showError("Application not found.");
    return;
  }

  renderApplication(found);
}

/* ============================================================
   SEARCH BUTTON & ENTER KEY
============================================================ */
searchBtn.addEventListener("click", searchApplication);
searchInput.addEventListener("keypress", e => {
  if (e.key === "Enter") searchApplication();
});

/* ============================================================
   OPTIONAL: AUTOCOMPLETE
============================================================ */
searchInput.addEventListener("input", () => {
  const suggestionBox = document.getElementById("suggestions");

  if (!suggestionBox) return;

  const value = searchInput.value.toLowerCase();
  if (value === "") {
    suggestionBox.innerHTML = "";
    return;
  }

  const filtered = sampleApps.filter(a => a.refID.toLowerCase().includes(value));

  suggestionBox.innerHTML = filtered
    .map(f => `<div class="suggestion-item">${f.refID}</div>`)
    .join("");

  document.querySelectorAll(".suggestion-item").forEach(item => {
    item.addEventListener("click", () => {
      searchInput.value = item.textContent;
      suggestionBox.innerHTML = "";
      searchApplication();
    });
  });
});
