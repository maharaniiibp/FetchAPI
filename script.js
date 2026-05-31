const userList = document.getElementById("userList");
const loading = document.getElementById("loading");
const search = document.getElementById("search");

let users = [];

async function fetchUsers() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        users = await response.json();

        displayUsers(users);

    } catch(error){

        userList.innerHTML =
        "<p>Failed to load data.</p>";

    } finally {

        loading.style.display = "none";

    }
}

function displayUsers(data){

    userList.innerHTML = "";

    data.forEach(user => {

        userList.innerHTML += `
            <div class="card">
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            </div>
        `;
    });
}

search.addEventListener("input", () => {

    const keyword =
    search.value.toLowerCase();

    const filtered =
    users.filter(user =>
        user.name.toLowerCase().includes(keyword)
    );

    displayUsers(filtered);
});

fetchUsers();