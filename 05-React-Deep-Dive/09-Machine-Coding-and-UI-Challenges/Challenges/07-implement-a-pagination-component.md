# Implement a Pagination Component

These challenges will help you strengthen your React skills and build a variety of useful and interactive features. Here’s a breakdown of each challenge along with guidance on how to implement them:

### 1. **Implement a Pagination Component**

Create a component that fetches data from an API and allows users to navigate between pages. Handle the API requests, manage page state, and display the fetched data.

- **Key Concepts:** React state, `useEffect`, `useState`, and API pagination.
- **Implementation Steps:**
  - Fetch data from the API based on the current page.
  - Display the list of items with buttons to navigate between pages.
  - Update the page state when users click the pagination buttons.

**Example:**

```js
function Pagination({ apiUrl }) {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetch(`${apiUrl}?_page=${page}&_limit=10`)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setTotalPages(Math.ceil(data.length / 10)); // Adjust according to your API
      });
  }, [page]);

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>{item.title}</div>
      ))}
      <div>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Previous
        </button>
        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
```

### 2. **Design a Search Filter**

Build a component that lets users filter a list of items based on their search input, updating the displayed items dynamically.

- **Key Concepts:** `useState`, `onChange` events, conditional rendering.
- **Implementation Steps:**
  - Create an input field to capture search queries.
  - Filter the list based on the search input and display matching results.

**Example:**

```js
function SearchFilter({ items }) {
  const [query, setQuery] = useState("");
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search items"
      />
      <ul>
        {filteredItems.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

### 3. **Build a Real-time Chat Application**

Use WebSockets or Firebase to implement real-time messaging, allowing users to send and receive messages instantly.

- **Key Concepts:** WebSockets, Firebase, state management, real-time updates.
- **Implementation Steps:**
  - Implement a chat UI with a text input and message list.
  - Use WebSockets or Firebase to send and receive messages in real-time.

### 4. **Create a Modal Component**

Create a reusable modal component that can be triggered by various buttons and supports dynamic content.

- **Key Concepts:** React portals, conditional rendering.
- **Implementation Steps:**
  - Create a modal component with a close button.
  - Use React portals to render the modal outside the normal DOM flow.

**Example:**

```js
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <button onClick={onClose}>Close</button>
        {children}
      </div>
    </div>
  );
}
```

### 5. **Implement an Image Gallery with Lazy Loading**

Create an image gallery that loads images only when they are visible on the screen (lazy loading).

- **Key Concepts:** Intersection Observer API, React Lazy Load.
- **Implementation Steps:**
  - Use the Intersection Observer API to detect when images are visible in the viewport.
  - Dynamically load images when they come into view.

**Example:**

```js
import { useEffect, useState } from "react";

function ImageGallery({ images }) {
  const [visibleImages, setVisibleImages] = useState([]);

  const loadImage = (src) => {
    const img = new Image();
    img.src = src;
    img.onload = () => setVisibleImages((prev) => [...prev, src]);
  };

  useEffect(() => {
    images.forEach((src) => loadImage(src));
  }, [images]);

  return (
    <div className="gallery">
      {visibleImages.map((src, index) => (
        <img key={index} src={src} alt={`Image ${index + 1}`} />
      ))}
    </div>
  );
}
```

These challenges are great ways to improve your front-end skills by building interactive, user-friendly features. Below is a breakdown of each task with guidance on how to approach them:

---

### **6. Develop a Drag-and-Drop Interface**

A drag-and-drop interface allows users to reorder items or drag them between lists. You can use libraries like `react-dnd` or `react-beautiful-dnd` for handling drag-and-drop in React.

**Key Steps:**

- Install the necessary library (e.g., `react-dnd` or `react-beautiful-dnd`).
- Define the structure of your lists (e.g., an array of items).
- Create a **DragSource** and **DropTarget** for your draggable items and lists.
- Handle state updates when items are dropped to ensure the UI reflects the changes.
- Add animations for smoother interactions.

**Example:**

```js
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

