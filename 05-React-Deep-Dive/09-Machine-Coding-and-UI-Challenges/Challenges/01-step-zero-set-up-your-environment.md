# Step Zero: Set Up Your Environment

To implement **infinite scroll** with dynamic API integration, we'll follow the steps as outlined in your challenge. The approach will cover everything from fetching data from an API to handling scrolling events, displaying loading indicators, and gracefully managing errors.

We'll use **plain JavaScript** for this example and **JSONPlaceholder API** for mock data. Here's how to implement each part of the solution:

---

### **Step Zero: Set Up Your Environment**

- Create an HTML structure with a container for posts and a loading spinner.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Infinite Scroll</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
    }
    #content {
      padding: 20px;
      background-color: #f7f7f7;
      min-height: 100vh;
    }
    .post {
      background: #fff;
      margin: 10px 0;
      padding: 15px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    #loading {
      text-align: center;
      margin: 20px;
      display: none;
    }
    #loading img {
      width: 30px;
      height: 30px;
    }
  </style>
</head>
<body>

  <div id="content"></div>
  <div id="loading">
    <img src="https://i.gifer.com/ZZ5H.gif" alt="Loading...">
    <p>Loading more posts...</p>
  </div>

  <script src="infinite-scroll.js"></script>
</body>
</html>
```

---

### **Step One: Basic API Integration**

Start by creating a basic function to fetch the first page of data and display it.

```js
let currentPage = 1;
const apiUrl = 'https://jsonplaceholder.typicode.com/posts'; // API endpoint
const contentContainer = document.getElementById('content'); // Container for posts
const loadingIndicator = document.getElementById('loading');

// Function to fetch data
async function fetchData(page) {
  try {
    const response = await fetch(`${apiUrl}?_page=${page}&_limit=10`);
    if (!response.ok) throw new Error('Error fetching data');
    const data = await response.json();
    appendData(data);
  } catch (error) {
    console.error('API Error:', error);
    showError('Unable to load more content.');
  }
}

// Function to append data to the DOM
function appendData(data) {
  data.forEach((item) => {
    const post = document.createElement('div');
    post.className = 'post';
    post.innerHTML = `<h3>${item.title}</h3><p>${item.body}</p>`;
    contentContainer.appendChild(post);
  });
}

// Initial fetch when page loads
fetchData(currentPage);
```

---

### **Step Two: Add Infinite Scroll Logic**

Next, we’ll implement scroll detection to load new content as the user scrolls near the bottom of the page.

```js
// Scroll event listener
window.addEventListener('scroll', () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
    currentPage++;
    fetchDataWithLoading(currentPage);
  }
});

// Function to fetch data with loading indication
async function fetchDataWithLoading(page) {
  loadingIndicator.style.display = 'block'; // Show loading spinner
  await fetchData(page);
  loadingIndicator.style.display = 'none'; // Hide spinner once data is loaded
}
```

---

### **Step Three: Show a Loading Indicator**

To enhance the user experience, we’ll show a loading spinner whenever more content is being fetched.

We’ve already added a `#loading` element in the HTML and a loading spinner inside it. The function `fetchDataWithLoading()` handles showing and hiding this spinner.

---

### **Step Four: Handle Edge Cases**

Now, we'll handle edge cases such as no more data to load and error handling.

1. **No More Data**: If the API returns an empty array, we stop the scroll event from firing and show an appropriate message.
2. **Error Handling**: Show a message when the API request fails.

```js
async function fetchData(page) {
  try {
    const response = await fetch(`${apiUrl}?_page=${page}&_limit=10`);
    if (!response.ok) throw new Error('Error fetching data');
    const data = await response.json();
    
    if (data.length === 0) {
      window.removeEventListener('scroll', handleScroll); // Stop scroll listener
      showError('No more content to load.');
      return;
    }
    
    appendData(data);
  } catch (error) {
    console.error('API Error:', error);
    showError('Unable to load more content.');
  }
}

// Error display function
function showError(message) {
  const errorElement = document.createElement('div');
  errorElement.className = 'error';
  errorElement.innerText = message;
  contentContainer.appendChild(errorElement);
}
```

---

### **Step Five: Optional Enhancements**

1. **Throttle Scroll Events**: You can use throttling to prevent the scroll event from firing too frequently. Here’s how you can implement a simple throttle mechanism using `setTimeout`:

```js
let isFetching = false;

window.addEventListener('scroll', () => {
  if (isFetching) return;

  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
    isFetching = true;
    currentPage++;
    fetchDataWithLoading(currentPage).finally(() => {
      isFetching = false;
    });
  }
});
```

1. **Custom Styles**: Make sure to apply appropriate styles to the posts, the loading indicator, and error messages. You can modify the HTML/CSS above for your needs.

2. **Testing**: Ensure that the API request, scrolling behavior, and error handling work as expected. Tools like Jest or Mocha can be used for unit testing.

---

### **Final Result**

Once the code is implemented, the application will:

- Load 10 posts at a time from JSONPlaceholder.
- Dynamically fetch more posts when the user scrolls near the bottom.
- Show a loading spinner while fetching more data.
- Display an error message if fetching fails.
- Stop loading when there is no more data.

With these steps, you will have built a simple infinite scroll implementation with dynamic API integration, handling both successful and error states efficiently.
