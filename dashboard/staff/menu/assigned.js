// Sample Tasks Data
let tasks = [
  { id: 'T-1001', assigned: 'Ariel', desc: 'Review submission', submission: 'S-223', deadline: addDays(2), status: 'Ongoing', progress: 50, notes: '' },
  { id: 'T-1002', assigned: 'Bianca', desc: 'Prepare Q4 report', submission: 'S-198', deadline: addDays(-3), status: 'Not started', progress: 0, notes: '' },
  { id: 'T-1003', assigned: 'Carlos', desc: 'Update database', submission: 'S-210', deadline: addDays(5), status: 'Ongoing', progress: 70, notes: '' },
  { id: 'T-1004', assigned: 'Erick', desc: 'Finalize permit', submission: 'S-233', deadline: addDays(0), status: 'Completed', progress: 100, notes: '' }
];

// Utility: add or subtract days
function addDays(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

// Render tasks into table
function renderTasks() {
  const today = addDays(0);

  document.getElementById('taskBody').innerHTML = tasks.map(task => {
    const overdue = task.status !== 'Completed' && task.deadline < today;

    return `
      <tr class="${overdue ? 'overdue' : ''}">
        <td>${task.id}</td>
        <td>${task.assigned}</td>
        <td>${task.desc}</td>
        <td>${task.submission}</td>
        <td class="deadline">${task.deadline}</td>
        <td class="status ${task.status.toLowerCase().replace(' ', '')}">${task.status}</td>
        <td>
          <button class="action-btn" onclick="markComplete('${task.id}')">✔️</button>
          <button class="action-btn" onclick="updateProgress('${task.id}')">📊</button>
          <button class="action-btn" onclick="reassignTask('${task.id}')">🔁</button>
        </td>
      </tr>
    `;
  });
}

// ✅ Actions
function markComplete(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, status: 'Completed', progress: 100 } : t);
  renderTasks();
}

function updateProgress(id) {
  const progress = prompt("Enter progress percentage:");
  if (!isNaN(progress)) {
    tasks = tasks.map(t => t.id === id ? { ...t, progress: Number(progress), status: 'Ongoing' } : t);
  }
  renderTasks();
}

function reassignTask(id) {
  const newStaff = prompt("Enter staff name to assign:");
  if (newStaff) {
    tasks = tasks.map(t => t.id === id ? { ...t, assigned: newStaff } : t);
  }
  renderTasks();
}

// 🔍 Filter & search logic
document.getElementById('searchInput').addEventListener('input', function () {
  const query = this.value.toLowerCase();
  tasks = tasks.filter(t => t.desc.toLowerCase().includes(query) || t.assigned.toLowerCase().includes(query));
  renderTasks();
});

document.getElementById('filterStaff').addEventListener('change', function () {
  const staff = this.value;
  tasks = staff ? tasks.filter(t => t.assigned === staff) : tasks;
  renderTasks();
});

document.getElementById('filterStatus').addEventListener('change', function () {
  const status = this.value;
  tasks = status ? tasks.filter(t => t.status === status) : tasks;
  renderTasks();
});

// Initial render
renderTasks();
