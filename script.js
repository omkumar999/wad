// Store users
let users = [];

// Toggle form visibility
function toggleForm() {
  let form = document.getElementById("formContainer");
  form.style.display = (form.style.display === "block") ? "none" : "block";
}

// Load JSON data
fetch("data.json")
  .then(response => response.json())
  .then(data => {
    users = data;

    // Get data from localStorage
    let storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Merge both
    users = [...users, ...storedUsers];

    displayUsers();
  })
  .catch(error => {
    console.log("Error loading JSON:", error);
  });

// Display users in table
function displayUsers() {
  const table = document.getElementById("userTable");
  table.innerHTML = "";

  users.forEach((user, index) => {
    const row = `
      <tr>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.password}</td>
        <td><button class="btn" onclick="deleteUser(${index})" style="background:#f44336;">Delete</button></td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

function deleteUser(index) {
  if(confirm("Are you sure you want to delete this user?")) {
    users.splice(index, 1); // remove user from array
    localStorage.setItem("users", JSON.stringify(users)); // update localStorage
    displayUsers(); // refresh table
  }
}
// Add new user
function addUser() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  let user = { name, email, password };

  users.push(user);

  // Save only new users separately (optional improvement)
  localStorage.setItem("users", JSON.stringify(users));

  displayUsers();

  // Clear inputs
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";

  toggleForm();
}