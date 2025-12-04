// Sample submissions array (replace with Firebase/DB fetch in production)
let submissions = [
  {
    trackingNumber: "PENRO-123456-001",
    fullName: "Juan Dela Cruz",
    contact: "09123456789",
    requestType: "Permit",
    description: "Requesting permit for tree cutting",
    status: "Pending"
  },
  {
    trackingNumber: "PENRO-123457-002",
    fullName: "Maria Santos",
    contact: "maria@email.com",
    requestType: "Inquiry",
    description: "Inquiry about land application process",
    status: "In Process"
  },
  {
    trackingNumber: "PENRO-123458-003",
    fullName: "Pedro Reyes",
    contact: "09221234567",
    requestType: "Complaint",
    description: "Complaint about illegal logging",
    status: "Pending"
  }
];

const submissionList = document.getElementById("submissionList");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// Function to render submissions
function renderSubmissions(filter = "") {
  submissionList.innerHTML = "";

  const filtered = submissions.filter(sub => 
    sub.trackingNumber.toLowerCase().includes(filter.toLowerCase()) ||
    sub.fullName.toLowerCase().includes(filter.toLowerCase())
  );

  if (filtered.length === 0) {
    submissionList.innerHTML = "<p>No submissions found.</p>";
    return;
  }

  filtered.forEach(sub => {
    const card = document.createElement("div");
    card.className = "submission-card";
    card.innerHTML = `
      <div class="card-content">
        <p><strong>Tracking:</strong> ${sub.trackingNumber}</p>
        <p><strong>Name:</strong> ${sub.fullName}</p>
        <p><strong>Contact:</strong> ${sub.contact}</p>
        <p><strong>Request:</strong> ${sub.requestType}</p>
        <p><strong>Description:</strong> ${sub.description}</p>
        <p><strong>Status:</strong> <span class="status-text">${sub.status}</span></p>
      </div>
      <div class="button-column">
        <button class="pending-btn">Pending</button>
        <button class="in-process-btn">In Process</button>
        <button class="completed-btn">Completed</button>
      </div>
    `;

    // Button actions
    card.querySelector(".pending-btn").addEventListener("click", () => updateStatus(sub.trackingNumber, "Pending"));
    card.querySelector(".in-process-btn").addEventListener("click", () => updateStatus(sub.trackingNumber, "In Process"));
    card.querySelector(".completed-btn").addEventListener("click", () => updateStatus(sub.trackingNumber, "Completed"));

    submissionList.appendChild(card);
  });
}

// Function to update status
function updateStatus(trackingNumber, newStatus) {
  submissions = submissions.map(sub => {
    if (sub.trackingNumber === trackingNumber) {
      sub.status = newStatus;
      alert(`Submission ${trackingNumber} status updated to ${newStatus}`);
      // TODO: update Firebase/DB here
    }
    return sub;
  });
  renderSubmissions(searchInput.value);
}

// Initial render
renderSubmissions();

// Search functionality (real-time + search button)
searchInput.addEventListener("input", () => renderSubmissions(searchInput.value));
searchBtn.addEventListener("click", () => renderSubmissions(searchInput.value));
