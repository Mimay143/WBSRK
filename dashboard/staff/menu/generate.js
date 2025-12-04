// SAMPLE DATA for demo
const items = [
  {
    id: "S-223",
    type: "Submission",
    outcome: "Approved ✅",
    staff: "Ariel",
    remarks: "All requirements valid",
    timeProcessed: "2025-11-30 10:22AM"
  },
  {
    id: "T-1003",
    type: "Task",
    outcome: "Database Updated ✔",
    staff: "Carlos",
    remarks: "Entries cleaned and verified",
    timeProcessed: "2025-11-29 4:01PM",
    completionRate: "87%"
  }
];

const selectItem = document.getElementById("selectItem");
const generateBtn = document.getElementById("generateBtn");
const reportOutput = document.getElementById("reportOutput");
const outputDetails = document.getElementById("outputDetails");
const downloadBtn = document.getElementById("downloadBtn");

// Populate dropdown dynamic
function populateOptions() {
  selectItem.innerHTML += items.map(i => `<option value="${i.id}">${i.id} (${i.type})</option>`).join('');
}
populateOptions();

// Action: Generate report
generateBtn.addEventListener("click", () => {
  const itemId = selectItem.value;
  const reportType = document.getElementById("reportType").value;
  const dateFrom = document.getElementById("dateFrom").value;
  const dateTo = document.getElementById("dateTo").value;

  if(!itemId || !reportType || !dateFrom || !dateTo) {
    alert("⚠ Please complete all required fields!");
    return;
  }

  const item = items.find(i => i.id === itemId);

  // Render output
  reportOutput.style.display = "block";
  outputDetails.innerHTML = `
    <p><strong>ID:</strong> ${item.id}</p><br>
    <p><strong>Type:</strong> ${item.type}</p>
    <p><strong>Processed by:</strong> ${item.staff}</p>
    <p><strong>Outcome:</strong> ${item.outcome}</p>
    <p><strong>Remarks:</strong> ${item.remarks}</p>
    <p><strong>Time Processed:</strong> ${item.timeProcessed}</p>
    <p><strong>Date Range Covered:</strong> ${dateFrom} to ${dateTo}</p>
  `;

  // Set analytics demo values
  document.getElementById("perf").textContent = Math.floor(Math.random()*100) + "%";
  document.getElementById("breakdown").textContent = ["Daily","Weekly","Monthly"][Math.floor(Math.random()*3)];
  document.getElementById("rate").textContent = Math.floor(Math.random()*100) + "%";

});

// Download behavior (demo only — real file export pwede ta himuon later)
downloadBtn.addEventListener("click", () => {
  alert("⬇ Your report (" + document.getElementById("reportType").value + ") is ready for download! (Backend export not connected demo)");
});
