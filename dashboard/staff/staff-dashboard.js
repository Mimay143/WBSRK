// ===========================
// Sidebar Menu & Content Switching
// ===========================
const menuItems = document.querySelectorAll('.menu-item');
const sections = document.querySelectorAll('.content-section');

function showContent(sectionId, event) {
  // Hide all sections
  sections.forEach(sec => sec.style.display = 'none');

  // Show selected section
  const activeSection = document.getElementById(sectionId);
  activeSection.style.display = 'block';

  // Fade-in effect
  activeSection.classList.add('fade-in');
  setTimeout(() => activeSection.classList.remove('fade-in'), 300);

  // Update active menu
  menuItems.forEach(item => item.classList.remove('active'));
  if (event) event.currentTarget.classList.add('active');
}

// Show overview by default
showContent('overview', { currentTarget: menuItems[0] });

// ===========================
// Logout Button
// ===========================
const logoutBtn = document.querySelector('.logout-btn');
logoutBtn.addEventListener('click', () => {
  if (confirm("Are you sure you want to logout?")) {
    window.location.href = "/login_register/login.html";
  }
});

// ===========================
// Sample Data for Dashboard
// ===========================
const submissions = [
  {status: "Pending"}, {status: "In-Process"}, {status: "Approved"},
  {status: "Rejected"}, {status: "Approved"}, {status: "Pending"}, {status: "In-Process"}
];
const tasks = 5;
const reports = 3;

const recentTransactions = [
  "Submission S-223 approved by Ariel",
  "Task T-1002 reassigned to Bianca",
  "Submission S-221 rejected by Carlos",
  "Report R-101 generated"
];

const notifications = [
  "New submission received: S-224",
  "Task T-1003 deadline tomorrow",
  "Report R-102 generated successfully"
];

// ===========================
// Update Summary Cards
// ===========================
document.getElementById("totalSubmissions").textContent = submissions.length;
document.getElementById("assignedTasks").textContent = tasks;
document.getElementById("reportsGenerated").textContent = reports;

// Count submission status
const counts = { Pending:0, "In-Process":0, Approved:0, Rejected:0 };
submissions.forEach(s => counts[s.status]++);
document.getElementById("submissionStatus").textContent =
  `${counts.Pending} / ${counts["In-Process"]} / ${counts.Approved} / ${counts.Rejected}`;

// ===========================
// Populate Activity & Notifications
// ===========================
const recentEl = document.getElementById("recentTransactions");
recentTransactions.forEach(tx => {
  const li = document.createElement("li");
  li.textContent = tx;
  recentEl.appendChild(li);
});

const notifEl = document.getElementById("notificationsList");
notifications.forEach(nt => {
  const li = document.createElement("li");
  li.textContent = nt;
  notifEl.appendChild(li);
});

// ===========================
// Submission Trend Chart
// ===========================
const ctx = document.getElementById('submissionChart').getContext('2d');
const submissionChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "Submissions",
      data: [5, 7, 4, 6, 8, 3, 5],
      backgroundColor: "rgba(37,99,235,0.2)",
      borderColor: "#2563eb",
      borderWidth: 2,
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  }
});
