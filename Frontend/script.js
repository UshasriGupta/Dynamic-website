const form = document.getElementById("studentForm");
const tableBody = document.querySelector("#userTable tbody");

// Load all users
async function loadUsers() {
    const response = await fetch("http://localhost:3000/users");
    const users = await response.json();

    tableBody.innerHTML = "";

    users.forEach(user => {
        tableBody.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
            </tr>
        `;
    });
}

// Submit form
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            phone
        })
    });

    alert("Data Added Successfully");

    form.reset();

    loadUsers();
});

// Load users when page opens
loadUsers();