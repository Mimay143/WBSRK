// ============= ELEMENTS =============
const modal = document.getElementById("roleModal");
const modalTitle = document.getElementById("modalRoleTitle");
const modalUsername = document.getElementById("modalUsername");
const modalPassword = document.getElementById("modalPassword");
const modalLoginBtn = document.getElementById("modalLoginBtn");
const closeBtn = document.querySelector(".close-btn");

let currentRole = "";

// Load users correctly
function loadUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// Save users (if ever needed)
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// ============= OPEN ROLE LOGIN MODAL =============
document.querySelectorAll(".role-btn").forEach(button => {
  button.addEventListener("click", () => {
    const selectedRole = button.dataset.role;
    const users = loadUsers();

    if (users.length === 0) {
      alert("No users registered yet. Please register first.");
      return;
    }

    currentRole = selectedRole;

    modalTitle.textContent = `${currentRole} Login`;
    modalUsername.value = "";
    modalPassword.value = "";
    modal.style.display = "flex";
  });
});

// ============= CLOSE MODAL =============
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});

// ============= LOGIN FUNCTION =============
modalLoginBtn.addEventListener("click", () => {
  const users = loadUsers();
  const username = modalUsername.value.trim();
  const password = modalPassword.value.trim();

  if (!username || !password) {
    alert("Please fill in all fields.");
    return;
  }

  const foundUser = users.find(
    u => u.username === username && u.password === password && u.role === currentRole
  );

  if (!foundUser) {
    alert("Invalid login credentials or wrong role.");
    return;
  }

  // Save logged in user
  localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

  // Redirect based on role
  switch (currentRole) {
    case "Admin":
      window.location.href = "../dashboard/admin/admin-dashboard.html";
      break;

    case "Staff":
      window.location.href = "../dashboard/staff/staff-dashboard.html";
      break;

    case "Client":
      window.location.href = "../dashboard/client/client-dashboard.html";
      break;
  }
});
