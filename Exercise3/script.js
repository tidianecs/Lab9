let contentDiv = document.getElementById("content");

// Main load function
document.getElementById("loadBtn").addEventListener("click", async function () {
    let userId = document.getElementById("userSelect").value;

    if (!userId) {
        contentDiv.innerHTML = '<p class="error">Please select a user!</p>';
        return;
    }

    contentDiv.innerHTML = '<p class="loading">Loading profile...</p>';

    try {
        // Task 3.1: Fetch user profile
        let user = await fetchUser(userId);

        contentDiv.innerHTML = ""; // Clear loading message
        displayUserProfile(user);

        // Task 3.2: Fetch posts
        contentDiv.innerHTML += '<p class="loading">Loading posts...</p>';
        let posts = await fetchUserPosts(userId);

        displayPosts(posts);

    } catch (error) {
        // Task 3.3: Error handling
        contentDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
});

// Task 3.1 - Fetch User Profile
async function fetchUser(userId) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error("User not found");
        }
        throw new Error("Failed to load user profile");
    }

    return await response.json();
}


// Task 3.2 - Fetch User Posts
async function fetchUserPosts(userId) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);

    if (!response.ok) {
        throw new Error("Failed to load posts");
    }

    return await response.json();
}


function displayUserProfile(user) {
    const html = `
        <div class="profile">
            <h2>${user.name}</h2>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Website:</strong> ${user.website}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        </div>
    `;

    contentDiv.innerHTML = html;
}


function displayPosts(posts) {
    contentDiv.innerHTML += `<h3>${posts.length} Posts by this user:</h3>`;

    posts.forEach(post => {
        const html = `
            <div class="post">
                <h4>${post.title} (ID: ${post.id})</h4>
                <p>${post.body}</p>
            </div>
        `;

        contentDiv.innerHTML += html;
    });
}