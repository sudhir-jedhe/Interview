# Complete React CRUD Component

Here is a self-contained, fully functional React CRUD application using functional components and the `useState` hook. It allows you to **Create**, **Read**, **Update**, and **Delete** simple task/item records.

### Complete React CRUD Component

```js
import React, { useState } from "react";

export default function SimpleCrudApp() {
  // State for items array (Read)
  const [items, setItems] = useState([
    { id: 1, title: "Learn React Hooks", category: "Work" },
    { id: 2, title: "Buy groceries", category: "Personal" },
  ]);

  // Form input state (Create / Update)
  const [formData, setFormData] = useState({ title: "", category: "Work" });

  // State to track if we are editing an item
  const [editingId, setEditingId] = useState(null);

  // Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // CREATE or UPDATE Item
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingId !== null) {
      // UPDATE logic
      setItems(
        items.map((item) =>
          item.id === editingId ? { ...item, ...formData } : item,
        ),
      );
      setEditingId(null);
    } else {
      // CREATE logic
      const newItem = {
        id: Date.now(),
        ...formData,
      };
      setItems([...items, newItem]);
    }

    // Reset Form
    setFormData({ title: "", category: "Work" });
  };

  // Populate Form for UPDATE
  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({ title: item.title, category: item.category });
  };

  // DELETE Item
  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setFormData({ title: "", category: "Work" });
    }
  };

  // Cancel Editing Mode
  const handleCancel = () => {
    setEditingId(null);
    setFormData({ title: "", category: "Work" });
  };

  return (
    <div style={styles.container}>
      <h2>React CRUD Application</h2>

      {/* CREATE / UPDATE FORM */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <h3>{editingId ? "Edit Item" : "Add New Item"}</h3>
        <div style={styles.inputGroup}>
          <input
            type="text"
            name="title"
            placeholder="Item title..."
            value={formData.title}
            onChange={handleInputChange}
            style={styles.input}
            required
          />
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            style={styles.select}
          >
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Shopping">Shopping</option>
          </select>
          <button type="submit" style={styles.btnSubmit}>
            {editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancel}
              style={styles.btnCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* READ / DISPLAY LIST */}
      <div style={styles.list}>
        <h3>Items List ({items.length})</h3>
        {items.length === 0 ? (
          <p>No items available. Add one above!</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items.map((item) => (
              <li key={item.id} style={styles.listItem}>
                <div>
                  <strong>{item.title}</strong>{" "}
                  <span style={styles.badge}>{item.category}</span>
                </div>
                <div>
                  <button
                    onClick={() => handleEdit(item)}
                    style={styles.btnEdit}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={styles.btnDelete}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// Basic inline styling
const styles = {
  container: {
    maxWidth: "500px",
    margin: "20px auto",
    fontFamily: "sans-serif",
  },
  form: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  inputGroup: { display: "flex", gap: "8px", marginTop: "10px" },
  input: {
    flex: 2,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  select: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  btnSubmit: {
    padding: "8px 16px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnCancel: {
    padding: "8px 12px",
    background: "#6c757d",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  list: { padding: "15px", border: "1px solid #ccc", borderRadius: "8px" },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 0",
    borderBottom: "1px solid #eee",
  },
  badge: {
    fontSize: "0.8em",
    background: "#e0e0e0",
    padding: "2px 6px",
    borderRadius: "4px",
    marginLeft: "8px",
  },
  btnEdit: {
    marginRight: "6px",
    background: "#ffc107",
    border: "none",
    padding: "4px 8px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnDelete: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "4px 8px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
```

### Key Operations Breakdown

1. **Create (`handleSubmit`)**: Appends a new item object with a unique timestamp-based ID to the `items` array.
2. **Read (`map`)**: Renders the current `items` array using standard JSX mapping.
3. **Update (`handleEdit` & `handleSubmit`)**: Populates `formData` with the selected item's values and sets `editingId`. Upon submission, updates the matching item in state.
4. **Delete (`handleDelete`)**: Filters out the target item by `id` from the array.

Connecting a React CRUD application to an external REST API replaces local state modification with asynchronous API calls using `fetch` or `axios`.

