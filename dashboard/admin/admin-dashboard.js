document.addEventListener("DOMContentLoaded", () => {

  /* ------------------- SIDEBAR NAVIGATION ------------------- */
  const menuItems = document.querySelectorAll(".menu-item");
  const sections = document.querySelectorAll(".content-section");

  window.showContent = function (sectionId, event) {
    menuItems.forEach(btn => btn.classList.remove("active"));
    if (event) event.currentTarget.classList.add("active");
    sections.forEach(sec => sec.style.display = "none");

    const selected = document.getElementById(sectionId);
    if (selected) {
      selected.style.display = "block";
      selected.classList.add("fade-in");
    }
  };

  showContent("dashboard"); // default

  /* ------------------- INITIAL EMPTY DASHBOARD ------------------- */
  document.getElementById("totalRequests").innerText = 0;
  document.getElementById("pendingRequests").innerText = 0;
  document.getElementById("completedRequests").innerText = 0;
  document.getElementById("recentSubmissions").innerHTML = "";
  document.getElementById("recentUsers").innerHTML = "";

  /* ------------------- LOAD CULTURAL REQUESTS ------------------- */
  function loadCulturalRequests() {
    return JSON.parse(localStorage.getItem("cultural_requests")) || [];
  }

  /* ------------------- UPDATE DASHBOARD FUNCTIONS ------------------- */
  function updateDashboardStats() {
    const requests = loadCulturalRequests();
    document.getElementById("totalRequests").innerText = requests.length || 0;
    document.getElementById("pendingRequests").innerText = requests.filter(r => r.status === "Pending").length || 0;
    document.getElementById("completedRequests").innerText = requests.filter(r => r.status === "Completed" || r.status === "Approved").length || 0;
  }

  function updateRecentSubmissions() {
    const requests = loadCulturalRequests().slice(-5).reverse();
    const recentList = document.getElementById("recentSubmissions");
    recentList.innerHTML = "";
    requests.forEach(req => {
      const li = document.createElement("li");
      li.innerText = `${req.id} - ${req.serviceType} - ${req.status}`;
      recentList.appendChild(li);
    });
  }

  function updateRecentUsers() {
    const requests = loadCulturalRequests().slice(-5).reverse();
    const recentUsers = document.getElementById("recentUsers");
    recentUsers.innerHTML = "";
    requests.forEach(req => {
      const li = document.createElement("li");
      li.textContent = req.fullname;
      recentUsers.appendChild(li);
    });
  }

  /* ------------------- DYNAMIC CHARTS ------------------- */
  const submissionsChartCtx = document.getElementById("submissionsChart").getContext('2d');
  const submissionsChart = new Chart(submissionsChartCtx, {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: "Submissions",
        data: [],
        backgroundColor: 'rgba(52,152,219,0.2)',
        borderColor: 'rgba(52,152,219,1)',
        borderWidth: 2,
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true } },
      scales: {
        x: { title: { display: true, text: 'Date' } },
        y: { beginAtZero: true, title: { display: true, text: 'Submissions' } }
      }
    }
  });

  const servicesChartCtx = document.getElementById("servicesChart").getContext('2d');
  const servicesChart = new Chart(servicesChartCtx, {
    type: 'bar',
    data: {
      labels: ["Biodiversity", "Forestry", "Land", "Map"],
      datasets: [{
        label: "Requests",
        data: [0, 0, 0, 0],
        backgroundColor: 'rgba(46,204,113,0.7)',
        borderColor: 'rgba(39,174,96,1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true } },
      scales: { y: { beginAtZero: true } }
    }
  });

  /* ------------------- UPDATE CHART DATA ------------------- */
  function updateCharts() {
    const requests = loadCulturalRequests();

    // ===== Submissions Chart =====
    const submissionsByDate = {};
    requests.forEach(req => {
      const date = new Date(req.dateSubmitted).toLocaleDateString();
      submissionsByDate[date] = (submissionsByDate[date] || 0) + 1;
    });

    const sortedDates = Object.keys(submissionsByDate).sort((a, b) => new Date(a) - new Date(b));
    const countsPerDate = sortedDates.map(date => submissionsByDate[date]);

    submissionsChart.data.labels = sortedDates;
    submissionsChart.data.datasets[0].data = countsPerDate;
    submissionsChart.update();

    // ===== Services Chart =====
    const types = ["Biodiversity", "Forestry", "Land", "Map"];
    const counts = types.map(t => requests.filter(r => r.serviceType === t).length);

    servicesChart.data.datasets[0].data = counts;
    servicesChart.update();
  }

  /* ------------------- LOGOUT ------------------- */
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to log out?")) window.location.href = "/login_register/login.html";
  });

  /* ------------------- MODALS ------------------- */
  const addUserBtn = document.querySelector(".quick-access button:nth-child(1)");
  const createAnnouncementBtn = document.querySelector(".quick-access button:nth-child(2)");
  const viewLogsBtn = document.querySelector(".quick-access button:nth-child(3)");

  function openModal(id) { document.getElementById(id).setAttribute("aria-hidden", "false"); }
  function closeModal(id) { document.getElementById(id).setAttribute("aria-hidden", "true"); }

  addUserBtn.addEventListener("click", () => openModal("addUserModal"));
  createAnnouncementBtn.addEventListener("click", () => openModal("createAnnouncementModal"));
  viewLogsBtn.addEventListener("click", () => {
    openModal("viewLogsModal");
    const logsList = document.getElementById("logsList");
    logsList.innerHTML = "";
    ["User Admin logged in", "New Cultural Service Request received", "System Announcement created"].forEach(log => {
      const li = document.createElement("li");
      li.textContent = log;
      logsList.appendChild(li);
    });
  });

  document.querySelectorAll(".modal [data-close]").forEach(btn => btn.addEventListener("click", () => closeModal(btn.dataset.close)));

  /* ------------------- INITIAL UPDATE ------------------- */
  updateDashboardStats();
  updateRecentSubmissions();
  updateRecentUsers();
  updateCharts();

  /* ------------------- CROSS-TAB / EVENT UPDATES ------------------- */
  window.addEventListener("storage", (event) => {
    if (event.key === "cultural_requests") {
      updateDashboardStats();
      updateRecentSubmissions();
      updateRecentUsers();
      updateCharts();
    }
  });

  // Update immediately if a new request is submitted in the same tab
  window.addEventListener("culturalRequestUpdated", () => {
    updateDashboardStats();
    updateRecentSubmissions();
    updateRecentUsers();
    updateCharts();
  });
});
