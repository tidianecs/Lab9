document.getElementById("loadUsersBtn").addEventListener("click", function () {
    const container = document.getElementById("usersContainer");

    container.innerHTML = `<p class="loading">Loading users...</p>`;

    fetch("https://jsonplaceholder.typicode.com/users?_limit=5")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to load users");
            }
            return response.json();
        })
        .then(users => {
            container.innerHTML = ""; // clear loading message

            users.forEach(user => {
                const card = document.createElement("div");
                card.classList.add("user-card");

                card.innerHTML = `
                    <p><strong>Name:</strong> ${user.name}</p>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Phone:</strong> ${user.phone}</p>
                `;

                container.appendChild(card);
            });
        })
        .catch(error => {
            container.innerHTML = `<p class="error">${error.message}</p>`;
        });
});