Here is a complete, refactored implementation that connects the CRUD operations to a real fake backend API ([JSONPlaceholder](https://www.google.com/url?sa=E&source=gmail&q=https://jsonplaceholder.typicode.com/todos)).

---

### Implementation Options

You can use standard JavaScript `fetch` or install **Axios** (`npm install axios`). Below is the complete component structured with clean, modern `async/await` handling, loading indicators, and error handling.

```js
import React, { useState, useEffect } from "react";
import axios from "axios";

// Demo REST API endpoint
const API_URL = "https://jsonplaceholder.typicode.com/todos";

export default function ApiCrudApp() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ title: "" });
  const [editingId, setEditingId] = useState(null);

  // UI States for Async Operations
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ---------------------------------------------------------
  // 1. READ: GET Request on Component Mount
  // ---------------------------------------------------------
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    setError(null);
    try {
      // --- Option A: Axios ---
      const response = await axios.get(`${API_URL}?_limit=5`);
      setItems(response.data);

      /* --- Option B: Fetch API equivalent ---
      const res = await fetch(`${API_URL}?_limit=5`);
      if (!res.ok) throw new Error('Failed to fetch items');
      const data = await res.json();
      setItems(data);
      */
    } catch (err) {
      setError(err.message || "Something went wrong while fetching");
    } finally {
      setLoading(false);
    }
  };

  // Handle Input Changes
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ---------------------------------------------------------
  // 2. CREATE (POST) & UPDATE (PUT/PATCH)
  // ---------------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    setLoading(true);
    setError(null);

    try {
      if (editingId !== null) {
        // --- UPDATE (PUT Request) ---
        // Option A: Axios
        const response = await axios.put(`${API_URL}/${editingId}`, {
          title: formData.title,
          completed: false,
        });

        /* Option B: Fetch API
        const res = await fetch(`${API_URL}/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: formData.title, completed: false }),
        });
        const updatedItem = await res.json();
        */

        setItems(
          items.map((item) => (item.id === editingId ? response.data : item)),
        );
        setEditingId(null);
      } else {
        // --- CREATE (POST Request) ---
        // Option A: Axios
        const response = await axios.post(API_URL, {
          title: formData.title,
          completed: false,
        });

        /* Option B: Fetch API
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: formData.title, completed: false }),
        });
        const newItem = await res.json();
        */

        // Add response item to UI list
        setItems([response.data, ...items]);
      }

      setFormData({ title: "" });
    } catch (err) {
      setError(err.message || "Failed to save item");
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------------------
  // 3. DELETE (DELETE Request)
  // ---------------------------------------------------------
  const handleDelete = async (id) => {
    setLoading(true);
    setError(null);

    try {
      // --- Option A: Axios ---
      await axios.delete(`${API_URL}/${id}`);

      /* --- Option B: Fetch API ---
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete item');
      */

      // Remove from UI after successful API call
      setItems(items.filter((item) => item.id !== id));

      if (editingId === id) {
        setEditingId(null);
        setFormData({ title: "" });
      }
    } catch (err) {
      setError(err.message || "Failed to delete item");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({ title: item.title });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ title: "" });
  };

  return (
    <div style={styles.container}>
      <h2>REST API CRUD Application</h2>

      {/* Error & Loading Display */}
      {error && <div style={styles.error}>{error}</div>}
      {loading && <p style={styles.loading}>Connecting to server...</p>}

      {/* FORM */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <h3>{editingId ? "Edit Item" : "Add New Item"}</h3>
        <div style={styles.inputGroup}>
          <input
            type="text"
            name="title"
            placeholder="Item title..."
            value={formData.title}
            onChange={handleInputChange}
            style={styles.input}
            disabled={loading}
            required
          />
          <button type="submit" style={styles.btnSubmit} disabled={loading}>
            {editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancel}
              style={styles.btnCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* LIST */}
      <div style={styles.list}>
        <h3>Items from API ({items.length})</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {items.map((item) => (
            <li key={item.id} style={styles.listItem}>
              <span>{item.title}</span>
              <div>
                <button
                  onClick={() => handleEdit(item)}
                  style={styles.btnEdit}
                  disabled={loading}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  style={styles.btnDelete}
                  disabled={loading}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "20px auto",
    fontFamily: "sans-serif",
  },
  form: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  inputGroup: { display: "flex", gap: "8px", marginTop: "10px" },
  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  btnSubmit: {
    padding: "8px 16px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnCancel: {
    padding: "8px 12px",
    background: "#6c757d",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  list: { padding: "15px", border: "1px solid #ccc", borderRadius: "8px" },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 0",
    borderBottom: "1px solid #eee",
  },
  btnEdit: {
    marginRight: "6px",
    background: "#ffc107",
    border: "none",
    padding: "4px 8px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnDelete: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "4px 8px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  error: {
    padding: "10px",
    background: "#f8d7da",
    color: "#721c24",
    borderRadius: "4px",
    marginBottom: "15px",
  },
  loading: { color: "#007bff", fontWeight: "bold" },
};
```

---

### Core Axios vs. Fetch Differences

| Feature                   | `Axios`                                       | Native `fetch()`                                                   |
| ------------------------- | --------------------------------------------- | ------------------------------------------------------------------ |
| **JSON Data Parsing**     | Transforms automatically (`response.data`)    | Requires manual `await res.json()` call                            |
| **HTTP Errors (4xx/5xx)** | Automatically throws error into `catch` block | Does **not** reject error status; requires checking `if (!res.ok)` |
| **Headers Serialization** | Automatically serializes objects to JSON      | Requires explicit `'Content-Type': 'application/json'` header      |
| **Installation**          | NPM dependency (`npm i axios`)                | Built into browsers out-of-the-box                                 |

How do I add search filtering and pagination to this React API integration?

Adding search filtering and pagination involves passing query parameters (such as `q`, `_page`, and `_limit`) to the API endpoint and syncing them with React state.

Here is an upgraded, ready-to-use version of the REST API CRUD component featuring **debounced search filtering**, **page controls**, and **dynamic item limit configuration**.

---

### Complete Component with Search & Pagination

```js
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/todos";

export default function SearchPaginatedCrudApp() {
  const [items, setItems] = useState([]);

  // Search & Pagination States
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalCount, setTotalCount] = useState(0);

  // Form & UI States
  const [formData, setFormData] = useState({ title: "" });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 1. Debounce Search Input (delays API request by 400ms while typing)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setCurrentPage(1); // Reset to page 1 whenever search query changes
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // 2. Fetch Items from API whenever Page, Limit, or Search query changes
  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // JSONPlaceholder query params:
      // q: search query string
      // _page: current page number
      // _limit: items per page
      const response = await axios.get(API_URL, {
        params: {
          q: debouncedQuery || undefined,
          _page: currentPage,
          _limit: limit,
        },
      });

      setItems(response.data);

      // JSONPlaceholder sends total matching records in the 'x-total-count' header
      const totalHeader = response.headers["x-total-count"];
      if (totalHeader) {
        setTotalCount(parseInt(totalHeader, 10));
      } else {
        // Fallback estimate if API doesn't provide header
        setTotalCount(200);
      }
    } catch (err) {
      setError(err.message || "Error loading records");
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, currentPage, limit]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // CRUD Actions
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    setLoading(true);
    try {
      if (editingId) {
        const res = await axios.put(`${API_URL}/${editingId}`, {
          title: formData.title,
          completed: false,
        });
        setItems(items.map((i) => (i.id === editingId ? res.data : i)));
        setEditingId(null);
      } else {
        const res = await axios.post(API_URL, {
          title: formData.title,
          completed: false,
        });
        setItems([res.data, ...items.slice(0, limit - 1)]);
      }
      setFormData({ title: "" });
    } catch (err) {
      setError("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await axios.delete(`${API_URL}/${id}`);
      setItems(items.filter((item) => item.id !== id));
    } catch (err) {
      setError("Failed to delete item");
    } finally {
      setLoading(false);
    }
  };

  // Calculated Pagination Info
  const totalPages = Math.ceil(totalCount / limit) || 1;

  return (
    <div style={styles.container}>
      <h2>API CRUD with Search & Pagination</h2>

      {/* --- SEARCH & FILTER CONTROLS --- */}
      <div style={styles.filterBar}>
        <input
          type="text"
          placeholder="Search items..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={styles.searchInput}
        />
        <select
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setCurrentPage(1);
          }}
          style={styles.select}
        >
          <option value={5}>5 per page</option>
          <option value={10}>10 per page</option>
          <option value={20}>20 per page</option>
        </select>
      </div>

      {/* --- CREATE / EDIT FORM --- */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder="Title..."
            value={formData.title}
            onChange={(e) => setFormData({ title: e.target.value })}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.btnSubmit} disabled={loading}>
            {editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormData({ title: "" });
              }}
              style={styles.btnCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {error && <p style={styles.error}>{error}</p>}

      {/* --- LIST ITEM DISPLAY --- */}
      <div style={styles.list}>
        {loading ? (
          <p style={styles.loading}>Loading page {currentPage}...</p>
        ) : items.length === 0 ? (
          <p>No results found for "{debouncedQuery}"</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items.map((item) => (
              <li key={item.id} style={styles.listItem}>
                <span>{item.title}</span>
                <div>
                  <button
                    onClick={() => {
                      setEditingId(item.id);
                      setFormData({ title: item.title });
                    }}
                    style={styles.btnEdit}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={styles.btnDelete}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* --- PAGINATION FOOTER --- */}
      <div style={styles.pagination}>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1 || loading}
          style={styles.pageBtn}
        >
          &laquo; Prev
        </button>

        <span>
          Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        </span>

        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages || loading}
          style={styles.pageBtn}
        >
          Next &raquo;
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "550px",
    margin: "20px auto",
    fontFamily: "sans-serif",
  },
  filterBar: { display: "flex", gap: "10px", marginBottom: "15px" },
  searchInput: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  select: { padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  form: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginBottom: "15px",
  },
  inputGroup: { display: "flex", gap: "8px" },
  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  btnSubmit: {
    padding: "8px 16px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnCancel: {
    padding: "8px 12px",
    background: "#6c757d",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  list: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    minHeight: "200px",
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 0",
    borderBottom: "1px solid #eee",
  },
  btnEdit: {
    marginRight: "6px",
    background: "#ffc107",
    border: "none",
    padding: "4px 8px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnDelete: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "4px 8px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  pagination: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "15px",
  },
  pageBtn: {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },
  loading: { color: "#007bff", textAlign: "center" },
  error: { color: "#dc3545", margin: "10px 0" },
};
```

---

### Key Architectural Concepts

1. **Debouncing Input (`setTimeout`)**: Prevents making an HTTP API request on every keystroke. Instead, it waits until the user pauses typing for `400ms`.
2. **Synchronized State Effects**: `useEffect` runs `fetchItems()` automatically whenever `currentPage`, `limit`, or `debouncedQuery` changes.
3. **Total Record Count**: REST APIs typically supply total record counts in response headers (e.g., `x-total-count` or `Content-Range`), enabling dynamic calculation of total pages (`Math.ceil(total / limit)`).

Syncing search and pagination state with URL search parameters (e.g., `?q=react&page=2&limit=5`) keeps your app's UI shareable, bookmarkable, and responsive to the browser's back/forward navigation.

In **React Router v6 / v7**, you manage this using the `useSearchParams` hook.

---

### Key React Router Setup (`useSearchParams`)

Instead of creating separate `useState` hooks for `searchQuery` and `currentPage`, the URL itself becomes your primary source of truth.

```js
import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/todos";

export default function UrlSyncedCrudApp() {
  // 1. React Router Hook for URL query string management
  const [searchParams, setSearchParams] = useSearchParams();

  // 2. Read values directly from URL (with fallbacks)
  const queryParam = searchParams.get("q") || "";
  const pageParam = parseInt(searchParams.get("page") || "1", 10);
  const limitParam = parseInt(searchParams.get("limit") || "5", 10);

  // Local state for the text input (to support smooth typing & debouncing)
  const [searchInput, setSearchInput] = useState(queryParam);

  // Data & API state
  const [items, setItems] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // Sync local input state if user navigates Back/Forward in the browser
  useEffect(() => {
    setSearchInput(queryParam);
  }, [queryParam]);

  // ---------------------------------------------------------
  // Debounce input changes -> Update URL Search Params
  // ---------------------------------------------------------
  useEffect(() => {
    const timer = setTimeout(() => {
      // Only update URL if the search text actually changed
      if (searchInput !== queryParam) {
        setSearchParams((prevParams) => {
          const newParams = new URLSearchParams(prevParams);
          if (searchInput.trim()) {
            newParams.set("q", searchInput.trim());
          } else {
            newParams.delete("q"); // Clean URL when search is empty
          }
          newParams.set("page", "1"); // Reset to page 1 on new search
          return newParams;
        });
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput, queryParam, setSearchParams]);

  // ---------------------------------------------------------
  // Fetch API data driven strictly by URL query parameters
  // ---------------------------------------------------------
  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL, {
        params: {
          q: queryParam || undefined,
          _page: pageParam,
          _limit: limitParam,
        },
      });

      setItems(response.data);

      const totalHeader = response.headers["x-total-count"];
      setTotalCount(totalHeader ? parseInt(totalHeader, 10) : 200);
    } catch (err) {
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  }, [queryParam, pageParam, limitParam]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // ---------------------------------------------------------
  // URL Update Helpers for Pagination & Page Limit
  // ---------------------------------------------------------
  const handlePageChange = (newPage) => {
    setSearchParams((prevParams) => {
      const newParams = new URLSearchParams(prevParams);
      newParams.set("page", newPage.toString());
      return newParams;
    });
  };

  const handleLimitChange = (newLimit) => {
    setSearchParams((prevParams) => {
      const newParams = new URLSearchParams(prevParams);
      newParams.set("limit", newLimit.toString());
      newParams.set("page", "1"); // Reset to page 1 on limit change
      return newParams;
    });
  };

  const totalPages = Math.ceil(totalCount / limitParam) || 1;

  return (
    <div style={styles.container}>
      <h2>URL Synced CRUD App</h2>
      <p style={styles.subtext}>
        Try refreshing or sharing the URL after searching or changing pages!
      </p>

      {/* SEARCH & LIMIT CONTROLS */}
      <div style={styles.filterBar}>
        <input
          type="text"
          placeholder="Search items..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={styles.searchInput}
        />
        <select
          value={limitParam}
          onChange={(e) => handleLimitChange(e.target.value)}
          style={styles.select}
        >
          <option value={5}>5 per page</option>
          <option value={10}>10 per page</option>
          <option value={20}>20 per page</option>
        </select>
      </div>

      {/* DATA DISPLAY */}
      <div style={styles.list}>
        {loading ? (
          <p>Loading data for page {pageParam}...</p>
        ) : items.length === 0 ? (
          <p>No results found for "{queryParam}"</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items.map((item) => (
              <li key={item.id} style={styles.listItem}>
                <span>{item.title}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* PAGINATION FOOTER */}
      <div style={styles.pagination}>
        <button
          onClick={() => handlePageChange(pageParam - 1)}
          disabled={pageParam <= 1 || loading}
          style={styles.pageBtn}
        >
          &laquo; Prev
        </button>

        <span>
          Page <strong>{pageParam}</strong> of <strong>{totalPages}</strong>
        </span>

        <button
          onClick={() => handlePageChange(pageParam + 1)}
          disabled={pageParam >= totalPages || loading}
          style={styles.pageBtn}
        >
          Next &raquo;
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "550px",
    margin: "20px auto",
    fontFamily: "sans-serif",
  },
  subtext: {
    color: "#666",
    fontSize: "0.9em",
    marginTop: "-10px",
    marginBottom: "15px",
  },
  filterBar: { display: "flex", gap: "10px", marginBottom: "15px" },
  searchInput: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  select: { padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  list: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    minHeight: "180px",
  },
  listItem: { padding: "8px 0", borderBottom: "1px solid #eee" },
  pagination: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "15px",
  },
  pageBtn: {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },
};
```

---

### How This Works Behind the Scenes

1. **`useSearchParams()` replacing `useState**`: Reads parameters directly from the browser window URL (`window.location.search`).
2. **State-to-URL Updates**: Modifying query params is done via `setSearchParams(newParams)`, which pushes/replaces history entries without re-triggering full page reloads.
3. **Clean URL Handling**: Using `newParams.delete('q')` removes key-value pairs when the search query is empty so the URL stays clean (i.e., `?page=1` instead of `?q=&page=1`).
4. **Browser History Native Support**: Because parameters drive `useEffect`, using the browser **Back** and **Forward** buttons triggers automated re-fetching with previous parameters out-of-the-box.

Here is a sharp, senior-level code review of your **`1.md`** React CRUD progression (`SimpleCrudApp` → `ApiCrudApp` → `SearchPaginatedCrudApp` → `UrlSyncedCrudApp`), highlighting the **real production bugs and race conditions** hiding in these snippets, followed by **high-signal interview questions** straight from your code.

---

### **1. Subtle Bugs & Production Gotchas in `1.md`**

- **Missing `AbortController` in `fetchItems` (Race Condition):**
  In both `SearchPaginatedCrudApp` and `UrlSyncedCrudApp`, typing quickly or clicking **Next** twice rapidly can cause an older, slower request (`?q=re` or `page=1`) to resolve _after_ a newer one (`?q=react` or `page=2`) and overwrite the list with stale data. Create an `AbortController` inside `useEffect`, pass `signal: controller.signal` into `axios.get`, and call `controller.abort()` in the cleanup.
- **No `NaN` / Bounds Guard on URL Query Params (`UrlSyncedCrudApp`):**
  `parseInt(searchParams.get('page') || '1', 10)` returns `NaN` if a user manually edits the URL to `?page=abc` or `-5` if they type `?page=-5`. Guard it defensively:

```javascript
const rawPage = Number(searchParams.get("page"));
const pageParam = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
```

- **Unnecessary Browser History Pollution on Search (`useSearchParams`):**
  Calling `setSearchParams(...)` with default options pushes a new entry onto the browser history stack. For pagination (`page=2`), `push` is usually good; for debounced typing (`q=re`, `q=rea`, `q=react`), consider passing `{ replace: true }` so hitting the **Back** button doesn't force the user to step back through every partial search string.
- **Stale Closure Risk with `setItems([...items, newItem])`:**
  In `SimpleCrudApp` and `ApiCrudApp`, using `setItems(items.map(...))` or `setItems([res.data, ...items])` works for single sequential clicks, **but** can drop updates if multiple state updates batch rapidly. Prefer the functional updater form: `setItems((prev) => [res.data, ...prev])`.
- **Duplicate `id` Risk with `Date.now()` in `SimpleCrudApp`:**
  If two items are created within the same millisecond (e.g., in an automated test or paste handler), `Date.now()` produces duplicate React `key`s. Prefer `crypto.randomUUID()` for client-generated IDs.
- **Global `loading` Lock on CRUD Mutations (`ApiCrudApp`):**
  Sharing a single `loading` boolean for initial fetch, creating, editing, and deleting disables the entire UI—including the form input and unrelated delete buttons—whenever any single row is edited. In production, track granular states (e.g., `isFetching`, `isSubmitting`, and `deletingId`).
- **JSONPlaceholder `PUT` / `DELETE` & `x-total-count` Caveats:**
- JSONPlaceholder returns `200` on `PUT` for IDs `1–200`, **but** newly created items (which it fakes as `id: 201`) aren't persisted on the server—editing or deleting a newly created item on JSONPlaceholder can return `500` or fail silently.
- When sending `params: { _page, _limit }`, remember that `axios.get` doesn't send `x-total-count` unless the server explicitly exposes it via CORS (`Access-Control-Expose-Headers: x-total-count`).

---

### **2. High-Signal Interview Questions Drawn from `1.md`**

- **Q1. In `UrlSyncedCrudApp`, why did you still keep a local `searchInput` state alongside `useSearchParams` instead of binding `<input value={queryParam} />` directly?**
- _Answer:_ Binding the input directly to the URL would push a history update and trigger a fetch (or fight the `400ms` debounce) on every single keystroke. Keeping a controlled `searchInput` state gives instant typing feedback while the debounce syncs the settled value to the URL.

- **Q2. Look at the `useEffect` in `UrlSyncedCrudApp` that syncs `searchInput` with `queryParam` on Back/Forward navigation. What happens if the user types fast, navigates Back before `400ms`, and the old timer fires?**
- _Answer:_ The cleanup function `return () => clearTimeout(timer)` cancels the pending timer as soon as `queryParam` changes on Back navigation, preventing the stale search string from overwriting the URL the user just navigated back to.

- **Q3. In `ApiCrudApp`, why is `editingId !== null` safer than `if (editingId)`?**
- _Answer:_ If an item ever has a numeric ID of `0`, `if (editingId)` evaluates to `false` (treating `0` as falsy) and accidentally creates a duplicate item instead of updating record `0`.

- **Q4. When should you use `PUT` vs. `PATCH` in your `handleSubmit` update logic?**
- _Answer:_ **`PUT`** replaces the entire resource representation (if you omit a field like `completed` or `category`, the server may reset or clear it). **`PATCH`** sends only the changed fields, making it safer and smaller for partial updates like renaming a todo title.

---

Here is the refactored **`UrlSyncedCrudApp`** with all four production upgrades applied:

1. **`AbortController` cancellation** inside `useEffect` (passing `signal` into `axios.get` and ignoring `CanceledError`/`AbortError` so superseded search/page requests can never overwrite newer results).
2. **Safe `NaN` / bounds guards** on `page` and `limit` URL params (`ALLOWED_LIMITS` allowlist and positive integer checks).
3. **`{ replace: true }` for debounced search typing** so the Back button doesn't force users to step through partial queries, while keeping default `push` behavior for deliberate pagination clicks.
4. **Functional `setState` updaters** everywhere state depends on a previous value.

```js
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/todos";
const ALLOWED_LIMITS = [5, 10, 20];
const DEFAULT_LIMIT = 5;

function parsePositiveInt(value, fallback) {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : fallback;
}

function parseLimit(value) {
  const num = Number(value);
  return ALLOWED_LIMITS.includes(num) ? num : DEFAULT_LIMIT;
}

export default function UrlSyncedCrudApp() {
  const [searchParams, setSearchParams] = useSearchParams();

  // 1. Read & validate URL params defensively (guards against ?page=abc or ?limit=9999)
  const queryParam = searchParams.get("q") || "";
  const pageParam = parsePositiveInt(searchParams.get("page"), 1);
  const limitParam = parseLimit(searchParams.get("limit"));

  const [searchInput, setSearchInput] = useState(queryParam);
  const [items, setItems] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sync local input when user navigates Back/Forward in browser history
  useEffect(() => {
    setSearchInput(queryParam);
  }, [queryParam]);

  // 2. Debounce search input -> update URL with { replace: true }
  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmed = searchInput.trim();
      if (trimmed !== queryParam) {
        setSearchParams(
          (prevParams) => {
            const nextParams = new URLSearchParams(prevParams);
            if (trimmed) {
              nextParams.set("q", trimmed);
            } else {
              nextParams.delete("q");
            }
            nextParams.set("page", "1");
            return nextParams;
          },
          { replace: true }, // Prevents history pollution from partial search terms
        );
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput, queryParam, setSearchParams]);

  // 3. Fetch items driven by validated URL params with AbortController cleanup
  useEffect(() => {
    const controller = new AbortController();

    const fetchItems = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(API_URL, {
          signal: controller.signal,
          params: {
            q: queryParam || undefined,
            _page: pageParam,
            _limit: limitParam,
          },
        });

        setItems(response.data);

        const totalHeader = response.headers["x-total-count"];
        const parsedTotal = parseInt(totalHeader, 10);
        setTotalCount(
          Number.isFinite(parsedTotal) && parsedTotal >= 0 ? parsedTotal : 200,
        );
      } catch (err) {
        // Ignore intentional cancellations from unmount or rapid param changes
        if (
          axios.isCancel(err) ||
          err.name === "CanceledError" ||
          err.name === "AbortError"
        ) {
          return;
        }
        setError(err.message || "Failed to load items");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchItems();

    return () => {
      controller.abort();
    };
  }, [queryParam, pageParam, limitParam]);

  const totalPages = Math.max(1, Math.ceil(totalCount / limitParam));

  // 4. URL update helpers (uses default push so Back/Forward navigates pages)
  const handlePageChange = (newPage) => {
    const clampedPage = Math.min(Math.max(1, newPage), totalPages);
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      nextParams.set("page", String(clampedPage));
      return nextParams;
    });
  };

  const handleLimitChange = (newLimit) => {
    const validLimit = parseLimit(newLimit);
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      nextParams.set("limit", String(validLimit));
      nextParams.set("page", "1");
      return nextParams;
    });
  };

  return (
    <div style={styles.container}>
      <h2>URL Synced CRUD App</h2>
      <p style={styles.subtext}>
        Try editing the URL (e.g., <code>?page=abc</code> or{" "}
        <code>?q=react&amp;page=2</code>) or using browser Back/Forward.
      </p>

      {/* SEARCH & LIMIT CONTROLS */}
      <div style={styles.filterBar}>
        <input
          type="text"
          placeholder="Search items..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={styles.searchInput}
        />
        <select
          value={limitParam}
          onChange={(e) => handleLimitChange(e.target.value)}
          style={styles.select}
        >
          {ALLOWED_LIMITS.map((option) => (
            <option key={option} value={option}>
              {option} per page
            </option>
          ))}
        </select>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {/* DATA DISPLAY */}
      <div style={styles.list}>
        {loading ? (
          <p>Loading data for page {pageParam}...</p>
        ) : items.length === 0 ? (
          <p>No results found{queryParam ? ` for "${queryParam}"` : ""}.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items.map((item) => (
              <li key={item.id} style={styles.listItem}>
                <span>{item.title}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* PAGINATION FOOTER */}
      <div style={styles.pagination}>
        <button
          onClick={() => handlePageChange(pageParam - 1)}
          disabled={pageParam <= 1 || loading}
          style={styles.pageBtn}
        >
          &laquo; Prev
        </button>

        <span>
          Page <strong>{pageParam}</strong> of <strong>{totalPages}</strong>
        </span>

        <button
          onClick={() => handlePageChange(pageParam + 1)}
          disabled={pageParam >= totalPages || loading}
          style={styles.pageBtn}
        >
          Next &raquo;
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "550px",
    margin: "20px auto",
    fontFamily: "sans-serif",
  },
  subtext: {
    color: "#666",
    fontSize: "0.9em",
    marginTop: "-10px",
    marginBottom: "15px",
  },
  filterBar: { display: "flex", gap: "10px", marginBottom: "15px" },
  searchInput: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  select: { padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  list: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    minHeight: "180px",
  },
  listItem: { padding: "8px 0", borderBottom: "1px solid #eee" },
  pagination: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "15px",
  },
  pageBtn: {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },
  error: { color: "#dc3545", margin: "10px 0" },
};
```

### Summary of Improvements

- **Safe URL parsing (`parsePositiveInt` / `parseLimit`):** Invalid strings (`?page=abc`), negatives (`?page=-3`), or arbitrary limits (`?limit=50000`) fall back safely to `1` and `5`.
- **Race-safe `AbortController`:** Rapid typing or page clicks cancel the previous Axios request immediately via `signal`, and `finally` skips clearing `loading` if that request was already aborted.
- **Clean browser history:** Debounced search updates pass `{ replace: true }`, while `handlePageChange` and `handleLimitChange` push onto history so Back/Forward works naturally across pages.
- **Functional updaters & `clampedPage`:** `setSearchParams((prevParams) => ...)` always builds from the latest params snapshot, and `handlePageChange` clamps values into `[1, totalPages]`.

Here is the upgraded **`UrlSyncedCrudApp`** with **Create, Edit, and Delete** actions, **granular loading states** (`isFetching`, `isSubmitting`, `deletingIds`), and **optimistic UI updates with automatic rollback** on API failure.

### Key Architectural Upgrades

- **Granular loading states:** Fetching the list no longer disables the form, and deleting a single row only disables that specific row's buttons (`deletingIds` tracked as a `Set`).
- **Optimistic updates with rollback:**
- **Create:** Inserts a temporary item immediately (with a `crypto.randomUUID()` client key and `isOptimistic: true` flag), replaces it with the server response on success, or removes it and surfaces an error on failure.
- **Edit (`PATCH`):** Updates the row immediately while snapshotting the previous item; restores the exact previous item if the request fails.
- **Delete:** Removes the row immediately while snapshotting its index/value; re-inserts it at its original position if the request fails.

- **Preserved URL guarantees:** Keeps `AbortController` cancellation, safe `NaN`/bounds guards on `page`/`limit`, `{ replace: true }` for debounced search typing, and functional `setState` updaters.

```js
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/todos";
const ALLOWED_LIMITS = [5, 10, 20];
const DEFAULT_LIMIT = 5;

function parsePositiveInt(value, fallback) {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : fallback;
}

function parseLimit(value) {
  const num = Number(value);
  return ALLOWED_LIMITS.includes(num) ? num : DEFAULT_LIMIT;
}

export default function UrlSyncedCrudApp() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Validated URL params
  const queryParam = searchParams.get("q") || "";
  const pageParam = parsePositiveInt(searchParams.get("page"), 1);
  const limitParam = parseLimit(searchParams.get("limit"));

  // Search & list states
  const [searchInput, setSearchInput] = useState(queryParam);
  const [items, setItems] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  // Form states
  const [formData, setFormData] = useState({ title: "" });
  const [editingId, setEditingId] = useState(null);

  // Granular loading & error states
  const [isFetching, setIsFetching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingIds, setDeletingIds] = useState(() => new Set());
  const [error, setError] = useState(null);

  // Sync local input on Back/Forward navigation
  useEffect(() => {
    setSearchInput(queryParam);
  }, [queryParam]);

  // Debounce search input -> update URL with { replace: true }
  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmed = searchInput.trim();
      if (trimmed !== queryParam) {
        setSearchParams(
          (prevParams) => {
            const nextParams = new URLSearchParams(prevParams);
            if (trimmed) {
              nextParams.set("q", trimmed);
            } else {
              nextParams.delete("q");
            }
            nextParams.set("page", "1");
            return nextParams;
          },
          { replace: true },
        );
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput, queryParam, setSearchParams]);

  // Fetch items driven by validated URL params with AbortController cleanup
  useEffect(() => {
    const controller = new AbortController();

    const fetchItems = async () => {
      setIsFetching(true);
      setError(null);

      try {
        const response = await axios.get(API_URL, {
          signal: controller.signal,
          params: {
            q: queryParam || undefined,
            _page: pageParam,
            _limit: limitParam,
          },
        });

        setItems(response.data);

        const totalHeader = response.headers["x-total-count"];
        const parsedTotal = parseInt(totalHeader, 10);
        setTotalCount(
          Number.isFinite(parsedTotal) && parsedTotal >= 0 ? parsedTotal : 200,
        );
      } catch (err) {
        if (
          axios.isCancel(err) ||
          err.name === "CanceledError" ||
          err.name === "AbortError"
        ) {
          return;
        }
        setError(err.message || "Failed to load items");
      } finally {
        if (!controller.signal.aborted) {
          setIsFetching(false);
        }
      }
    };

    fetchItems();

    return () => {
      controller.abort();
    };
  }, [queryParam, pageParam, limitParam]);

  const totalPages = Math.max(1, Math.ceil(totalCount / limitParam));

  // URL navigation helpers (default push so Back/Forward traverses pages)
  const handlePageChange = (newPage) => {
    const clampedPage = Math.min(Math.max(1, newPage), totalPages);
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      nextParams.set("page", String(clampedPage));
      return nextParams;
    });
  };

  const handleLimitChange = (newLimit) => {
    const validLimit = parseLimit(newLimit);
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      nextParams.set("limit", String(validLimit));
      nextParams.set("page", "1");
      return nextParams;
    });
  };

  // CREATE & EDIT (Optimistic UI + Rollback)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedTitle = formData.title.trim();
    if (!trimmedTitle) return;

    setError(null);
    setIsSubmitting(true);

    if (editingId !== null) {
      // --- OPTIMISTIC UPDATE ---
      const targetId = editingId;
      const previousItem = items.find((item) => item.id === targetId);

      // Immediately reflect update in UI
      setItems((prev) =>
        prev.map((item) =>
          item.id === targetId ? { ...item, title: trimmedTitle } : item,
        ),
      );
      setEditingId(null);
      setFormData({ title: "" });

      try {
        const res = await axios.patch(`${API_URL}/${targetId}`, {
          title: trimmedTitle,
        });
        setItems((prev) =>
          prev.map((item) =>
            item.id === targetId ? { ...item, ...res.data } : item,
          ),
        );
      } catch (err) {
        // Rollback to exact snapshot on failure
        if (previousItem) {
          setItems((prev) =>
            prev.map((item) => (item.id === targetId ? previousItem : item)),
          );
        }
        setEditingId(targetId);
        setFormData({ title: trimmedTitle });
        setError(err.message || "Failed to update item. Reverted changes.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      // --- OPTIMISTIC CREATE ---
      const tempId = `temp-${crypto.randomUUID()}`;
      const optimisticItem = {
        id: tempId,
        title: trimmedTitle,
        completed: false,
        isOptimistic: true,
      };

      // Prepend optimistically and clear form immediately
      setItems((prev) => [optimisticItem, ...prev]);
      setTotalCount((prev) => prev + 1);
      setFormData({ title: "" });

      try {
        const res = await axios.post(API_URL, {
          title: trimmedTitle,
          completed: false,
        });

        // Swap temp item with server-returned item
        setItems((prev) =>
          prev.map((item) =>
            item.id === tempId ? { ...res.data, isOptimistic: false } : item,
          ),
        );
      } catch (err) {
        // Rollback temp item and restore input so the user doesn't lose text
        setItems((prev) => prev.filter((item) => item.id !== tempId));
        setTotalCount((prev) => Math.max(0, prev - 1));
        setFormData({ title: trimmedTitle });
        setError(err.message || "Failed to create item. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // DELETE (Optimistic UI + Rollback preserving original index)
  const handleDelete = async (id) => {
    setError(null);

    const targetIndex = items.findIndex((item) => item.id === id);
    const removedItem = items[targetIndex];
    if (!removedItem) return;

    // Mark row as deleting (granular state)
    setDeletingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });

    // Clear edit mode if the active item is being deleted
    const wasEditing = editingId === id;
    if (wasEditing) {
      setEditingId(null);
      setFormData({ title: "" });
    }

    // Optimistically remove item
    setItems((prev) => prev.filter((item) => item.id !== id));
    setTotalCount((prev) => Math.max(0, prev - 1));

    try {
      await axios.delete(`${API_URL}/${id}`);
    } catch (err) {
      // Rollback: re-insert item at its original position
      setItems((prev) => {
        const restored = [...prev];
        const insertAt = Math.min(targetIndex, restored.length);
        restored.splice(insertAt, 0, removedItem);
        return restored;
      });
      setTotalCount((prev) => prev + 1);
      if (wasEditing) {
        setEditingId(id);
        setFormData({ title: removedItem.title });
      }
      setError(err.message || "Failed to delete item. Restored to list.");
    } finally {
      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({ title: item.title });
    setError(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ title: "" });
  };

  return (
    <div style={styles.container}>
      <h2>URL Synced CRUD App</h2>
      <p style={styles.subtext}>
        Supports optimistic Create/Edit/Delete with rollback, granular loading
        states, and validated URL params.
      </p>

      {/* SEARCH & LIMIT CONTROLS */}
      <div style={styles.filterBar}>
        <input
          type="text"
          placeholder="Search items..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={styles.searchInput}
        />
        <select
          value={limitParam}
          onChange={(e) => handleLimitChange(e.target.value)}
          style={styles.select}
        >
          {ALLOWED_LIMITS.map((option) => (
            <option key={option} value={option}>
              {option} per page
            </option>
          ))}
        </select>
      </div>

      {/* CREATE / EDIT FORM */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder={
              editingId !== null ? "Update title..." : "New item title..."
            }
            value={formData.title}
            onChange={(e) => setFormData({ title: e.target.value })}
            style={styles.input}
            disabled={isSubmitting}
            required
          />
          <button
            type="submit"
            style={styles.btnSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting
              ? editingId !== null
                ? "Saving..."
                : "Adding..."
              : editingId !== null
                ? "Update"
                : "Add"}
          </button>
          {editingId !== null && (
            <button
              type="button"
              onClick={handleCancelEdit}
              style={styles.btnCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {error && (
        <div role="alert" style={styles.error}>
          {error}
        </div>
      )}

      {/* DATA DISPLAY */}
      <div style={styles.list}>
        {isFetching ? (
          <p style={styles.loading}>Loading data for page {pageParam}...</p>
        ) : items.length === 0 ? (
          <p>No results found{queryParam ? ` for "${queryParam}"` : ""}.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {items.map((item) => {
              const isRowDeleting = deletingIds.has(item.id);
              const isRowDisabled = isRowDeleting || item.isOptimistic;

              return (
                <li
                  key={item.id}
                  style={{
                    ...styles.listItem,
                    opacity: item.isOptimistic ? 0.6 : 1,
                  }}
                >
                  <span>
                    {item.title}
                    {item.isOptimistic && (
                      <em style={styles.optimisticTag}> (saving...)</em>
                    )}
                  </span>
                  <div style={styles.rowActions}>
                    <button
                      onClick={() => handleEdit(item)}
                      style={styles.btnEdit}
                      disabled={isRowDisabled || isSubmitting}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      style={styles.btnDelete}
                      disabled={isRowDisabled}
                    >
                      {isRowDeleting ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* PAGINATION FOOTER */}
      <div style={styles.pagination}>
        <button
          onClick={() => handlePageChange(pageParam - 1)}
          disabled={pageParam <= 1 || isFetching}
          style={styles.pageBtn}
        >
          &laquo; Prev
        </button>

        <span>
          Page <strong>{pageParam}</strong> of <strong>{totalPages}</strong>
        </span>

        <button
          onClick={() => handlePageChange(pageParam + 1)}
          disabled={pageParam >= totalPages || isFetching}
          style={styles.pageBtn}
        >
          Next &raquo;
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "580px",
    margin: "20px auto",
    fontFamily: "sans-serif",
  },
  subtext: {
    color: "#666",
    fontSize: "0.9em",
    marginTop: "-10px",
    marginBottom: "15px",
  },
  filterBar: { display: "flex", gap: "10px", marginBottom: "12px" },
  searchInput: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  select: { padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  form: {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginBottom: "12px",
  },
  inputGroup: { display: "flex", gap: "8px" },
  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  btnSubmit: {
    padding: "8px 16px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnCancel: {
    padding: "8px 12px",
    background: "#6c757d",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  list: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    minHeight: "180px",
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    padding: "10px 0",
    borderBottom: "1px solid #eee",
  },
  rowActions: { display: "flex", gap: "6px", flexShrink: 0 },
  optimisticTag: { fontSize: "0.85em", color: "#6c757d" },
  btnEdit: {
    background: "#ffc107",
    border: "none",
    padding: "4px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnDelete: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "4px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  pagination: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "15px",
  },
  pageBtn: {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },
  loading: { color: "#007bff", textAlign: "center" },
  error: {
    padding: "10px",
    background: "#f8d7da",
    color: "#721c24",
    borderRadius: "4px",
    marginBottom: "12px",
  },
};
```

Here is the updated **`handleDelete`** logic (along with the small amount of state, cleanup, and Undo toast UI needed to wire it up) so deleting an item waits **4 seconds** before firing the `DELETE` API call, giving users a clean **Undo** button.

### What's New

- **`pendingDeletesRef` (`Map<id, { timeoutId, item, index }>`):** Tracks scheduled deletions by item ID outside React state so timers are never affected by stale closures and can be canceled individually if the user deletes multiple rows quickly.
- **`pendingToast` state:** Displays the Undo toast for the most recently deleted item (showing the item title and an **Undo** button).
- **Unmount cleanup:** Any pending deletion timers are cleared when the component unmounts—preventing orphaned `setState` warnings.
- **Automatic rollback on API failure:** If the 4-second window expires and the `DELETE` request actually fails, the item is restored at its original index and an error message is shown.

---

### Updated `UrlSyncedCrudApp.jsx`

```js
import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/todos";
const ALLOWED_LIMITS = [5, 10, 20];
const DEFAULT_LIMIT = 5;
const UNDO_DELAY_MS = 4000;

function parsePositiveInt(value, fallback) {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : fallback;
}

function parseLimit(value) {
  const num = Number(value);
  return ALLOWED_LIMITS.includes(num) ? num : DEFAULT_LIMIT;
}

export default function UrlSyncedCrudApp() {
  const [searchParams, setSearchParams] = useSearchParams();

  const queryParam = searchParams.get("q") || "";
  const pageParam = parsePositiveInt(searchParams.get("page"), 1);
  const limitParam = parseLimit(searchParams.get("limit"));

  const [searchInput, setSearchInput] = useState(queryParam);
  const [items, setItems] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  const [formData, setFormData] = useState({ title: "" });
  const [editingId, setEditingId] = useState(null);

  const [isFetching, setIsFetching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingIds, setDeletingIds] = useState(() => new Set());
  const [error, setError] = useState(null);

  // Undo toast state + ref storing pending deletion timers by item ID
  const [undoToast, setUndoToast] = useState(null); // { id, title } | null
  const pendingDeletesRef = useRef(new Map());

  // Clear any pending delete timers if the component unmounts
  useEffect(() => {
    const pendingMap = pendingDeletesRef.current;
    return () => {
      pendingMap.forEach(({ timeoutId }) => clearTimeout(timeoutId));
      pendingMap.clear();
    };
  }, []);

  // Sync local input on Back/Forward navigation
  useEffect(() => {
    setSearchInput(queryParam);
  }, [queryParam]);

  // Debounce search input -> update URL with { replace: true }
  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmed = searchInput.trim();
      if (trimmed !== queryParam) {
        setSearchParams(
          (prevParams) => {
            const nextParams = new URLSearchParams(prevParams);
            if (trimmed) {
              nextParams.set("q", trimmed);
            } else {
              nextParams.delete("q");
            }
            nextParams.set("page", "1");
            return nextParams;
          },
          { replace: true },
        );
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput, queryParam, setSearchParams]);

  // Fetch items driven by validated URL params with AbortController cleanup
  useEffect(() => {
    const controller = new AbortController();

    const fetchItems = async () => {
      setIsFetching(true);
      setError(null);

      try {
        const response = await axios.get(API_URL, {
          signal: controller.signal,
          params: {
            q: queryParam || undefined,
            _page: pageParam,
            _limit: limitParam,
          },
        });

        setItems(response.data);

        const totalHeader = response.headers["x-total-count"];
        const parsedTotal = parseInt(totalHeader, 10);
        setTotalCount(
          Number.isFinite(parsedTotal) && parsedTotal >= 0 ? parsedTotal : 200,
        );
      } catch (err) {
        if (
          axios.isCancel(err) ||
          err.name === "CanceledError" ||
          err.name === "AbortError"
        ) {
          return;
        }
        setError(err.message || "Failed to load items");
      } finally {
        if (!controller.signal.aborted) {
          setIsFetching(false);
        }
      }
    };

    fetchItems();

    return () => {
      controller.abort();
    };
  }, [queryParam, pageParam, limitParam]);

  const totalPages = Math.max(1, Math.ceil(totalCount / limitParam));

  const handlePageChange = (newPage) => {
    const clampedPage = Math.min(Math.max(1, newPage), totalPages);
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      nextParams.set("page", String(clampedPage));
      return nextParams;
    });
  };

  const handleLimitChange = (newLimit) => {
    const validLimit = parseLimit(newLimit);
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      nextParams.set("limit", String(validLimit));
      nextParams.set("page", "1");
      return nextParams;
    });
  };

  // Helper to restore an item at its original position
  const restoreItem = (item, originalIndex) => {
    setItems((prev) => {
      const next = [...prev];
      const insertAt = Math.min(originalIndex, next.length);
      next.splice(insertAt, 0, item);
      return next;
    });
    setTotalCount((prev) => prev + 1);
  };

  // CREATE & EDIT (Optimistic UI + Rollback)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedTitle = formData.title.trim();
    if (!trimmedTitle) return;

    setError(null);
    setIsSubmitting(true);

    if (editingId !== null) {
      const targetId = editingId;
      const previousItem = items.find((item) => item.id === targetId);

      setItems((prev) =>
        prev.map((item) =>
          item.id === targetId ? { ...item, title: trimmedTitle } : item,
        ),
      );
      setEditingId(null);
      setFormData({ title: "" });

      try {
        const res = await axios.patch(`${API_URL}/${targetId}`, {
          title: trimmedTitle,
        });
        setItems((prev) =>
          prev.map((item) =>
            item.id === targetId ? { ...item, ...res.data } : item,
          ),
        );
      } catch (err) {
        if (previousItem) {
          setItems((prev) =>
            prev.map((item) => (item.id === targetId ? previousItem : item)),
          );
        }
        setEditingId(targetId);
        setFormData({ title: trimmedTitle });
        setError(err.message || "Failed to update item. Reverted changes.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      const tempId = `temp-${crypto.randomUUID()}`;
      const optimisticItem = {
        id: tempId,
        title: trimmedTitle,
        completed: false,
        isOptimistic: true,
      };

      setItems((prev) => [optimisticItem, ...prev]);
      setTotalCount((prev) => prev + 1);
      setFormData({ title: "" });

      try {
        const res = await axios.post(API_URL, {
          title: trimmedTitle,
          completed: false,
        });

        setItems((prev) =>
          prev.map((item) =>
            item.id === tempId ? { ...res.data, isOptimistic: false } : item,
          ),
        );
      } catch (err) {
        setItems((prev) => prev.filter((item) => item.id !== tempId));
        setTotalCount((prev) => Math.max(0, prev - 1));
        setFormData({ title: trimmedTitle });
        setError(err.message || "Failed to create item. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // DELETE with 4-second Undo toast before firing the DELETE API call
  const handleDelete = (id) => {
    setError(null);

    const targetIndex = items.findIndex((item) => item.id === id);
    const removedItem = items[targetIndex];
    if (!removedItem) return;

    // Clear edit mode if deleting the currently edited item
    const wasEditing = editingId === id;
    if (wasEditing) {
      setEditingId(null);
      setFormData({ title: "" });
    }

    // Remove optimistically from the list immediately
    setItems((prev) => prev.filter((item) => item.id !== id));
    setTotalCount((prev) => Math.max(0, prev - 1));

    // Show Undo toast
    setUndoToast({ id, title: removedItem.title });

    // Schedule the actual DELETE call after 4 seconds
    const timeoutId = setTimeout(async () => {
      pendingDeletesRef.current.delete(id);
      setUndoToast((current) => (current?.id === id ? null : current));

      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });

      try {
        await axios.delete(`${API_URL}/${id}`);
      } catch (err) {
        restoreItem(removedItem, targetIndex);
        if (wasEditing) {
          setEditingId(id);
          setFormData({ title: removedItem.title });
        }
        setError(err.message || "Failed to delete item. Restored to list.");
      } finally {
        setDeletingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      }
    }, UNDO_DELAY_MS);

    pendingDeletesRef.current.set(id, {
      timeoutId,
      item: removedItem,
      index: targetIndex,
      wasEditing,
    });
  };

  // Cancel the scheduled DELETE and restore the item
  const handleUndoDelete = (id) => {
    const pending = pendingDeletesRef.current.get(id);
    if (!pending) return;

    clearTimeout(pending.timeoutId);
    pendingDeletesRef.current.delete(id);

    restoreItem(pending.item, pending.index);
    if (pending.wasEditing) {
      setEditingId(id);
      setFormData({ title: pending.item.title });
    }
    setUndoToast((current) => (current?.id === id ? null : current));
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({ title: item.title });
    setError(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ title: "" });
  };

  return (
    <div style={styles.container}>
      <h2>URL Synced CRUD App</h2>
      <p style={styles.subtext}>
        Supports optimistic Create/Edit, 4-second Undo Delete, granular loading
        states, and validated URL params.
      </p>

      {/* SEARCH & LIMIT CONTROLS */}
      <div style={styles.filterBar}>
        <input
          type="text"
          placeholder="Search items..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={styles.searchInput}
        />
        <select
          value={limitParam}
          onChange={(e) => handleLimitChange(e.target.value)}
          style={styles.select}
        >
          {ALLOWED_LIMITS.map((option) => (
            <option key={option} value={option}>
              {option} per page
            </option>
          ))}
        </select>
      </div>

      {/* CREATE / EDIT FORM */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder={
              editingId !== null ? "Update title..." : "New item title..."
            }
            value={formData.title}
            onChange={(e) => setFormData({ title: e.target.value })}
            style={styles.input}
            disabled={isSubmitting}
            required
          />
          <button
            type="submit"
            style={styles.btnSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting
              ? editingId !== null
                ? "Saving..."
                : "Adding..."
              : editingId !== null
                ? "Update"
                : "Add"}
          </button>
          {editingId !== null && (
            <button
              type="button"
              onClick={handleCancelEdit}
              style={styles.btnCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {error && (
        <div role="alert" style={styles.error}>
          {error}
        </div>
      )}

      {/* DATA DISPLAY */}
      <div style={styles.list}>
        {isFetching ? (
          <p style={styles.loading}>Loading data for page {pageParam}...</p>
        ) : items.length === 0 ? (
          <p>No results found{queryParam ? ` for "${queryParam}"` : ""}.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {items.map((item) => {
              const isRowDeleting = deletingIds.has(item.id);
              const isRowDisabled = isRowDeleting || item.isOptimistic;

              return (
                <li
                  key={item.id}
                  style={{
                    ...styles.listItem,
                    opacity: item.isOptimistic ? 0.6 : 1,
                  }}
                >
                  <span>
                    {item.title}
                    {item.isOptimistic && (
                      <em style={styles.optimisticTag}> (saving...)</em>
                    )}
                  </span>
                  <div style={styles.rowActions}>
                    <button
                      onClick={() => handleEdit(item)}
                      style={styles.btnEdit}
                      disabled={isRowDisabled || isSubmitting}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      style={styles.btnDelete}
                      disabled={isRowDisabled}
                    >
                      {isRowDeleting ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* PAGINATION FOOTER */}
      <div style={styles.pagination}>
        <button
          onClick={() => handlePageChange(pageParam - 1)}
          disabled={pageParam <= 1 || isFetching}
          style={styles.pageBtn}
        >
          &laquo; Prev
        </button>

        <span>
          Page <strong>{pageParam}</strong> of <strong>{totalPages}</strong>
        </span>

        <button
          onClick={() => handlePageChange(pageParam + 1)}
          disabled={pageParam >= totalPages || isFetching}
          style={styles.pageBtn}
        >
          Next &raquo;
        </button>
      </div>

      {/* UNDO DELETE TOAST */}
      {undoToast && (
        <div role="status" aria-live="polite" style={styles.toast}>
          <span>Deleted &ldquo;{undoToast.title}&rdquo;</span>
          <button
            type="button"
            onClick={() => handleUndoDelete(undoToast.id)}
            style={styles.btnUndo}
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "580px",
    margin: "20px auto",
    fontFamily: "sans-serif",
  },
  subtext: {
    color: "#666",
    fontSize: "0.9em",
    marginTop: "-10px",
    marginBottom: "15px",
  },
  filterBar: { display: "flex", gap: "10px", marginBottom: "12px" },
  searchInput: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  select: { padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  form: {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginBottom: "12px",
  },
  inputGroup: { display: "flex", gap: "8px" },
  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  btnSubmit: {
    padding: "8px 16px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnCancel: {
    padding: "8px 12px",
    background: "#6c757d",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  list: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    minHeight: "180px",
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    padding: "10px 0",
    borderBottom: "1px solid #eee",
  },
  rowActions: { display: "flex", gap: "6px", flexShrink: 0 },
  optimisticTag: { fontSize: "0.85em", color: "#6c757d" },
  btnEdit: {
    background: "#ffc107",
    border: "none",
    padding: "4px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnDelete: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "4px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  pagination: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "15px",
  },
  pageBtn: {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },
  loading: { color: "#007bff", textAlign: "center" },
  error: {
    padding: "10px",
    background: "#f8d7da",
    color: "#721c24",
    borderRadius: "4px",
    marginBottom: "12px",
  },
  toast: {
    position: "fixed",
    bottom: "24px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#212529",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
    zIndex: 1000,
  },
  btnUndo: {
    background: "transparent",
    color: "#4dabf7",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
    padding: "2px 4px",
  },
};
```

Here is how to add a smooth, GPU-accelerated **4-second CSS progress countdown bar** to the Undo toast in `UrlSyncedCrudApp`—with zero React re-renders per frame.

### How It Works

- **Inline `@keyframes` or CSS rule** animating `transform: scaleX(1) → scaleX(0)` with `transform-origin: left` over `UNDO_DELAY_MS` (`4000ms`), running purely on the compositor thread.
- **`key={undoToast.id}`** on the toast container so if the user deletes a second item while a toast is already visible, React remounts the element and cleanly restarts the 4-second countdown bar from 100%.

---

### 1. Updated Toast Markup & Progress Bar (`UrlSyncedCrudApp.jsx`)

Add this `<style>` block (or move the rule into your app's CSS file) and replace the existing `{undoToast && (...)}` block at the bottom of `UrlSyncedCrudApp`:

```js
{
  /* Move this into your .css file in production, or keep scoped here */
}
<style>{`
  @keyframes undo-countdown {
    from {
      transform: scaleX(1);
    }
    to {
      transform: scaleX(0);
    }
  }
`}</style>;

{
  /* UNDO DELETE TOAST WITH 4s PROGRESS COUNTDOWN BAR */
}
{
  undoToast && (
    <div
      key={undoToast.id} // Restarts the animation cleanly if another item is deleted
      role="status"
      aria-live="polite"
      style={styles.toast}
    >
      <div style={styles.toastContent}>
        <span>Deleted &ldquo;{undoToast.title}&rdquo;</span>
        <button
          type="button"
          onClick={() => handleUndoDelete(undoToast.id)}
          style={styles.btnUndo}
        >
          Undo
        </button>
      </div>

      <div style={styles.progressTrack} aria-hidden="true">
        <div
          style={{
            ...styles.progressBar,
            animation: `undo-countdown ${UNDO_DELAY_MS}ms linear forwards`,
          }}
        />
      </div>
    </div>
  );
}
```

---

### 2. Updated `styles` Entries

Replace the previous `toast` style and add `toastContent`, `progressTrack`, and `progressBar`:

```javascript
toast: {
  position: 'fixed',
  bottom: '24px',
  left: '50%',
  transform: 'translateX(-50%)',
  background: '#212529',
  color: '#fff',
  borderRadius: '6px',
  overflow: 'hidden', // Clips the progress bar flush with rounded corners
  minWidth: '280px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
  zIndex: 1000,
},
toastContent: {
  padding: '10px 16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
},
progressTrack: {
  width: '100%',
  height: '3px',
  background: 'rgba(255, 255, 255, 0.15)',
},
progressBar: {
  width: '100%',
  height: '100%',
  background: '#4dabf7',
  transformOrigin: 'left',
  willChange: 'transform',
},

```

### Why `transform: scaleX(...)` Instead of `width: 100% → 0%`?

- Animating `width` triggers **layout recalculation** on every frame.
- Animating `transform: scaleX(...)` runs on the GPU compositor thread, keeping the bar smoothly locked at 60 fps even while React is re-rendering list rows.

To pause **both** the 4-second delete timeout and the CSS progress countdown bar when the user hovers over the Undo toast, you need to keep their timers synchronized:

1. **JavaScript timer:** Store `remainingMs` and `startedAt` inside the `pendingDeletesRef` entry. On `onMouseEnter`, clear the active `setTimeout` and subtract elapsed time (`Date.now() - startedAt`) from `remainingMs`. On `onMouseLeave`, reschedule a fresh `setTimeout` using the saved `remainingMs`.
2. **CSS progress bar:** Toggle `animationPlayState: isToastPaused ? 'paused' : 'running'` on the progress bar element so it freezes at the exact pixel where the cursor entered and resumes smoothly on leave.

---

### Updated `UrlSyncedCrudApp.jsx` (Pause-on-Hover Undo Toast)

Here are the updated pieces to drop into `UrlSyncedCrudApp`:

#### 1. Add `isToastPaused` state and timer helpers

```js
// Inside UrlSyncedCrudApp:
const [undoToast, setUndoToast] = useState(null); // { id, title } | null
const [isToastPaused, setIsToastPaused] = useState(false);
const pendingDeletesRef = useRef(new Map());

// Helper: execute the actual DELETE request once a timer finishes
const executeDelete = async (id) => {
  const pending = pendingDeletesRef.current.get(id);
  if (!pending) return;

  pendingDeletesRef.current.delete(id);
  setUndoToast((current) => (current?.id === id ? null : current));
  setIsToastPaused(false);

  setDeletingIds((prev) => {
    const next = new Set(prev);
    next.add(id);
    return next;
  });

  try {
    await axios.delete(`${API_URL}/${id}`);
  } catch (err) {
    restoreItem(pending.item, pending.index);
    if (pending.wasEditing) {
      setEditingId(id);
      setFormData({ title: pending.item.title });
    }
    setError(err.message || "Failed to delete item. Restored to list.");
  } finally {
    setDeletingIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }
};

// Helper: start or resume a pending delete timer with its remaining duration
const scheduleDeleteTimer = (id, delayMs) => {
  const pending = pendingDeletesRef.current.get(id);
  if (!pending) return;

  pending.startedAt = Date.now();
  pending.remainingMs = delayMs;
  pending.timeoutId = setTimeout(() => executeDelete(id), delayMs);
};
```

#### 2. Update `handleDelete` and `handleUndoDelete`

```js
const handleDelete = (id) => {
  setError(null);

  const targetIndex = items.findIndex((item) => item.id === id);
  const removedItem = items[targetIndex];
  if (!removedItem) return;

  const wasEditing = editingId === id;
  if (wasEditing) {
    setEditingId(null);
    setFormData({ title: "" });
  }

  // Optimistically remove from the list
  setItems((prev) => prev.filter((item) => item.id !== id));
  setTotalCount((prev) => Math.max(0, prev - 1));

  // Save metadata first, then start the 4-second timer
  pendingDeletesRef.current.set(id, {
    timeoutId: null,
    startedAt: 0,
    remainingMs: UNDO_DELAY_MS,
    item: removedItem,
    index: targetIndex,
    wasEditing,
  });

  setIsToastPaused(false);
  setUndoToast({ id, title: removedItem.title });
  scheduleDeleteTimer(id, UNDO_DELAY_MS);
};

const handleUndoDelete = (id) => {
  const pending = pendingDeletesRef.current.get(id);
  if (!pending) return;

  clearTimeout(pending.timeoutId);
  pendingDeletesRef.current.delete(id);

  restoreItem(pending.item, pending.index);
  if (pending.wasEditing) {
    setEditingId(id);
    setFormData({ title: pending.item.title });
  }

  setIsToastPaused(false);
  setUndoToast((current) => (current?.id === id ? null : current));
};
```

#### 3. Add `onMouseEnter` / `onMouseLeave` (plus focus support for keyboard users)

```js
const handleToastPause = (id) => {
  const pending = pendingDeletesRef.current.get(id);
  if (!pending || !pending.timeoutId) return;

  clearTimeout(pending.timeoutId);
  pending.timeoutId = null;

  const elapsed = Date.now() - pending.startedAt;
  pending.remainingMs = Math.max(0, pending.remainingMs - elapsed);
  setIsToastPaused(true);
};

const handleToastResume = (id) => {
  const pending = pendingDeletesRef.current.get(id);
  if (!pending || pending.timeoutId) return;

  setIsToastPaused(false);
  scheduleDeleteTimer(id, pending.remainingMs);
};
```

#### 4. Wire the handlers into the Toast JSX

```js
{
  undoToast && (
    <div
      key={undoToast.id}
      role="status"
      aria-live="polite"
      style={styles.toast}
      onMouseEnter={() => handleToastPause(undoToast.id)}
      onMouseLeave={() => handleToastResume(undoToast.id)}
      onFocus={() => handleToastPause(undoToast.id)}
      onBlur={() => handleToastResume(undoToast.id)}
    >
      <div style={styles.toastContent}>
        <span>Deleted &ldquo;{undoToast.title}&rdquo;</span>
        <button
          type="button"
          onClick={() => handleUndoDelete(undoToast.id)}
          style={styles.btnUndo}
        >
          Undo
        </button>
      </div>

      <div style={styles.progressTrack} aria-hidden="true">
        <div
          style={{
            ...styles.progressBar,
            animation: `undo-countdown ${UNDO_DELAY_MS}ms linear forwards`,
            animationPlayState: isToastPaused ? "paused" : "running",
          }}
        />
      </div>
    </div>
  );
}
```

### Why This Works Cleanly

- **Zero drift:** Both `animationPlayState` and `clearTimeout` fire synchronously inside the same event handler, keeping the visual bar closely aligned with the remaining JS timeout.
- **Keyboard accessibility:** Pairing `onFocus` / `onBlur` with hover ensures keyboard users tabbing to the **Undo** button also pause the countdown before it disappears.

Here is the reusable **`useUndoDelete`** custom hook extracted from `UrlSyncedCrudApp`, encapsulating the timer `Map`, pause-on-hover synchronization, keyboard focus support, unmount cleanup, and progress bar props.

### 1. The Custom Hook (`useUndoDelete.js`)

```js
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Reusable hook for delayed deletion with a pause-on-hover Undo toast
 * and a synchronized CSS progress countdown bar.
 *
 * @param {Object} options
 * @param {number} [options.delayMs=4000] - Grace period before calling onCommit
 * @param {(id: string|number, item: any, meta: any) => Promise<void>|void} options.onCommit - Fires when the timer expires
 * @param {(id: string|number, item: any, meta: any) => void} options.onUndo - Fires if the user clicks Undo
 * @param {(id: string|number, item: any, meta: any, err: Error) => void} [options.onError] - Fires if onCommit throws/rejects
 */
export function useUndoDelete({ delayMs = 4000, onCommit, onUndo, onError }) {
  const [undoToast, setUndoToast] = useState(null); // { id, label } | null
  const [isPaused, setIsPaused] = useState(false);

  // Store pending delete entries outside React state to avoid stale closures
  const pendingDeletesRef = useRef(new Map());

  // Always call the latest callbacks without resetting timers
  const callbacksRef = useRef({ onCommit, onUndo, onError });
  callbacksRef.current = { onCommit, onUndo, onError };

  // Clean up all pending timers on unmount
  useEffect(() => {
    const pendingMap = pendingDeletesRef.current;
    return () => {
      pendingMap.forEach(({ timeoutId }) => {
        if (timeoutId) clearTimeout(timeoutId);
      });
      pendingMap.clear();
    };
  }, []);

  const executeDelete = useCallback(async (id) => {
    const pending = pendingDeletesRef.current.get(id);
    if (!pending) return;

    pendingDeletesRef.current.delete(id);
    setUndoToast((current) => (current?.id === id ? null : current));
    setIsPaused(false);

    try {
      await callbacksRef.current.onCommit(id, pending.item, pending.meta);
    } catch (err) {
      callbacksRef.current.onError?.(id, pending.item, pending.meta, err);
    }
  }, []);

  const startTimer = useCallback(
    (id, remainingMs) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending) return;

      pending.startedAt = Date.now();
      pending.remainingMs = remainingMs;
      pending.timeoutId = setTimeout(() => executeDelete(id), remainingMs);
    },
    [executeDelete],
  );

  // Call this when the user clicks "Delete" on an item
  const scheduleDelete = useCallback(
    ({ id, item, label, meta = null }) => {
      // If a timer already exists for this ID, clear it first
      const existing = pendingDeletesRef.current.get(id);
      if (existing?.timeoutId) {
        clearTimeout(existing.timeoutId);
      }

      pendingDeletesRef.current.set(id, {
        timeoutId: null,
        startedAt: 0,
        remainingMs: delayMs,
        item,
        meta,
      });

      setIsPaused(false);
      setUndoToast({ id, label });
      startTimer(id, delayMs);
    },
    [delayMs, startTimer],
  );

  // Call this when the user clicks "Undo" on the toast
  const cancelDelete = useCallback((id) => {
    const pending = pendingDeletesRef.current.get(id);
    if (!pending) return;

    if (pending.timeoutId) {
      clearTimeout(pending.timeoutId);
    }
    pendingDeletesRef.current.delete(id);

    callbacksRef.current.onUndo(id, pending.item, pending.meta);
    setIsPaused(false);
    setUndoToast((current) => (current?.id === id ? null : current));
  }, []);

  const pause = useCallback((id) => {
    const pending = pendingDeletesRef.current.get(id);
    if (!pending || !pending.timeoutId) return;

    clearTimeout(pending.timeoutId);
    pending.timeoutId = null;

    const elapsed = Date.now() - pending.startedAt;
    pending.remainingMs = Math.max(0, pending.remainingMs - elapsed);
    setIsPaused(true);
  }, []);

  const resume = useCallback(
    (id) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending || pending.timeoutId) return;

      setIsPaused(false);
      startTimer(id, pending.remainingMs);
    },
    [startTimer],
  );

  // Ready-to-spread props for the toast container element
  const toastProps = undoToast
    ? {
        role: "status",
        "aria-live": "polite",
        onMouseEnter: () => pause(undoToast.id),
        onMouseLeave: () => resume(undoToast.id),
        onFocus: () => pause(undoToast.id),
        onBlur: () => resume(undoToast.id),
      }
    : null;

  // Ready-to-spread style for the CSS countdown bar
  const progressBarStyle = {
    animation: `undo-countdown ${delayMs}ms linear forwards`,
    animationPlayState: isPaused ? "paused" : "running",
  };

  return {
    undoToast,
    isPaused,
    scheduleDelete,
    cancelDelete,
    pause,
    resume,
    toastProps,
    progressBarStyle,
  };
}
```

---

### 2. Using `useUndoDelete` in `UrlSyncedCrudApp.jsx`

Here is how clean `UrlSyncedCrudApp` becomes—no timer `Map`, no `startedAt` math, and no mouse/focus handlers cluttering the component:

```js
import { useUndoDelete } from "./useUndoDelete";

// Inside UrlSyncedCrudApp:
const {
  undoToast,
  scheduleDelete,
  cancelDelete,
  toastProps,
  progressBarStyle,
} = useUndoDelete({
  delayMs: 4000,
  onCommit: async (id) => {
    setDeletingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });

    try {
      await axios.delete(`${API_URL}/${id}`);
    } finally {
      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  },
  onUndo: (id, item, { index, wasEditing }) => {
    restoreItem(item, index);
    if (wasEditing) {
      setEditingId(id);
      setFormData({ title: item.title });
    }
  },
  onError: (id, item, { index, wasEditing }, err) => {
    restoreItem(item, index);
    if (wasEditing) {
      setEditingId(id);
      setFormData({ title: item.title });
    }
    setError(err.message || "Failed to delete item. Restored to list.");
  },
});

const handleDelete = (id) => {
  setError(null);

  const index = items.findIndex((item) => item.id === id);
  const item = items[index];
  if (!item) return;

  const wasEditing = editingId === id;
  if (wasEditing) {
    setEditingId(null);
    setFormData({ title: "" });
  }

  // Optimistically remove immediately
  setItems((prev) => prev.filter((i) => i.id !== id));
  setTotalCount((prev) => Math.max(0, prev - 1));

  scheduleDelete({
    id,
    item,
    label: item.title,
    meta: { index, wasEditing },
  });
};
```

And the toast JSX is just:

```js
{
  undoToast && (
    <div key={undoToast.id} {...toastProps} style={styles.toast}>
      <div style={styles.toastContent}>
        <span>Deleted &ldquo;{undoToast.label}&rdquo;</span>
        <button
          type="button"
          onClick={() => cancelDelete(undoToast.id)}
          style={styles.btnUndo}
        >
          Undo
        </button>
      </div>

      <div style={styles.progressTrack} aria-hidden="true">
        <div style={{ ...styles.progressBar, ...progressBarStyle }} />
      </div>
    </div>
  );
}
```

### Why This Design Scales Well

- **Callback refs (`callbacksRef`):** Even if `UrlSyncedCrudApp` re-renders with new state closures while the 4-second timer is ticking, `executeDelete` always invokes the latest `onCommit`, `onUndo`, and `onError` functions without restarting the timer.
- **Prop-getter ergonomics (`toastProps` & `progressBarStyle`):** Keeps accessibility attributes (`role="status"`, `aria-live="polite"`, `onFocus`/`onBlur`) and hover pause behavior bundled together, so consumers can't accidentally forget to wire one up.

Update useUndoDelete to return a list of active undoToasts so multiple rapid deletions stack with independent pause-on-hover timers.

Here is the updated **`useUndoDelete`** custom hook supporting **stacked, simultaneous Undo toasts** with completely independent timers, pause-on-hover states, and CSS countdown bars.

### What Changed

- **`undoToast` → `undoToasts` array:** Keeps an ordered list of `{ id, label, isPaused }` objects so deleting 3 items rapidly displays 3 stacked toasts.
- **Independent `isPaused` per toast:** Hovering over toast #2 pauses _only_ toast #2's timeout and CSS progress bar while toasts #1 and #3 keep counting down normally.
- **Per-toast prop getters:** Replaced the single `toastProps`/`progressBarStyle` with `getToastProps(id)` and `getProgressBarStyle(toast)` helper functions.

---

### 1. Updated Custom Hook (`useUndoDelete.js`)

```js
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Reusable hook for delayed deletion with stacked, pause-on-hover Undo toasts
 * and independent CSS progress countdown bars.
 *
 * @param {Object} options
 * @param {number} [options.delayMs=4000] - Grace period before calling onCommit
 * @param {(id: string|number, item: any, meta: any) => Promise<void>|void} options.onCommit
 * @param {(id: string|number, item: any, meta: any) => void} options.onUndo
 * @param {(id: string|number, item: any, meta: any, err: Error) => void} [options.onError]
 * @param {number} [options.maxToasts=5] - Optional cap on simultaneously visible toasts
 */
export function useUndoDelete({
  delayMs = 4000,
  onCommit,
  onUndo,
  onError,
  maxToasts = 5,
}) {
  // Each entry: { id, label, isPaused }
  const [undoToasts, setUndoToasts] = useState([]);

  // Map<id, { timeoutId, startedAt, remainingMs, item, meta }>
  const pendingDeletesRef = useRef(new Map());

  // Always invoke latest callbacks without resetting active timers
  const callbacksRef = useRef({ onCommit, onUndo, onError });
  callbacksRef.current = { onCommit, onUndo, onError };

  // Clean up all pending timers on unmount
  useEffect(() => {
    const pendingMap = pendingDeletesRef.current;
    return () => {
      pendingMap.forEach(({ timeoutId }) => {
        if (timeoutId) clearTimeout(timeoutId);
      });
      pendingMap.clear();
    };
  }, []);

  const removeToast = useCallback((id) => {
    setUndoToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setToastPaused = useCallback((id, isPaused) => {
    setUndoToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isPaused } : t)),
    );
  }, []);

  const executeDelete = useCallback(
    async (id) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending) return;

      pendingDeletesRef.current.delete(id);
      removeToast(id);

      try {
        await callbacksRef.current.onCommit(id, pending.item, pending.meta);
      } catch (err) {
        callbacksRef.current.onError?.(id, pending.item, pending.meta, err);
      }
    },
    [removeToast],
  );

  const startTimer = useCallback(
    (id, remainingMs) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending) return;

      pending.startedAt = Date.now();
      pending.remainingMs = remainingMs;
      pending.timeoutId = setTimeout(() => executeDelete(id), remainingMs);
    },
    [executeDelete],
  );

  const scheduleDelete = useCallback(
    ({ id, item, label, meta = null }) => {
      // Clear any pre-existing timer for the same ID
      const existing = pendingDeletesRef.current.get(id);
      if (existing?.timeoutId) {
        clearTimeout(existing.timeoutId);
      }

      pendingDeletesRef.current.set(id, {
        timeoutId: null,
        startedAt: 0,
        remainingMs: delayMs,
        item,
        meta,
      });

      setUndoToasts((prev) => {
        const withoutDup = prev.filter((t) => t.id !== id);
        const next = [...withoutDup, { id, label, isPaused: false }];
        // Keep the newest `maxToasts` visible (older ones still commit on schedule)
        return next.length > maxToasts
          ? next.slice(next.length - maxToasts)
          : next;
      });

      startTimer(id, delayMs);
    },
    [delayMs, maxToasts, startTimer],
  );

  const cancelDelete = useCallback(
    (id) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending) return;

      if (pending.timeoutId) {
        clearTimeout(pending.timeoutId);
      }
      pendingDeletesRef.current.delete(id);

      removeToast(id);
      callbacksRef.current.onUndo(id, pending.item, pending.meta);
    },
    [removeToast],
  );

  const pause = useCallback(
    (id) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending || !pending.timeoutId) return;

      clearTimeout(pending.timeoutId);
      pending.timeoutId = null;

      const elapsed = Date.now() - pending.startedAt;
      pending.remainingMs = Math.max(0, pending.remainingMs - elapsed);
      setToastPaused(id, true);
    },
    [setToastPaused],
  );

  const resume = useCallback(
    (id) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending || pending.timeoutId) return;

      setToastPaused(id, false);
      startTimer(id, pending.remainingMs);
    },
    [setToastPaused, startTimer],
  );

  // Per-toast prop getter
  const getToastProps = useCallback(
    (id) => ({
      role: "status",
      "aria-live": "polite",
      onMouseEnter: () => pause(id),
      onMouseLeave: () => resume(id),
      onFocus: () => pause(id),
      onBlur: () => resume(id),
    }),
    [pause, resume],
  );

  // Per-toast progress bar style getter
  const getProgressBarStyle = useCallback(
    (toast) => ({
      animation: `undo-countdown ${delayMs}ms linear forwards`,
      animationPlayState: toast.isPaused ? "paused" : "running",
    }),
    [delayMs],
  );

  return {
    undoToasts,
    scheduleDelete,
    cancelDelete,
    pause,
    resume,
    getToastProps,
    getProgressBarStyle,
  };
}
```

---

### 2. Rendering Stacked Toasts in `UrlSyncedCrudApp.jsx`

Replace the single toast block with a fixed stack container mapping over `undoToasts`:

```js
const {
  undoToasts,
  scheduleDelete,
  cancelDelete,
  getToastProps,
  getProgressBarStyle,
} = useUndoDelete({
  delayMs: 4000,
  onCommit: async (id) => {
    setDeletingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    try {
      await axios.delete(`${API_URL}/${id}`);
    } finally {
      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  },
  onUndo: (id, item, { index, wasEditing }) => {
    restoreItem(item, index);
    if (wasEditing) {
      setEditingId(id);
      setFormData({ title: item.title });
    }
  },
  onError: (id, item, { index, wasEditing }, err) => {
    restoreItem(item, index);
    if (wasEditing) {
      setEditingId(id);
      setFormData({ title: item.title });
    }
    setError(err.message || "Failed to delete item. Restored to list.");
  },
});
```

```js
{
  undoToasts.length > 0 && (
    <div style={styles.toastStack}>
      {undoToasts.map((toast) => (
        <div key={toast.id} {...getToastProps(toast.id)} style={styles.toast}>
          <div style={styles.toastContent}>
            <span>Deleted &ldquo;{toast.label}&rdquo;</span>
            <button
              type="button"
              onClick={() => cancelDelete(toast.id)}
              style={styles.btnUndo}
            >
              Undo
            </button>
          </div>

          <div style={styles.progressTrack} aria-hidden="true">
            <div
              style={{ ...styles.progressBar, ...getProgressBarStyle(toast) }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
```

And update `styles` so the container owns the `position: 'fixed'` stacking layout:

```javascript
toastStack: {
  position: 'fixed',
  bottom: '24px',
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  zIndex: 1000,
},
toast: {
  background: '#212529',
  color: '#fff',
  borderRadius: '6px',
  overflow: 'hidden',
  minWidth: '280px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
},

```

Here is the updated **`useUndoDelete`** hook with optional **`onFlush`** support that reliably flushes any pending deletions when the user closes the tab, navigates away, or hides the page (`pagehide` / `visibilitychange`).

### Why `pagehide` + `visibilitychange` (and `fetch` `keepalive` vs. `sendBeacon`)?

- **`beforeunload` is unreliable** on modern mobile browsers and disables the back-forward cache (bfcache). Listening to **`pagehide`** and **`visibilitychange`** (when `document.visibilityState === "hidden"`) handles tab closes, reloads, and app switches much more reliably.
- **`fetch(..., { keepalive: true })` vs. `navigator.sendBeacon()`:**
- `navigator.sendBeacon(url, payload)` _only_ sends HTTP **`POST`** requests—so it works when your backend exposes a `POST /todos/:id/delete` endpoint.
- `fetch(url, { method: "DELETE", keepalive: true })` supports true HTTP **`DELETE`** methods and custom headers (like `Authorization: Bearer ...`), making it the better fit for REST APIs (subject to browser keepalive payload limits, typically ~64 KB).

- **Double-flush guard:** Because both `visibilitychange` and `pagehide` can fire during a single tab close, clearing each entry from `pendingDeletesRef` immediately inside `flushAll` ensures each deletion is flushed at most once.

---

### 1. Updated `useUndoDelete.js`

```js
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Reusable hook for delayed deletion with stacked, pause-on-hover Undo toasts,
 * independent CSS progress countdown bars, and optional tab-close flushing.
 *
 * @param {Object} options
 * @param {number} [options.delayMs=4000] - Grace period before calling onCommit
 * @param {(id: string|number, item: any, meta: any) => Promise<void>|void} options.onCommit
 * @param {(id: string|number, item: any, meta: any) => void} options.onUndo
 * @param {(id: string|number, item: any, meta: any, err: Error) => void} [options.onError]
 * @param {(id: string|number, item: any, meta: any) => void} [options.onFlush] - Sync fire-and-forget handler (fetch keepalive / sendBeacon) when the tab closes or hides
 * @param {number} [options.maxToasts=5] - Cap on simultaneously visible toasts
 */
export function useUndoDelete({
  delayMs = 4000,
  onCommit,
  onUndo,
  onError,
  onFlush,
  maxToasts = 5,
}) {
  const [undoToasts, setUndoToasts] = useState([]);

  // Map<id, { timeoutId, startedAt, remainingMs, item, meta }>
  const pendingDeletesRef = useRef(new Map());

  // Always invoke latest callbacks without resetting active timers
  const callbacksRef = useRef({ onCommit, onUndo, onError, onFlush });
  callbacksRef.current = { onCommit, onUndo, onError, onFlush };

  // Synchronously flush all pending deletions (used on pagehide / visibilitychange)
  const flushAll = useCallback(() => {
    const flushFn = callbacksRef.current.onFlush;
    if (!flushFn || pendingDeletesRef.current.size === 0) return;

    // Snapshot & clear first so each pending delete is flushed only once
    const entries = Array.from(pendingDeletesRef.current.entries());
    pendingDeletesRef.current.clear();

    entries.forEach(([id, pending]) => {
      if (pending.timeoutId) clearTimeout(pending.timeoutId);
      try {
        flushFn(id, pending.item, pending.meta);
      } catch {
        // Swallow errors during page teardown
      }
    });
  }, []);

  // Flush on tab close / hide (bfcache-friendly), and clean up timers on unmount
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flushAll();
      }
    };

    const handlePageHide = () => {
      flushAll();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", handlePageHide);

    const pendingMap = pendingDeletesRef.current;
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", handlePageHide);

      // Clear remaining timers if unmounting inside the SPA
      pendingMap.forEach(({ timeoutId }) => {
        if (timeoutId) clearTimeout(timeoutId);
      });
      pendingMap.clear();
    };
  }, [flushAll]);

  const removeToast = useCallback((id) => {
    setUndoToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setToastPaused = useCallback((id, isPaused) => {
    setUndoToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isPaused } : t)),
    );
  }, []);

  const executeDelete = useCallback(
    async (id) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending) return;

      pendingDeletesRef.current.delete(id);
      removeToast(id);

      try {
        await callbacksRef.current.onCommit(id, pending.item, pending.meta);
      } catch (err) {
        callbacksRef.current.onError?.(id, pending.item, pending.meta, err);
      }
    },
    [removeToast],
  );

  const startTimer = useCallback(
    (id, remainingMs) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending) return;

      pending.startedAt = Date.now();
      pending.remainingMs = remainingMs;
      pending.timeoutId = setTimeout(() => executeDelete(id), remainingMs);
    },
    [executeDelete],
  );

  const scheduleDelete = useCallback(
    ({ id, item, label, meta = null }) => {
      const existing = pendingDeletesRef.current.get(id);
      if (existing?.timeoutId) {
        clearTimeout(existing.timeoutId);
      }

      pendingDeletesRef.current.set(id, {
        timeoutId: null,
        startedAt: 0,
        remainingMs: delayMs,
        item,
        meta,
      });

      setUndoToasts((prev) => {
        const withoutDup = prev.filter((t) => t.id !== id);
        const next = [...withoutDup, { id, label, isPaused: false }];
        return next.length > maxToasts
          ? next.slice(next.length - maxToasts)
          : next;
      });

      startTimer(id, delayMs);
    },
    [delayMs, maxToasts, startTimer],
  );

  const cancelDelete = useCallback(
    (id) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending) return;

      if (pending.timeoutId) {
        clearTimeout(pending.timeoutId);
      }
      pendingDeletesRef.current.delete(id);

      removeToast(id);
      callbacksRef.current.onUndo(id, pending.item, pending.meta);
    },
    [removeToast],
  );

  const pause = useCallback(
    (id) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending || !pending.timeoutId) return;

      clearTimeout(pending.timeoutId);
      pending.timeoutId = null;

      const elapsed = Date.now() - pending.startedAt;
      pending.remainingMs = Math.max(0, pending.remainingMs - elapsed);
      setToastPaused(id, true);
    },
    [setToastPaused],
  );

  const resume = useCallback(
    (id) => {
      const pending = pendingDeletesRef.current.get(id);
      if (!pending || pending.timeoutId) return;

      setToastPaused(id, false);
      startTimer(id, pending.remainingMs);
    },
    [setToastPaused, startTimer],
  );

  const getToastProps = useCallback(
    (id) => ({
      role: "status",
      "aria-live": "polite",
      onMouseEnter: () => pause(id),
      onMouseLeave: () => resume(id),
      onFocus: () => pause(id),
      onBlur: () => resume(id),
    }),
    [pause, resume],
  );

  const getProgressBarStyle = useCallback(
    (toast) => ({
      animation: `undo-countdown ${delayMs}ms linear forwards`,
      animationPlayState: toast.isPaused ? "paused" : "running",
    }),
    [delayMs],
  );

  return {
    undoToasts,
    scheduleDelete,
    cancelDelete,
    pause,
    resume,
    flushAll,
    getToastProps,
    getProgressBarStyle,
  };
}
```

---

### 2. Using `onFlush` in `UrlSyncedCrudApp.jsx`

Pass **`onFlush`** using either `fetch` with `keepalive: true` (recommended for REST `DELETE` endpoints) or `navigator.sendBeacon` (if your backend accepts a `POST` beacon endpoint):

```javascript
const {
  undoToasts,
  scheduleDelete,
  cancelDelete,
  getToastProps,
  getProgressBarStyle,
} = useUndoDelete({
  delayMs: 4000,
  onCommit: async (id) => {
    setDeletingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    try {
      await axios.delete(`${API_URL}/${id}`);
    } finally {
      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  },
  // Option A: REST DELETE with fetch keepalive (supports custom headers)
  onFlush: (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      keepalive: true,
    });
  },
  /* Option B: navigator.sendBeacon (POST only, no custom Authorization headers)
  onFlush: (id) => {
    const payload = new Blob([JSON.stringify({ id })], {
      type: "application/json",
    });
    navigator.sendBeacon(`${API_URL}/${id}/delete`, payload);
  },
  */
  onUndo: (id, item, { index, wasEditing }) => {
    restoreItem(item, index);
    if (wasEditing) {
      setEditingId(id);
      setFormData({ title: item.title });
    }
  },
  onError: (id, item, { index, wasEditing }, err) => {
    restoreItem(item, index);
    if (wasEditing) {
      setEditingId(id);
      setFormData({ title: item.title });
    }
    setError(err.message || "Failed to delete item. Restored to list.");
  },
});
```

When navigating between routes inside a React Router SPA, neither `visibilitychange` nor `pagehide` fires—because the browser tab itself never closes or hides. Only the component tree unmounts.

There are two clean ways to flush pending `useUndoDelete` items on in-app route changes, depending on your React Router setup:

1. **Mount-cleanup flush (simplest, works with every React Router version):** Call `flushAll()` inside the hook's `useEffect` unmount cleanup instead of clearing timers without running `onFlush`.
2. **Route-change flush via `useLocation` or `useBlocker`:** Flush as soon as `pathname` changes (or before navigation completes if using a Data Router like `createBrowserRouter`).

---
