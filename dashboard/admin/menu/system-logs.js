// Sample Logs Data
const logs = [
  { user: "John Doe", role: "Admin", action: "Logged in", date: "2025-12-01 08:23 AM" },
  { user: "Maria Cruz", role: "Staff", action: "Updated application #124", date: "2025-12-01 09:10 AM" },
  { user: "Client001", role: "Client", action: "Submitted a request", date: "2025-12-01 10:45 AM" },
  { user: "Admin2", role: "Admin", action: "Deleted announcement", date: "2025-12-02 01:15 PM" },
  { user: "Staff99", role: "Staff", action: "Approved application #122", date: "2025-12-02 02:50 PM" }
];

// Render Logs
function displayLogs(list) {
  const tbody = document.getElementById("logsBody");
  tbody.innerHTML = "";

  list.forEach(log => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${log.user}</td>
      <td>${log.role}</td>
      <td>${log.action}</td>
      <td>${log.date}</td>
    `;
    tbody.appendChild(row);
  });
}

// Filtering Logic
function applyFilters() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const role = document.getElementById("userFilter").value;
  const date = document.getElementById("dateFilter").value;

  let filtered = logs.filter(log => {
    const inSearch =
      log.user.toLowerCase().includes(search) ||
      log.action.toLowerCase().includes(search);

    const inRole = role ? log.role === role : true;

    const inDate = date ? log.date.startsWith(date) : true;

    return inSearch && inRole && inDate;
  });

  displayLogs(filtered);
}

// Event Listeners
document.getElementById("searchBtn").addEventListener("click", applyFilters);
document.getElementById("searchInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") applyFilters();
});

document.getElementById("userFilter").addEventListener("change", applyFilters);
document.getElementById("dateFilter").addEventListener("change", applyFilters);

document.getElementById("clearFilters").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  document.getElementById("userFilter").value = "";
  document.getElementById("dateFilter").value = "";
  displayLogs(logs);
});

// Initial Load
displayLogs(logs);
