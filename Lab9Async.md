# Lab 9 Aysnchronous Javascript

## Exercise 1: Understanding Promises

### Goal
Create and work with basic Promises to understand asynchronous flow.

### Tasks

**Task 1.1: Create a Simple Promise**
Create a Promise that resolves after 2 seconds with the message "Promise completed!"

```js
// Your code here
function createPromise() {
    // Create and return a Promise
    // Use setTimeout to delay 2 seconds
    // Then resolve with "Promise completed!"
}

// Test your code
createPromise().then(message => {
    console.log(message); // Should print: "Promise completed!"
});
```

**Expected Output:**
```
(After 2 seconds)
Promise completed!
```



**Task 1.2: Promise with Success/Failure**
Create a function that returns a Promise. It should randomly succeed or fail.
- If successful (50% chance): resolve with "Operation successful!"
- If failed (50% chance): reject with "Operation failed!"

```js
// Your code here
function randomPromise() {
    return new Promise((resolve, reject) => {
        // Use Math.random() to decide success or failure
        // Math.random() > 0.5 means success
    });
}

// Test your code
randomPromise()
    .then(message => console.log("✓", message))
    .catch(error => console.error("✗", error));
```

---

**Task 1.3: Promise Chain**
Create three functions that return Promises. Chain them together so they execute one after another.

```js
// Your code here
function step1() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 1: Preparing ingredients");
            resolve("Ingredients ready");
        }, 1000);
    });
}

function step2(previousResult) {
    // Create a Promise that waits 1 second
    // Log: "Step 2: Cooking"
    // Resolve with: "Food cooked"
}

function step3(previousResult) {
    // Create a Promise that waits 1 second
    // Log: "Step 3: Plating"
    // Resolve with: "Meal ready!"
}

// Chain them together
// step1 → step2 → step3
// Then log the final result
```

**Expected Output:**
```
Step 1: Preparing ingredients
(1 second later)
Step 2: Cooking
(1 second later)
Step 3: Plating
(1 second later)
Final result: Meal ready!
```

---

**Task 1.4: Promise.all() Practice**
Create three Promises that simulate loading different data. Use Promise.all() to wait for all of them.

```js
// Your code here
function loadUsers() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(["Alice", "Bob", "Charlie"]);
        }, 2000);
    });
}

function loadPosts() {
    // Create a Promise that resolves after 1 second
    // Return an array of 3 post titles
}

function loadComments() {
    // Create a Promise that resolves after 1.5 seconds
    // Return a number (e.g., 42 comments)
}

// Use Promise.all() to wait for all three
// Then log all results
```

**Expected Output:**
```
(After 2 seconds - when all complete)
Users: Alice, Bob, Charlie
Posts: [your post titles]
Comments: 42
```

---

## Exercise 2: Fetch API Basics

### Goal
Learn to fetch data from APIs and display it on a webpage.

