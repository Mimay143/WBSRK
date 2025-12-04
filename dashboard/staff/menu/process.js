// Sample pending submissions
const sampleSubmissions = [
  {
    trackingNumber: "PENRO-123456-001",
    fullName: "Juan Dela Cruz",
    contact: "09123456789",
    requestType: "Permit",
    description: "Requesting permit for tree cutting"
  },
  {
    trackingNumber: "PENRO-123457-002",
    fullName: "Maria Santos",
    contact: "maria@email.com",
    requestType: "Inquiry",
    description: "Inquiry about land application process"
  },
  {
    trackingNumber: "PENRO-123458-003",
    fullName: "Pedro Reyes",
    contact: "09221234567",
    requestType: "Complaint",
    description: "Complaint about illegal logging"
  }
];

const submissionList = document.getElementById('submissionList');

function loadSubmissions() {
  submissionList.innerHTML = "";

  if (sampleSubmissions.length === 0) {
    submissionList.innerHTML = "<p>No pending submissions.</p>";
    return;
  }

  sampleSubmissions.forEach((data) => {
    const card = document.createElement("div");
    card.className = "submission-card";
    card.innerHTML = `
      <div class="card-content">
        <p><strong>Tracking:</strong> ${data.trackingNumber}</p>
        <p><strong>Name:</strong> ${data.fullName}</p>
        <p><strong>Contact:</strong> ${data.contact}</p>
        <p><strong>Request:</strong> ${data.requestType}</p>
        <p><strong>Description:</strong> ${data.description}</p>
      </div>
      <div class="button-column">
        <button class="in-process-btn">Mark as In Process</button>
        <button class="completed-btn">Mark as Completed</button>
      </div>
    `;

    // Button actions
    const inBtn = card.querySelector(".in-process-btn");
    const comBtn = card.querySelector(".completed-btn");

    inBtn.addEventListener("click", () => {
      alert(`Submission ${data.trackingNumber} updated to In Process`);
      // TODO: update Firestore / backend here
    });

    comBtn.addEventListener("click", () => {
      alert(`Submission ${data.trackingNumber} updated to Completed`);
      // TODO: update Firestore / backend here
    });

    submissionList.appendChild(card);
  });
}

// Load sample submissions on page load
loadSubmissions();
