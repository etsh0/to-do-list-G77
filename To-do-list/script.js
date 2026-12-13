// add user functionilty
// dynamic rendering uesrs
// empty state
// delete user functionilty
// use local storage to store users data

// All Variables
const usersTableBody = document.getElementById("usersTableBody");
const usersCount = document.getElementById("usersCount");
const addUserForm = document.getElementById("addUserForm");
const nameInput = document.getElementById("fullName");
const roleInput = document.getElementById("userRole");
const salaryInput = document.getElementById("userSalary");
const emailInput = document.getElementById("userEmail");

const defaultUsers = [
  //   {
  //     id: 1,
  //     name: "Ahmed Hesham",
  //     role: "Admin",
  //     salary: 20000,
  //     email: "ahmed@gmail.com",
  //   },
];

function saveUsersToLocalStorage(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function getUsersFromLocalStorage() {
  const storedUsers = localStorage.getItem("users");
  if (storedUsers === null) {
    saveUsersToLocalStorage(defaultUsers);
    return defaultUsers;
  }
  return JSON.parse(storedUsers);
}

// add user logic
if (addUserForm) {
  addUserForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value;
    const email = emailInput.value;
    const role = roleInput.value;
    const salary = salaryInput.value;

    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      role: role,
      salary: salary,
    };

    const users = getUsersFromLocalStorage();
    users.push(newUser);
    saveUsersToLocalStorage(users);
    window.location.href = "./index.html";
  });
}

// render users logic
function renderUsers() {
  //   count of users in the table
  const users = getUsersFromLocalStorage();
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
            <span class="user-badge">AH</span>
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
