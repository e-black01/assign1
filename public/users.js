async function userListController(){
    let response = await fetch('http://localhost:3000/users');
    let users = await response.json();
    userListView(users);
    return users;
}

function userListView(users){
    let table = document.getElementById("usertable");

    let view = `<thead><tr>` +
                `<th>User ID</th>` +
                `<th>First Name</th>` +
                `<th>Last Name</th>` +
                `<th>Email</th>` +
                `<th>Username</th>` +
                `<th>Password</th>` +
                `</tr></thead>`;

    users.forEach(user => {
        view = view +
        `<tr>` +
        `<td>${user['userID']}</td>` +
        `<td>${user['firstname']}</td>` +
        `<td>${user['lastname']}</td>` +
        `<td>${user['email']}</td>` +
        `<td>${user['username']}</td>` +
        `<td>${user['password']}</td>` +
        `</tr>`;
    });

    table.innerHTML = view;
}

// Post: Adds new user - Assignment 1
async function addUserController(event){
    event.preventDefault();

    let user = {
        username: document.getElementById("username").value,
        lastname: document.getElementById("lastname").value,
        firstname: document.getElementById("firstname").value,
        password: document.getElementById("password").value,
        email: document.getElementById("email").value,
        urole: document.getElementById("urole").value
    };

    let response = await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    });

    let result = await response.json();

    if (response.ok) {
        document.getElementById("message").innerText = result.message;
        document.getElementById("userForm").reset();

        userListController();
    } else {
        document.getElementById("message").innerText = result.error;
    }
}

document.getElementById("refresh").addEventListener("click", userListController);
document.getElementById("userForm").addEventListener("submit", addUserController);

userListController();
