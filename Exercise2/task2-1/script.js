document.getElementById("loadPostBtn").addEventListener("click", function () {
    const container = document.getElementById("postContainer");

    container.innerHTML = `<p class="loading">Loading...</p>`;

    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch post");
            }
            return response.json();
        })
        .then(post => {
            container.innerHTML = `
                <h3>Title: ${post.title}</h3>
                <p>Body: ${post.body}</p>
            `;
        })
        .catch(error => {
            container.innerHTML = `<p class="error">${error.message}</p>`;
        });
});
