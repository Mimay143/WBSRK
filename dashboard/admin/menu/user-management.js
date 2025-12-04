// Dummy user data
let users = [
    {id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "Active"},
    {id: 2, name: "Bob Smith", email: "bob@example.com", role: "Staff", status: "Inactive"},
    {id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "Client", status: "Active"}
];

const userList = document.getElementById("userList");
const addUserBtn = document.getElementById("addUserBtn");
const userModal = document.getElementById("userModal");
const closeModal = document.querySelector(".modal .close");
const userForm = document.getElementById("userForm");
const modalTitle = document.getElementById("modalTitle");

let editingUserId = null;

// Render user list
function renderUsers() {
    userList.innerHTML = "";
    const search = document.getElementById("searchInput").value.toLowerCase();
    const roleFilter = document.getElementById("roleFilter").value;
    const statusFilter = document.getElementById("statusFilter").value;

    users
        .filter(user => 
            (user.name.toLowerCase().includes(search) || user.email.toLowerCase().includes(search)) &&
            (roleFilter === "" || user.role === roleFilter) &&
            (statusFilter === "" || user.status === statusFilter)
        )
        .forEach(user => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>${user.status}</td>
                <td>
                    <button class="edit-btn" onclick="editUser(${user.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteUser(${user.id})">Delete</button>
                    <button class="toggle-btn" onclick="toggleStatus(${user.id})">${user.status === "Active" ? "Deactivate" : "Activate"}</button>
                </td>
            `;
            userList.appendChild(tr);
        });
}

// Add/Edit user modal
addUserBtn.addEventListener("click", () => {
    modalTitle.textContent = "Add User";
    userForm.reset();
    editingUserId = null;
    userModal.style.display = "block";
});

closeModal.addEventListener("click", () => {
    userModal.style.display = "none";
});

window.onclick = function(event) {
    if(event.target === userModal) userModal.style.display = "none";
}

// Form submit
userForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const role = document.getElementById("role").value;
    const status = document.getElementById("status").value;

    if(editingUserId) {
        const user = users.find(u => u.id === editingUserId);
        user.name = name;
        user.email = email;
        user.role = role;
        user.status = status;
    } else {
        const newUser = {
            id: Date.now(),
            name,
            email,
            role,
            status
        };
        users.push(newUser);
    }

    userModal.style.display = "none";
    renderUsers();
});

// Edit user
function editUser(id) {
    const user = users.find(u => u.id === id);
    editingUserId = id;
    modalTitle.textContent = "Edit User";
    document.getElementById("name").value = user.name;
    document.getElementById("email").value = user.email;
    document.getElementById("role").value = user.role;
    document.getElementById("status").value = user.status;
    userModal.style.display = "block";
}

// Delete user
function deleteUser(id) {
    if(confirm("Are you sure you want to delete this user?")) {
        users = users.filter(u => u.id !== id);
        renderUsers();
    }
}

// Toggle status
function toggleStatus(id) {
    const user = users.find(u => u.id === id);
    user.status = user.status === "Active" ? "Inactive" : "Active";
    renderUsers();
}

// Filters
document.getElementById("searchInput").addEventListener("input", renderUsers);
document.getElementById("roleFilter").addEventListener("change", renderUsers);
document.getElementById("statusFilter").addEventListener("change", renderUsers);

// Initial render
renderUsers();
