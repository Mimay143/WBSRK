// Menu Navigation
function showContent(section, event) {
  // Activate clicked menu
  document.querySelectorAll(".menu-item").forEach(btn => btn.classList.remove("active"));
  event.currentTarget.classList.add("active");

  // Hide all sections
  document.querySelectorAll(".dashboard-section, .content-section").forEach(sec => sec.style.display = "none");

  // Show selected section
  const activeSection = document.getElementById(section);
  if (activeSection) activeSection.style.display = "block";
}

// Logout
function logout() {
  if (confirm("Are you sure you want to log out?")) {
    window.location.href = "/login_register/login.html";
  }
}

// Sample Applications Data
const sampleApps = [
  { id: "REQ-2025-001", type: "Chainsaw Registration", date: "2025-11-25", status: "Pending" },
  { id: "REQ-2025-002", type: "Private Land Timber Permit", date: "2025-11-20", status: "✅ Approved" },
  { id: "REQ-2025-003", type: "Private Tree Plantation Registration", date: "2025-11-28", status: "⏳ In-Process" },
  { id: "REQ-2025-004", type: "Provisioning Services", date: "2025-10-30", status: "❌ Rejected" },
  { id: "REQ-2025-005", type: "Tree Cutting Permit", date: "2025-11-14", status: "✅ Approved" },
];

// Sample Notifications
const sampleNotifs = [
  { id: 1, type: "announcement", title: "System Maintenance", body: "Maintenance on Dec 5, 1AM-3AM.", date: "2025-12-01", read: false },
  { id: 2, type: "status", title: "REQ-2025-003 Updated", body: "Your request is now ⏳ In-Process.", date: "2025-11-26", read: false },
  { id: 3, type: "feedback", title: "DENR Reply", body: "Thank you for submitting your request.", date: "2025-11-20", read: true },
];

// Dashboard Elements
const totalEl = document.getElementById("totalRequests");
const pendingEl = document.getElementById("pendingCount");
const inprocessEl = document.getElementById("inprocessCount");
const approvedEl = document.getElementById("approvedCount");
const rejectedEl = document.getElementById("rejectedCount");
const tableBody = document.querySelector("#applicationsTable tbody");
const notifList = document.getElementById("notifList");
const markReadBtn = document.getElementById("markReadBtn");

// Render Stats
function renderStats() {
  totalEl.textContent = sampleApps.length;
  pendingEl.textContent = sampleApps.filter(a => a.status.includes("Pending")).length;
  inprocessEl.textContent = sampleApps.filter(a => a.status.includes("In-Process")).length;
  approvedEl.textContent = sampleApps.filter(a => a.status.includes("Approved")).length;
  rejectedEl.textContent = sampleApps.filter(a => a.status.includes("Rejected")).length;
}

// Render Applications
function renderApplications() {
  tableBody.innerHTML = "";
  sampleApps.forEach(app => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${app.id}</td>
      <td>${app.type}</td>
      <td>${app.date}</td>
      <td>${app.status}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Render Notifications
function renderNotifs() {
  notifList.innerHTML = "";
  sampleNotifs.forEach(n => {
    const item = document.createElement("div");
    item.className = "notif-item " + (n.read ? "" : "unread");
    item.innerHTML = `
      <div class="notif-title">${n.title}</div>
      <div class="notif-body">${n.body}</div>
      <div class="meta">${n.date} • ${n.type}</div>
    `;
    item.addEventListener("click", () => {
      n.read = true;
      renderNotifs();
      alert(`${n.title}\n\n${n.body}`);
    });
    notifList.appendChild(item);
  });
}

// Mark All Notifications as Read
function markAllRead() {
  sampleNotifs.forEach(n => n.read = true);
  renderNotifs();
}

// Event Listener
markReadBtn.addEventListener("click", markAllRead);

// Initialize Dashboard
document.addEventListener("DOMContentLoaded", () => {
  showContent("dashboard", { currentTarget: document.querySelector(".menu-item") });
  renderStats();
  renderApplications();
  renderNotifs();
});
