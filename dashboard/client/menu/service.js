const requestsTableBody = document.querySelector("#requestsTable tbody");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const downloadCSV = document.getElementById("downloadCSV");

const detailsModal = document.getElementById("detailsModal");
const closeModal = document.getElementById("closeModal");
const submissionDetails = document.getElementById("submissionDetails");

// Sample data
const submissions = [
  {
    id: "REQ001",
    type: "Permit",
    date: "2025-12-01",
    status: "Pending",
    description: "Requesting construction permit",
    attachments: ["permit_form.pdf"],
    staffRemarks: "Waiting for documents",
    history: ["Submitted: 2025-12-01"]
  },
  {
    id: "REQ002",
    type: "Certificate",
    date: "2025-11-28",
    status: "Approved",
    description: "Requesting certificate of land ownership",
    attachments: ["ownership_doc.pdf"],
    staffRemarks: "Approved by staff",
    history: ["Submitted: 2025-11-28", "Approved: 2025-11-30"]
  },
  {
    id: "REQ003",
    type: "Complaint",
    date: "2025-11-30",
    status: "In-Process",
    description: "Environmental complaint report",
    attachments: [],
    staffRemarks: "Under investigation",
    history: ["Submitted: 2025-11-30", "In-Process: 2025-12-01"]
  }
];

// Map status to emoji
const statusEmoji = {
  "Pending": "⏳",
  "In-Process": "🔄",
  "Approved": "✅",
  "Rejected": "❌"
};

// Render table
function renderTable(data) {
  requestsTableBody.innerHTML = "";
  data.forEach(sub => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${sub.id}</td>
      <td>${sub.type}</td>
      <td>${sub.date}</td>
      <td class="status">${statusEmoji[sub.status]}</td>
      <td><button class="view-btn" data-id="${sub.id}">View</button></td>
    `;
    requestsTableBody.appendChild(row);
  });
  attachViewButtons();
}

// View details modal
function attachViewButtons() {
  document.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const sub = submissions.find(s => s.id === btn.dataset.id);
      submissionDetails.innerHTML = `
        <p><strong>ID:</strong> ${sub.id}</p>
        <p><strong>Type:</strong> ${sub.type}</p>
        <p><strong>Date Submitted:</strong> ${sub.date}</p>
        <p><strong>Status:</strong> ${statusEmoji[sub.status]}</p>
        <p><strong>Description:</strong> ${sub.description}</p>
        <p><strong>Attachments:</strong> ${sub.attachments.length ? sub.attachments.map(a => `<a href="#">${a}</a>`).join(", ") : "None"}</p>
        <p><strong>Staff Remarks:</strong> ${sub.staffRemarks}</p>
        <p><strong>History:</strong> <ul>${sub.history.map(h => `<li>${h}</li>`).join("")}</ul></p>
      `;
      detailsModal.style.display = "block";
    });
  });
}

// Close modal
closeModal.addEventListener("click", () => {
  detailsModal.style.display = "none";
});
window.addEventListener("click", e => {
  if(e.target === detailsModal) detailsModal.style.display = "none";
});

// Search & filter
function filterTable() {
  const searchTerm = searchInput.value.toLowerCase();
  const statusVal = statusFilter.value;
  const filtered = submissions.filter(sub => {
    const matchesSearch = sub.id.toLowerCase().includes(searchTerm) || sub.type.toLowerCase().includes(searchTerm);
    const matchesStatus = statusVal === "" || sub.status === statusVal;
    return matchesSearch && matchesStatus;
  });
  renderTable(filtered);
}
searchInput.addEventListener("input", filterTable);
statusFilter.addEventListener("change", filterTable);

// Download CSV
downloadCSV.addEventListener("click", () => {
  let csv = "Submission ID,Type,Date,Status,Description\n";
  submissions.forEach(sub => {
    csv += `${sub.id},${sub.type},${sub.date},${sub.status},${sub.description}\n`;
  });
  const blob = new Blob([csv], {type: "text/csv"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "service_requests.csv";
  a.click();
  URL.revokeObjectURL(url);
});

// Initial render
renderTable(submissions);