### Setup
Create an HTML file with this structure:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Fetch Practice</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        button { padding: 10px 20px; margin: 10px 0; cursor: pointer; }
        .user-card { border: 1px solid #ddd; padding: 15px; margin: 10px 0; }
        .error { color: red; }
        .loading { color: blue; }
    </style>
</head>
<body>
    <h1>Fetch API Practice</h1>
    
    <!-- Task 2.1 -->
    <h2>Task 2.1: Load Single Post</h2>
    <button id="loadPostBtn">Load Post</button>
    <div id="postContainer"></div>
    
    <!-- Task 2.2 -->
    <h2>Task 2.2: Load User List</h2>
    <button id="loadUsersBtn">Load Users</button>
    <div id="usersContainer"></div>
    
    <!-- Task 2.3 -->
    <h2>Task 2.3: Search Posts</h2>
    <input type="number" id="postIdInput" placeholder="Enter post ID (1-100)" min="1" max="100">
    <button id="searchPostBtn">Search</button>
    <div id="searchResult"></div>
    
    <script src="script.js"></script>
</body>
</html>
```

---

### Tasks

**Task 2.1: Load and Display a Single Post**
When the button is clicked, fetch post #1 from JSONPlaceholder and display it.

API: `https://jsonplaceholder.typicode.com/posts/1`

```js
// Your code here
document.getElementById("loadPostBtn").addEventListener("click", function() {
    // 1. Show "Loading..." message
    // 2. Fetch the post from the API
    // 3. Convert response to JSON
    // 4. Display the post title and body in the postContainer div
    // 5. Handle errors (show error message if fetch fails)
});
```

**Expected Display:**
```
Title: [post title]
Body: [post body]
```

---

**Task 2.2: Load and Display Multiple Users**
When the button is clicked, fetch the first 5 users and display them as cards.

API: `https://jsonplaceholder.typicode.com/users?_limit=5`

```js
// Your code here
document.getElementById("loadUsersBtn").addEventListener("click", function() {
    // 1. Show "Loading users..." message
    // 2. Fetch users from API
    // 3. Convert response to JSON
    // 4. Loop through users array
    // 5. Create a div for each user with class "user-card"
    // 6. Display: name, email, and phone
    // 7. Handle errors
});
```

**Expected Display:**
```
[User Card]
Name: Leanne Graham
Email: Sincere@april.biz
Phone: 1-770-736-8031 x56442

[User Card]
Name: Ervin Howell
Email: Shanna@melissa.tv
Phone: 010-692-6593 x09125

... (3 more users)
```

---

**Task 2.3: Search for Specific Post**
Allow user to enter a post ID and fetch that specific post.

API: `https://jsonplaceholder.typicode.com/posts/{id}`

```js
// Your code here
document.getElementById("searchPostBtn").addEventListener("click", async function() {
    // 1. Get the post ID from the input field
    // 2. Validate: if empty or invalid, show error message
    // 3. Show "Searching..." message
    // 4. Fetch the post with that ID
    // 5. Check if response is ok (404 if post doesn't exist)
    // 6. Display the post
    // 7. Handle errors (post not found, network error)
});
```

**Bonus:** Use async/await instead of .then()

---


## Exercise 3: Building a User Profile Viewer

### Goal
Create a complete application that fetches and displays user information with their posts.

### Setup HTML
```html
<!DOCTYPE html>
<html>
<head>
    <title>User Profile Viewer</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .profile {
            border: 2px solid #4CAF50;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
        }
        
        .profile h2 {
            margin-top: 0;
            color: #4CAF50;
        }
        
        .post {
            background-color: #f5f5f5;
            padding: 15px;
            margin: 10px 0;
            border-radius: 5px;
            border-left: 4px solid #2196F3;
        }
        
        .post h4 {
            margin-top: 0;
            color: #2196F3;
        }
        
        button {
            background-color: #4CAF50;
            color: white;
            padding: 12px 24px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 16px;
        }
        
        button:hover {
            background-color: #45a049;
        }
        
        .loading {
            text-align: center;
            color: #666;
            font-style: italic;
        }
        
        .error {
            color: red;
            padding: 10px;
            background-color: #ffe6e6;
            border-radius: 4px;
        }
        
        select {
            padding: 8px;
            font-size: 16px;
            margin-right: 10px;
        }
    </style>
</head>
<body>
    <h1>User Profile Viewer</h1>
    
    <div>
        <select id="userSelect">
            <option value="">-- Select a User --</option>
            <option value="1">User 1</option>
            <option value="2">User 2</option>
            <option value="3">User 3</option>
            <option value="4">User 4</option>
            <option value="5">User 5</option>
        </select>
        <button id="loadBtn">Load Profile</button>
    </div>
    
    <div id="content"></div>
    
    <script src="script.js"></script>
</body>
</html>
```

---

### Tasks

**Task 3.1: Fetch User Profile**
When a user is selected and button clicked, fetch their profile information.

API: `https://jsonplaceholder.typicode.com/users/{id}`

Display:
- Name
- Email
- Phone
- Website
- Company name

---

**Task 3.2: Fetch User's Posts**
After loading the profile, automatically fetch all posts by that user.

API: `https://jsonplaceholder.typicode.com/posts?userId={id}`

Display each post with:
- Post title
- Post body
- Post ID

---

**Task 3.3: Error Handling**
Handle these scenarios:
- No user selected (show error message)
- Network error (show user-friendly error)
- User not found (show appropriate message)

---

**Task 3.4: Loading States**
Show appropriate messages:
- "Loading profile..." while fetching user
- "Loading posts..." while fetching posts
- Clear previous content before loading new user

---

### Complete Code Structure

```js
// Global variable to store content div
let contentDiv = document.getElementById("content");

// Main load function
document.getElementById("loadBtn").addEventListener("click", async function() {
    // Get selected user ID
    let userId = document.getElementById("userSelect").value;
    
    // Validate selection
    if (!userId) {
        contentDiv.innerHTML = '<p class="error">Please select a user!</p>';
        return;
    }
    
    // Clear previous content
    contentDiv.innerHTML = '<p class="loading">Loading profile...</p>';
    
    try {
        // Task 3.1: Fetch user profile
        let user = await fetchUser(userId);
        
        // Display user profile
        displayUserProfile(user);
        
        // Task 3.2: Fetch user's posts
        contentDiv.innerHTML += '<p class="loading">Loading posts...</p>';
        let posts = await fetchUserPosts(userId);
        
        // Display posts
        displayPosts(posts);
        
    } catch (error) {
        // Task 3.3: Error handling
        contentDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
});

// TODO: Implement these functions

async function fetchUser(userId) {
    // Fetch user from API
    // Return user object
    // Throw error if fails
}

async function fetchUserPosts(userId) {
    // Fetch posts from API
    // Return array of posts
    // Throw error if fails
}

function displayUserProfile(user) {
    // Create HTML for user profile
    // Add to contentDiv
}

function displayPosts(posts) {
    // Create HTML for all posts
    // Add to contentDiv
}
```

---

### Bonus Challenges

**Bonus 1:** Add a post counter showing "X posts by this user"

**Bonus 2:** Add a "Load More" button to show only 3 posts initially

**Bonus 3:** Make post titles clickable to show/hide post body

**Bonus 4:** Add user's address information (street, city, zipcode)

**Bonus 5:** Use Promise.all() to load user and posts simultaneously

