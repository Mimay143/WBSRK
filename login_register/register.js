document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (password.value !== confirmPassword.value) {
      alert("Passwords do not match!");
      return;
    }

    // Collect form data
    const newUser = {
      fullName: document.getElementById("fullName").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      username: document.getElementById("username").value,
      password: password.value,
      role: document.getElementById("role").value
    };

    // Get saved users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if username already exists
    const existingUser = users.find(user => user.username === newUser.username);

    if (existingUser) {
      alert("Username already taken! Try another.");
      return;
    }

    // Add new user to the list
    users.push(newUser);

    // Save back to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");
    window.location.href = "login.html";
  });
});