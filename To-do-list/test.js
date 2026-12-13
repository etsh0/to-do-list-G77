// Key used to store users array in localStorage
const STORAGE_KEY = "users";

// Starter data shown on first visit before any users are saved
const defaultUsers = [
  {
    id: 1,
    name: "Ahmed Hesham",
    role: "Super Admin",
    email: "Ahmed@gmail.com",
    salary: "$20,000",
  },
];

// Read users array from localStorage
function getUsers() {
  const storedUsers = localStorage.getItem(STORAGE_KEY);
  if (storedUsers === null) {
    saveUsers(defaultUsers);
    return defaultUsers;
  }
  return JSON.parse(storedUsers);
}

// Save users array to localStorage
function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

// Build 1-2 letter initials from a full name (e.g. "John Doe" -> "JD")
function getInitials(fullName) {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

// ==========================================
// 1. Add User Page Logic (add-user.html)
// ==========================================
const addUserForm = document.getElementById("addUserForm");

if (addUserForm) {
  addUserForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const role = document.getElementById("userRole").value.trim();
    const salary = document.getElementById("userSalary").value.trim();
    const email = document.getElementById("userEmail").value.trim();

    if (!name || !role || !salary || !email) {
      alert("Please fill in all required fields.");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      role,
      salary,
      email,
    };

    const users = getUsers();
    users.push(newUser);
    saveUsers(users);

    window.location.href = "./index.html";
  });
}

// ==========================================
// 2. Users Table Page Logic (index.html)
// ==========================================
const usersTableBody = document.getElementById("usersTableBody");
const usersCount = document.getElementById("usersCount");

function renderUsers() {
  const users = getUsers();

  if (usersCount) {
    usersCount.textContent = users.length;
  }

  if (users.length === 0) {
    usersTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-secondary py-4">
          No users found. Click "Add User" to create one.
        </td>
      </tr>
    `;
    return;
  }

  usersTableBody.innerHTML = users
    .map(
      (user) => `
        <tr>
          <td class="d-flex align-items-center gap-2 p-3">
            <span class="user-badge">${getInitials(user.name)}</span>
            <span>${user.name}</span>
          </td>
          <td>
            <span class="user-role">${user.role}</span>
          </td>
          <td class="p-3">${user.email}</td>
          <td class="p-3">${user.salary}</td>
          <td class="p-3">
            <button class="btn bg-body-secondary border px-4 text-dark">
              Edit
            </button>
            <button class="btn bg-danger text-light">Delete</button>
          </td>
        </tr>
      `,
    )
    .join("");
}

if (usersTableBody) {
  renderUsers();
}