function DragAndDropList({ items }) {
  const [list, setList] = useState(items);

  const handleDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;
    const newList = Array.from(list);
    const [movedItem] = newList.splice(source.index, 1);
    newList.splice(destination.index, 0, movedItem);
    setList(newList);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="droppable">
        {(provided) => (
          <ul ref={provided.innerRef} {...provided.droppableProps}>
            {list.map((item, index) => (
              <Draggable key={item.id} draggableId={item.id} index={index}>
                {(provided) => (
                  <li
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    {item.name}
                  </li>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
}
```

---

### **7. Build a Product List with Sorting and Filtering**

A product list with sorting and filtering allows users to view products based on specific criteria, improving the user experience.

**Key Steps:**

- Create an array of product objects with properties like price, rating, and category.
- Use **React state** to manage the list of products and filters.
- Implement sorting based on price, rating, or other criteria by modifying the array.
- Implement filtering to show products within certain categories or price ranges.

**Example:**

```js
const [products, setProducts] = useState(initialProducts);
const [filters, setFilters] = useState({
  category: "All",
  minPrice: 0,
  maxPrice: 1000,
});
const [sortBy, setSortBy] = useState("price");

const handleSort = () => {
  const sorted = [...products].sort((a, b) => a[sortBy] - b[sortBy]);
  setProducts(sorted);
};

const handleFilter = () => {
  const filtered = initialProducts.filter(
    (product) =>
      product.price >= filters.minPrice &&
      product.price <= filters.maxPrice &&
      (filters.category === "All" || product.category === filters.category),
  );
  setProducts(filtered);
};

// JSX structure for filter and sort controls
```

---

### **8. Create a Responsive Navbar**

A responsive navigation bar adapts to different screen sizes, providing a seamless user experience on mobile and desktop.

**Key Steps:**

- Use CSS Media Queries to adjust the layout based on screen size.
- Implement a **hamburger menu** for mobile views that opens a collapsible menu.
- Use JavaScript or CSS transitions for smooth state changes (e.g., menu sliding in/out).

**Example:**

```js
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav>
      <div className="logo">Logo</div>
      <div className={`menu ${isOpen ? 'open' : ''}`}>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>
    </nav>
  );
}

// CSS for media queries and transitions:
@media (max-width: 768px) {
  .menu {
    display: none;
  }
  .menu.open {
    display: block;
  }
}
```

---

### **9. Implement an Infinite Scrolling List**

Infinite scrolling is used to load more content dynamically as the user scrolls down the page. This technique is commonly used for feeds or lists with many items.

**Key Steps:**

- Implement a scroll event listener to detect when the user reaches the bottom of the page or container.
- Trigger data fetching when the bottom is reached and append new items to the list.
- Make sure to handle loading states to avoid issues when data is still being fetched.

**Example:**

```js
import { useEffect, useState } from "react";

function InfiniteScrollList() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchMoreItems = () => {
    if (isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      setItems((prevItems) => [...prevItems, ...newItems]); // Append new items
      setIsLoading(false);
    }, 1000);
  };

  const handleScroll = (event) => {
    const bottom =
      event.target.scrollHeight ===
      event.target.scrollTop + event.target.clientHeight;
    if (bottom) fetchMoreItems();
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading]);

  return (
    <div className="list">
      {items.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
      {isLoading && <div>Loading...</div>}
    </div>
  );
}
```

---

### **10. Build a Real-Time Notifications Component**

A real-time notifications component lets users know about new events (e.g., messages, updates, etc.) dynamically, without refreshing the page.

**Key Steps:**

- Use **WebSockets** or **Polling** to fetch new notifications in real-time.
- Display a notification in a toast-style UI that can be dismissed by the user.
- Optionally, include actions that users can take, like marking notifications as read.

**Example:**

```js
function Notification({ message, onDismiss }) {
  return (
    <div className="notification">
      <p>{message}</p>
      <button onClick={onDismiss}>Dismiss</button>
    </div>
  );
}

function NotificationsList() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const socket = new WebSocket("ws://your-websocket-url");
    socket.onmessage = (event) => {
      setNotifications((prevNotifications) => [
        ...prevNotifications,
        { message: event.data, id: new Date().getTime() },
      ]);
    };
    return () => socket.close();
  }, []);

  const dismissNotification = (id) => {
    setNotifications((prevNotifications) =>
      prevNotifications.filter((notification) => notification.id !== id),
    );
  };

  return (
    <div>
      {notifications.map((notif) => (
        <Notification
          key={notif.id}
          message={notif.message}
          onDismiss={() => dismissNotification(notif.id)}
        />
      ))}
    </div>
  );
}
```

---

By completing these tasks, you’ll gain hands-on experience in building advanced and interactive UI components. The key is to break down each problem into manageable steps and focus on the best user experience possible!
