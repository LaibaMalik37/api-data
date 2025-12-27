// API fetch
fetch("https://dummyjson.com/users")
    .then(response => response.json())
    .then(data => {
        const users = data.users;
        const container = document.getElementById("users-container");

        users.forEach(user => {
            const card = document.createElement("div");
            card.classList.add("user-card");
            card.innerHTML = `
                <img src="${user.image}" alt="${user.firstName}">
                <h3>${user.firstName} ${user.lastName}</h3>
                <p>Email: ${user.email}</p>
                <p>Phone: ${user.phone}</p>
            `;
            container.appendChild(card);
        });
    })
    .catch(error => console.log("Error fetching users:", error));
