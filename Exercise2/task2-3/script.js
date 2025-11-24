document.getElementById("searchPostBtn").addEventListener("click", async function () {
    const input = document.getElementById("postIdInput");
    const container = document.getElementById("searchResult");

    const postId = input.value.trim();

    if (!postId || postId < 1 || postId > 100) {
        container.innerHTML = `<p class="error">Please enter a valid post ID between 1 and 100.</p>`;
        return;
    }

    container.innerHTML = `<p class="loading">Searching...</p>`;

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

        if (!response.ok) {
            throw new Error("Post not found");
        }

        const post = await response.json();

        container.innerHTML = `
            <h3>Title: ${post.title}</h3>
            <p>Body: ${post.body}</p>
        `;
    } catch (error) {
        container.innerHTML = `<p class="error">${error.message}</p>`;
    }
});
