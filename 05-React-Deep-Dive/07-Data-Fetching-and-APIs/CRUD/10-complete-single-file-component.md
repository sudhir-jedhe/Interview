# Complete Single-File Component

Here is a complete, lightweight CRUD (Create, Read, Update, Delete) React application built using React hooks (`useState`) and Tailwind CSS.

It manages a list of items (in this example, inventory/products) with full inline editing, creation modal/forms, and deletion features.

---

### Complete Single-File Component

```js
import React, { useState } from "react";
import { Plus, Edit2, Trash2, Check, X, Search } from "lucide-react";

const INITIAL_DATA = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    category: "Electronics",
    price: 2499,
    stock: 12,
  },
  {
    id: 2,
    name: "Ergonomic Chair",
    category: "Furniture",
    price: 350,
    stock: 25,
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 199,
    stock: 40,
  },
];

export default function CrudApp() {
  const [items, setItems] = useState(INITIAL_DATA);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Form State for Adding / Editing
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });
  const [editFormData, setEditFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });
  const [isAdding, setIsAdding] = useState(false);

  // --- CREATE ---
  const handleCreate = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.category) return;

    const newItem = {
      id: Date.now(),
      name: formData.name,
      category: formData.category,
      price: Number(formData.price) || 0,
      stock: Number(formData.stock) || 0,
    };

    setItems([newItem, ...items]);
    setFormData({ name: "", category: "", price: "", stock: "" });
    setIsAdding(false);
  };

  // --- UPDATE (Start Editing) ---
  const startEditing = (item) => {
    setEditingId(item.id);
    setEditFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      stock: item.stock,
    });
  };

  // --- UPDATE (Save Changes) ---
  const handleSaveUpdate = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              ...editFormData,
              price: Number(editFormData.price),
              stock: Number(editFormData.stock),
            }
          : item,
      ),
    );
    setEditingId(null);
  };

  // --- DELETE ---
  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // --- READ (Filter/Search) ---
  const filteredItems = items.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-md p-6">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Inventory Management
            </h1>
            <p className="text-sm text-gray-500">
              Create, Read, Update, and Delete inventory items.
            </p>
          </div>
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition"
          >
            {isAdding ? (
              <X className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            {isAdding ? "Cancel" : "Add Item"}
          </button>
        </div>

        {/* --- CREATE FORM --- */}
        {isAdding && (
          <form
            onSubmit={handleCreate}
            className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-lg mb-6 grid grid-cols-1 sm:grid-cols-5 gap-3"
          >
            <input
              type="text"
              placeholder="Item Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <input
              type="number"
              placeholder="Price ($)"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              className="px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="number"
              placeholder="Stock"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: e.target.value })
              }
              className="px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white font-medium rounded-md py-2 text-sm hover:bg-indigo-700 transition"
            >
              Save Item
            </button>
          </form>
        )}

        {/* --- READ / SEARCH BAR --- */}
        <div className="relative mb-6">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* --- READ / TABLE VIEW --- */}
        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold">
              <tr>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-gray-400">
                    No items found.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50">
                    {editingId === item.id ? (
                      /* --- UPDATE MODE (INLINE EDIT) --- */
                      <>
                        <td className="py-2 px-4">
                          <input
                            type="text"
                            value={editFormData.name}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                name: e.target.value,
                              })
                            }
                            className="w-full px-2 py-1 border rounded text-sm"
                          />
                        </td>
                        <td className="py-2 px-4">
                          <input
                            type="text"
                            value={editFormData.category}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                category: e.target.value,
                              })
                            }
                            className="w-full px-2 py-1 border rounded text-sm"
                          />
                        </td>
                        <td className="py-2 px-4">
                          <input
                            type="number"
                            value={editFormData.price}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                price: e.target.value,
                              })
                            }
                            className="w-20 px-2 py-1 border rounded text-sm"
                          />
                        </td>
                        <td className="py-2 px-4">
                          <input
                            type="number"
                            value={editFormData.stock}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                stock: e.target.value,
                              })
                            }
                            className="w-16 px-2 py-1 border rounded text-sm"
                          />
                        </td>
                        <td className="py-2 px-4 text-right space-x-1">
                          <button
                            onClick={() => handleSaveUpdate(item.id)}
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </td>
                      </>
                    ) : (
                      /* --- READ MODE --- */
                      <>
                        <td className="py-3 px-4 font-medium text-gray-900">
                          {item.name}
                        </td>
                        <td className="py-3 px-4 text-gray-500">
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-700">
                          ${item.price}
                        </td>
                        <td className="py-3 px-4 text-gray-700">
                          {item.stock}
                        </td>
                        <td className="py-3 px-4 text-right space-x-1">
                          <button
                            onClick={() => startEditing(item)}
                            className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
```

---

### How Each CRUD Operation Works

1. **Create (`handleCreate`)**: Appends a new item object with a unique timestamp ID to the `items` state array and resets the form.
2. **Read (`filteredItems`)**: Displays state inside a table, automatically re-filtering based on the search query input.
3. **Update (`handleSaveUpdate`)**: Switches the specific row into an inline editable state using `editingId` and maps over `items` to merge changes on save.
4. **Delete (`handleDelete`)**: Filters out the item matching the clicked ID.

How do I connect this CRUD React component to a REST API backend like Express/Node using Axios or Fetch?

To connect your CRUD React app to a Node.js/Express backend, you replace local `useState` modifications with asynchronous API requests using **`fetch`** or **`axios`**.

Here is how to set up both sides—the Express backend endpoints and the React API logic with loading and error handling.

---

### 1. Express / Node.js API Endpoints

Your Node/Express backend needs to expose endpoints for each CRUD operation and enable **CORS** so your React app (running on a different port like `5173` or `3000`) can make requests to it.

```javascript
// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors()); // Allow requests from React frontend
app.use(express.json()); // Parse JSON bodies

let items = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    category: "Electronics",
    price: 2499,
    stock: 12,
  },
  {
    id: 2,
    name: "Ergonomic Chair",
    category: "Furniture",
    price: 350,
    stock: 25,
  },
];

// READ: Get all items
app.get("/api/items", (req, res) => {
  res.json(items);
});

// CREATE: Add new item
app.post("/api/items", (req, res) => {
  const newItem = { id: Date.now(), ...req.body };
  items.unshift(newItem);
  res.status(201).json(newItem);
});

// UPDATE: Modify existing item
app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  items = items.map((item) =>
    item.id === id ? { ...item, ...req.body } : item,
  );
  const updatedItem = items.find((item) => item.id === id);
  res.json(updatedItem);
});

// DELETE: Remove item
app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  items = items.filter((item) => item.id !== id);
  res.json({ success: true, id });
});

app.listen(5000, () => console.log("Server running on port 5000"));
```

---

### 2. React CRUD Integration

Below is the refactored React logic replacing local mutations with API calls. You can choose either the **Fetch API** or **Axios** approach—both perform the exact same HTTP requests.

#### Option A: Using Standard `fetch`

```js
import React, { useState, useEffect } from "react";

const API_URL = "http://localhost:5000/api/items";

export default function CrudApp() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- 1. READ (GET) ---
  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch data");
      const data = await res.json();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // --- 2. CREATE (POST) ---
  const handleCreate = async (formData) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to create item");
      const newItem = await res.json();
      setItems((prev) => [newItem, ...prev]);
    } catch (err) {
      alert(err.message);
    }
  };

  // --- 3. UPDATE (PUT) ---
  const handleSaveUpdate = async (id, updatedData) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      if (!res.ok) throw new Error("Failed to update item");
      const updatedItem = await res.json();
      setItems((prev) =>
        prev.map((item) => (item.id === id ? updatedItem : item)),
      );
    } catch (err) {
      alert(err.message);
    }
  };

  // --- 4. DELETE (DELETE) ---
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete item");
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div>Loading items...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {/* Render UI table and forms passing handleCreate, handleSaveUpdate, handleDelete */}
    </div>
  );
}
```

---

#### Option B: Using `axios`

If you use `axios` (`npm install axios`), the syntax is slightly cleaner because it automatically parses JSON responses and handles HTTP status errors for you:

```javascript
import axios from "axios";

const API_URL = "http://localhost:5000/api/items";

// READ
const fetchItems = async () => {
  const response = await axios.get(API_URL);
  setItems(response.data);
};

// CREATE
const handleCreate = async (formData) => {
  const response = await axios.post(API_URL, formData);
  setItems((prev) => [response.data, ...prev]);
};

// UPDATE
const handleSaveUpdate = async (id, updatedData) => {
  const response = await axios.put(`${API_URL}/${id}`, updatedData);
  setItems((prev) =>
    prev.map((item) => (item.id === id ? response.data : item)),
  );
};

// DELETE
const handleDelete = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  setItems((prev) => prev.filter((item) => item.id !== id));
};
```

---

### Best Practices to Keep in Mind

1. **Optimistic Updates vs. Pessimistic Updates**:

- **Pessimistic** (shown above): Wait for the server response before updating UI state. Safer and guarantees data integrity.
- **Optimistic**: Update React state immediately, then send request to backend. If the API call fails, revert state. Best for fast perceived performance.

1. **Centralized API Client**: As your app grows, move API calls into a separate service file (e.g., `api/itemsApi.js`) rather than putting `fetch`/`axios` directly inside your visual components.
2. **Data Fetching Libraries**: For real-world production apps, consider **TanStack Query (React Query)** or **SWR**. They handle automatic caching, refetching on window focus, loading states, and error retries out of the box without manual `useEffect` boilerplates.

How do I make this CRUD app persist its data using browser LocalStorage in React?

Persisting your React CRUD data to browser `localStorage` requires two primary mechanics:

1. **Reading initial state** from `localStorage` using a lazy initializer function inside `useState`.
2. **Writing updated state** to `localStorage` inside a `useEffect` hook whenever the `items` array changes.

---

### Refactored State Logic with LocalStorage

Here is how you update your React state to sync seamlessly with local storage:

```js
import React, { useState, useEffect } from "react";

const STORAGE_KEY = "crud_inventory_items";

const DEFAULT_DATA = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    category: "Electronics",
    price: 2499,
    stock: 12,
  },
  {
    id: 2,
    name: "Ergonomic Chair",
    category: "Furniture",
    price: 350,
    stock: 25,
  },
];

export default function LocalStorageCrudApp() {
  // 1. READ: Lazy initial state function runs ONLY on initial component mount
  const [items, setItems] = useState(() => {
    try {
      const savedItems = localStorage.getItem(STORAGE_KEY);
      return savedItems ? JSON.parse(savedItems) : DEFAULT_DATA;
    } catch (error) {
      console.error("Failed to parse localStorage data:", error);
      return DEFAULT_DATA;
    }
  });

  // 2. WRITE: Syncs to localStorage whenever `items` changes (Create, Update, Delete)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Failed to save to localStorage:", error);
    }
  }, [items]);

  // --- CRUD Handlers (No changes required to your handler logic!) ---
  const handleCreate = (newItem) => {
    setItems((prev) => [newItem, ...prev]);
  };

  const handleUpdate = (id, updatedItem) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? updatedItem : item)),
    );
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetToDefault = () => {
    localStorage.removeItem(STORAGE_KEY);
    setItems(DEFAULT_DATA);
  };

  return (
    <div className="p-4">
      {/* Your standard Table / Form UI */}
      <button
        onClick={handleResetToDefault}
        className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300"
      >
        Reset to Defaults
      </button>
    </div>
  );
}
```

---

### Custom Hook Pattern (`useLocalStorage`)

If you plan to persist other pieces of state across your app (e.g., user settings, active tab, themes), extract the logic into a reusable **custom hook**:

```js
import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error writing localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
```

#### Usage in component

```js
function CrudApp() {
  const [items, setItems] = useLocalStorage("crud_items", DEFAULT_DATA);
  // Now handleCreate, handleUpdate, handleDelete will automatically persist!
}
```

---

### Key Production Considerations

1. **Lazy State Initialization**: Passing a callback `useState(() => ...)` instead of `useState(JSON.parse(...))` ensures `localStorage.getItem` and `JSON.parse` only run **once** on page load, avoiding expensive synchronous reads during re-renders.
2. **Quota Exceeded Errors**: Browser `localStorage` holds roughly **5MB–10MB** of string data. Always wrap calls in `try...catch` blocks to prevent app crashes if storage is full or disabled (e.g., private browsing restrictions).
3. **Multi-Tab Syncing**: If a user opens your app in two browser tabs, changes in Tab A won't automatically update Tab B. You can listen to the native `window.addEventListener('storage', ...)` event to synchronize state across open tabs.

How do I add table sorting by columns and pagination to this CRUD React component?

Adding sorting and pagination to a CRUD table requires managing state for three things:

1. **Sort Configuration** (`key` column name and `direction` `'asc'` | `'desc'`).
2. **Pagination State** (`currentPage` and `itemsPerPage`).
3. **Derived Data Pipeline** (Search $\rightarrow$ Sort $\rightarrow$ Paginate).

Here is the complete implementation updating your existing CRUD table with clickable table headers, page controls, and items-per-page selectors.

---

### Complete Component with Sorting & Pagination

```js
import React, { useState, useMemo } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Search,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const INITIAL_DATA = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    category: "Electronics",
    price: 2499,
    stock: 12,
  },
  {
    id: 2,
    name: "Ergonomic Chair",
    category: "Furniture",
    price: 350,
    stock: 25,
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 199,
    stock: 40,
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 120,
    stock: 18,
  },
  { id: 5, name: "Standing Desk", category: "Furniture", price: 650, stock: 8 },
  { id: 6, name: "4K Monitor", category: "Electronics", price: 450, stock: 15 },
  { id: 7, name: "USB-C Dock", category: "Electronics", price: 89, stock: 30 },
];

export default function PaginatedSortedCrudTable() {
  const [items, setItems] = useState(INITIAL_DATA);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Form States
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });
  const [editFormData, setEditFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });
  const [isAdding, setIsAdding] = useState(false);

  // --- 1. SORTING STATE ---
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc",
  });

  // --- 2. PAGINATION STATE ---
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Handle Sort Click
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Reset to Page 1 when Search or Items Per Page Changes
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  // --- 3. DERIVED DATA PIPELINE (Search -> Sort -> Paginate) ---
  const processedData = useMemo(() => {
    // Step A: Filter
    let filtered = items.filter(
      (item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()),
    );

    // Step B: Sort
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];

        if (typeof aVal === "string") {
          return sortConfig.direction === "asc"
            ? aVal.localeCompare(bVal)
            : bVal.localeCompare(aVal);
        }
        return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
      });
    }

    // Step C: Paginate
    const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedItems = filtered.slice(
      startIndex,
      startIndex + itemsPerPage,
    );

    return {
      paginatedItems,
      totalCount: filtered.length,
      totalPages,
    };
  }, [items, search, sortConfig, currentPage, itemsPerPage]);

  // CRUD Handlers
  const handleCreate = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.category) return;
    const newItem = {
      id: Date.now(),
      name: formData.name,
      category: formData.category,
      price: Number(formData.price) || 0,
      stock: Number(formData.stock) || 0,
    };
    setItems([newItem, ...items]);
    setFormData({ name: "", category: "", price: "", stock: "" });
    setIsAdding(false);
  };

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      stock: item.stock,
    });
  };

  const handleSaveUpdate = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              ...editFormData,
              price: Number(editFormData.price),
              stock: Number(editFormData.stock),
            }
          : item,
      ),
    );
    setEditingId(null);
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // Sort Icon Renderer
  const renderSortIcon = (key) => {
    if (sortConfig.key !== key)
      return (
        <ChevronsUpDown className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
      );
    return sortConfig.direction === "asc" ? (
      <ChevronUp className="w-4 h-4 text-indigo-600" />
    ) : (
      <ChevronDown className="w-4 h-4 text-indigo-600" />
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-md p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Inventory Management
            </h1>
            <p className="text-sm text-gray-500">
              Sorted and paginated CRUD view.
            </p>
          </div>
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition"
          >
            {isAdding ? (
              <X className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            {isAdding ? "Cancel" : "Add Item"}
          </button>
        </div>

        {/* Create Form */}
        {isAdding && (
          <form
            onSubmit={handleCreate}
            className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-lg mb-6 grid grid-cols-1 sm:grid-cols-5 gap-3"
          >
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="px-3 py-2 border rounded-md text-sm"
              required
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="px-3 py-2 border rounded-md text-sm"
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              className="px-3 py-2 border rounded-md text-sm"
            />
            <input
              type="number"
              placeholder="Stock"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: e.target.value })
              }
              className="px-3 py-2 border rounded-md text-sm"
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white font-medium rounded-md py-2 text-sm"
            >
              Save
            </button>
          </form>
        )}

        {/* Search & Items Per Page Bar */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or category..."
              value={search}
              onChange={handleSearchChange}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Show:</span>
            <select
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
              className="px-2 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
            </select>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold select-none">
              <tr>
                {[
                  { key: "name", label: "Name" },
                  { key: "category", label: "Category" },
                  { key: "price", label: "Price" },
                  { key: "stock", label: "Stock" },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="py-3 px-4 cursor-pointer hover:bg-gray-100 transition group"
                  >
                    <div className="flex items-center gap-1.5">
                      <span>{col.label}</span>
                      {renderSortIcon(col.key)}
                    </div>
                  </th>
                ))}
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {processedData.paginatedItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-gray-400">
                    No items found.
                  </td>
                </tr>
              ) : (
                processedData.paginatedItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50">
                    {editingId === item.id ? (
                      <>
                        <td className="py-2 px-4">
                          <input
                            type="text"
                            value={editFormData.name}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                name: e.target.value,
                              })
                            }
                            className="w-full px-2 py-1 border rounded text-sm"
                          />
                        </td>
                        <td className="py-2 px-4">
                          <input
                            type="text"
                            value={editFormData.category}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                category: e.target.value,
                              })
                            }
                            className="w-full px-2 py-1 border rounded text-sm"
                          />
                        </td>
                        <td className="py-2 px-4">
                          <input
                            type="number"
                            value={editFormData.price}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                price: e.target.value,
                              })
                            }
                            className="w-20 px-2 py-1 border rounded text-sm"
                          />
                        </td>
                        <td className="py-2 px-4">
                          <input
                            type="number"
                            value={editFormData.stock}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                stock: e.target.value,
                              })
                            }
                            className="w-16 px-2 py-1 border rounded text-sm"
                          />
                        </td>
                        <td className="py-2 px-4 text-right space-x-1">
                          <button
                            onClick={() => handleSaveUpdate(item.id)}
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="py-3 px-4 font-medium text-gray-900">
                          {item.name}
                        </td>
                        <td className="py-3 px-4 text-gray-500">
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-700">
                          ${item.price}
                        </td>
                        <td className="py-3 px-4 text-gray-700">
                          {item.stock}
                        </td>
                        <td className="py-3 px-4 text-right space-x-1">
                          <button
                            onClick={() => startEditing(item)}
                            className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* --- PAGINATION CONTROLS --- */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-4 pt-4 border-t border-gray-100 text-sm text-gray-600">
          <div>
            Showing{" "}
            <span className="font-semibold">
              {processedData.totalCount === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
            </span>{" "}
            to{" "}
            <span className="font-semibold">
              {Math.min(currentPage * itemsPerPage, processedData.totalCount)}
            </span>{" "}
            of <span className="font-semibold">{processedData.totalCount}</span>{" "}
            entries
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 font-medium">
              Page {currentPage} of {processedData.totalPages}
            </span>
            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(p + 1, processedData.totalPages))
              }
              disabled={
                currentPage === processedData.totalPages ||
                processedData.totalPages === 0
              }
              className="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

### Implementation Highlights

1. **Pipeline Pattern with `useMemo**`: Filtering, sorting, and slicing are chained together inside a `useMemo` block. This keeps calculations fast and prevents unnecessary work on re-renders.
2. **String vs. Numeric Sorting**: `localeCompare()` correctly sorts text fields (names and categories) alphabetically, while arithmetic subtraction (`a - b`) handles numeric columns (prices and stocks).
3. **Automatic Page Reset**: Changing search terms or items per page automatically resets `currentPage` back to `1` so users never get stuck on an empty page beyond the dataset boundary.

How do I make this LocalStorage React hook sync data in real time across multiple open browser tabs using the storage event listener?
To sync data in real time across multiple browser tabs, you can listen to the browser's native **`storage` event**.

The `storage` event fires on `window` whenever a `localStorage` item is created, updated, or deleted **in another tab or window** belonging to the same origin. (Crucially, it does _not_ fire in the tab that made the change, which naturally prevents infinite updates.)

---

### Enhanced `useLocalStorage` Hook with Multi-Tab Sync

Here is the updated custom hook with the `storage` event listener integrated:

```js
import { useState, useEffect, useCallback } from "react";

export function useLocalStorage(key, initialValue) {
  // 1. Read initial value from localStorage or fallback
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`[useLocalStorage] Error reading key "${key}":`, error);
      return initialValue;
    }
  });

  // 2. Custom setter to update React state & localStorage simultaneously
  const setValue = useCallback(
    (value) => {
      try {
        setStoredValue((prevValue) => {
          // Allow value to be a function so we have same API as useState
          const valueToStore =
            value instanceof Function ? value(prevValue) : value;
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
          return valueToStore;
        });
      } catch (error) {
        console.error(`[useLocalStorage] Error setting key "${key}":`, error);
      }
    },
    [key],
  );

  // 3. Listen for changes in OTHER tabs
  useEffect(() => {
    const handleStorageChange = (event) => {
      // Ignore storage events from other keys or other storage mechanisms (sessionStorage)
      if (event.key !== key || event.storageArea !== window.localStorage) {
        return;
      }

      try {
        if (event.newValue === null) {
          // Item was removed in another tab
          setStoredValue(initialValue);
        } else {
          // Item was updated in another tab
          setStoredValue(JSON.parse(event.newValue));
        }
      } catch (error) {
        console.error(
          `[useLocalStorage] Error parsing multi-tab update for key "${key}":`,
          error,
        );
      }
    };

    // Attach listener
    window.addEventListener("storage", handleStorageChange);

    // Cleanup on unmount
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [key, initialValue]);

  return [storedValue, setValue];
}
```

---

### How It Works

1. **Explicit Storage Writing**: Instead of triggering `localStorage.setItem` in a `useEffect` on state change, `setValue` writes to `localStorage` immediately when invoked. This keeps synchronous browser storage aligned with React's state update queue.
2. **Selective Filtering**: Inside `handleStorageChange`, we check `event.key === key`. This ensures the hook only re-renders if the specific key it is tracking changes—not when unrelated `localStorage` items change.
3. **Deletion Handling**: If `event.newValue` is `null` (meaning `localStorage.removeItem(key)` or `localStorage.clear()` was called in another tab), the state falls back to `initialValue`.

---

### Testing It Out

Open your app in two separate browser windows side-by-side:

```js
function InventoryApp() {
  const [items, setItems] = useLocalStorage("crud_items", []);

  // When you add, edit, or delete an item here...
  const handleAddItem = () => {
    setItems((prev) => [...prev, { id: Date.now(), name: "New Item" }]);
  };

  // ... the secondary browser tab immediately receives the 'storage' event
  // and updates its table without requiring a manual refresh!
}
```

How do I make two separate components on the same page sync using a custom window event when LocalStorage changes?

The native browser `storage` event **only fires across different tabs/windows**—it deliberately skips the current tab that made the change.

To sync two disconnected components on the **same page** without using a global state library (like Redux or Zustand), you can dispatch a **CustomEvent** whenever `localStorage` is updated.

---

### The Pattern: `CustomEvent` Dispatcher

When Component A updates `localStorage`, it also emits a custom event on `window` (e.g., `'local-storage-update'`). Component B listens to that custom event alongside the native `'storage'` event, achieving both **same-tab** and **cross-tab** synchronization.

```text
Component A ──(setItem)──> localStorage
    │                           ▲
    └──(dispatchEvent)──┐       │ (storage event)
                        ▼       │
                    Component B (Same Tab & Other Tabs)

```

---

### Custom Hook: `useSyncLocalStorage`

Here is a hook that handles both same-tab custom events and cross-tab storage events cleanly:

```js
import { useState, useEffect, useCallback } from "react";

// Custom event name for same-tab updates
const CUSTOM_STORAGE_EVENT = "on-local-storage-update";

/**
 * Dispatch a custom event on window so components on the same page can listen.
 */
function dispatchStorageEvent(key, newValue) {
  window.dispatchEvent(
    new CustomEvent(CUSTOM_STORAGE_EVENT, {
      detail: { key, newValue },
    }),
  );
}

export function useSyncLocalStorage(key, initialValue) {
  // 1. Read initial state
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // 2. Custom setter: Updates state, localStorage, AND dispatches CustomEvent
  const setValue = useCallback(
    (value) => {
      try {
        setStoredValue((prevValue) => {
          const valueToStore =
            value instanceof Function ? value(prevValue) : value;
          const serialized = JSON.stringify(valueToStore);

          // Update browser storage
          window.localStorage.setItem(key, serialized);

          // Notify other components on the SAME page
          dispatchStorageEvent(key, serialized);

          return valueToStore;
        });
      } catch (error) {
        console.error(`Error writing localStorage key "${key}":`, error);
      }
    },
    [key],
  );

  // 3. Listen to both Same-Tab CustomEvent and Cross-Tab storage Event
  useEffect(() => {
    // Handler for SAME TAB (CustomEvent)
    const handleSameTabChange = (event) => {
      const { key: eventKey, newValue } = event.detail;
      if (eventKey !== key) return;

      try {
        setStoredValue(newValue === null ? initialValue : JSON.parse(newValue));
      } catch (error) {
        console.error(`Error parsing same-tab update for key "${key}":`, error);
      }
    };

    // Handler for OTHER TABS (Native StorageEvent)
    const handleCrossTabChange = (event) => {
      if (event.key !== key || event.storageArea !== window.localStorage)
        return;

      try {
        setStoredValue(
          event.newValue === null ? initialValue : JSON.parse(event.newValue),
        );
      } catch (error) {
        console.error(
          `Error parsing cross-tab update for key "${key}":`,
          error,
        );
      }
    };

    window.addEventListener(CUSTOM_STORAGE_EVENT, handleSameTabChange);
    window.addEventListener("storage", handleCrossTabChange);

    return () => {
      window.removeEventListener(CUSTOM_STORAGE_EVENT, handleSameTabChange);
      window.removeEventListener("storage", handleCrossTabChange);
    };
  }, [key, initialValue]);

  return [storedValue, setValue];
}
```

---

### Example Usage: Two Completely Independent Components

Now, two components located anywhere in your React component tree can use this hook with the same key, and they will stay in sync instantly.

```js
import React from "react";
import { useSyncLocalStorage } from "./useSyncLocalStorage";

// --- COMPONENT A (e.g., Navigation Header Badge) ---
export function HeaderCartBadge() {
  const [items] = useSyncLocalStorage("cart_items", []);

  return (
    <div className="p-3 bg-indigo-50 text-indigo-700 rounded-lg flex justify-between items-center">
      <span className="font-semibold">Header Cart Badge</span>
      <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-full text-xs">
        {items.length} Items
      </span>
    </div>
  );
}

// --- COMPONENT B (e.g., Product Details Page) ---
export function ProductList() {
  const [items, setItems] = useSyncLocalStorage("cart_items", []);

  const handleAddItem = () => {
    const newItem = { id: Date.now(), name: `Item ${items.length + 1}` };
    setItems((prev) => [...prev, newItem]);
  };

  const handleClear = () => {
    setItems([]);
  };

  return (
    <div className="p-4 border rounded-lg space-y-3">
      <h3 className="font-bold">Product Action Panel</h3>
      <div className="space-x-2">
        <button
          onClick={handleAddItem}
          className="px-3 py-1.5 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
        >
          Add Item to Cart
        </button>
        <button
          onClick={handleClear}
          className="px-3 py-1.5 border border-red-300 text-red-600 text-sm rounded hover:bg-red-50"
        >
          Clear Cart
        </button>
      </div>

      <ul className="text-xs text-gray-500 list-disc pl-4">
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

// --- MAIN PAGE CONTAINER ---
export default function Dashboard() {
  return (
    <div className="max-w-md mx-auto p-6 space-y-6">
      <HeaderCartBadge />
      <ProductList />
    </div>
  );
}
```

---

### Key Advantages

1. **Zero External Dependencies**: Uses native browser event mechanisms (`CustomEvent` and `addEventListener`).
2. **Dual Synchronization**: Handles both **same-tab updates** (via `CustomEvent`) and **other-tab updates** (via the native `storage` event) with a unified API.
3. **No State Drilling or Context Wrapper**: You don't need to wrap components in a React Context Provider; any component can consume `useSyncLocalStorage('key')` independently.

Here is a senior-level code review of **`2.md`**, focusing on the **subtle React/DOM bugs** hiding across your `CrudApp`, `PaginatedSortedCrudTable`, `useLocalStorage`, and `useSyncLocalStorage` snippets—followed by **high-signal interview questions** drawn straight from this file.

---

### **1. Subtle Bugs & Production Gotchas in `2.md`**

- **Dispatching `CustomEvent` inside `setStoredValue` updater (`useSyncLocalStorage`):**
  In `useSyncLocalStorage`, `dispatchStorageEvent(key, serialized)` and `window.localStorage.setItem(...)` are called _inside_ React's `setStoredValue((prevValue) => ...)` updater function.
- **Why it matters:** React expects state updaters to be **pure** (and in StrictMode, React invokes updaters twice in development). More critically, dispatching a synchronous `CustomEvent` inside an updater triggers `setStoredValue` in _other_ mounted components **while React is still rendering/updating the first component**, which triggers React's _"Cannot update a component while rendering a different component"_ warning.
- **Fix:** Move `localStorage.setItem` and `dispatchStorageEvent` _outside_ the updater (or schedule the event via `queueMicrotask` / a `useEffect`).

- **Infinite re-render loop risk with inline `initialValue` (`useLocalStorage` & `useSyncLocalStorage`):**
  Both hooks list `initialValue` in the `useEffect` dependency array (`[key, initialValue]`). If a caller passes an inline array/object like `useSyncLocalStorage('cart_items', [])`, the reference changes on every render, causing React to tear down and re-attach both `window` event listeners on every single render. Store `initialValue` in a ref (`const initialRef = useRef(initialValue);`).
- **Self-notification inside `useSyncLocalStorage`:**
  When Component A dispatches `on-local-storage-update`, Component A's _own_ listener also receives the event and calls `JSON.parse(newValue)` + `setStoredValue(...)`—doing redundant work on the component that already owns the new state. Guard against it by comparing against the current value or passing a unique sender ID inside `event.detail`.
- **No `removeItem` / `null` handling in `handleSaveUpdate` & `PaginatedSortedCrudTable`:**
- In `PaginatedSortedCrudTable`, deleting the **last item on Page 2** leaves `currentPage === 2` while `totalPages` drops to `1`—showing an empty `"No items found"` table instead of clamping back to Page 1. Clamp `currentPage` with `Math.min(currentPage, totalPages)` (or in `handleDelete`).
- `filtered.sort(...)` mutates `filtered`, which is safe here because `.filter()` returns a new array, _but_ adding `items` fallback guards prevents `aVal.localeCompare(bVal)` from throwing if a string field is ever `null` or `undefined`.

- **Duplicate `id` risk with `Date.now()` and missing SSR guard:**
- Both `CrudApp` and `server.js` use `Date.now()` for IDs—prefer `crypto.randomUUID()` for collision-free IDs.
- `window.localStorage` throws a `ReferenceError` during SSR (e.g., Next.js). Guard with `typeof window === 'undefined'`.

- **Note on `useSyncExternalStore` (React 18/19):**
  For production same-tab + cross-tab `localStorage` syncing, React 18/19's built-in **`useSyncExternalStore`** is generally preferred over `useState` + `useEffect` because it avoids tearing during concurrent renders and guarantees every subscriber reads the exact same snapshot.

---

### **2. High-Signal Interview Questions Drawn from `2.md`**

- **Q1. Why does the native browser `storage` event _not_ fire in the same tab that called `localStorage.setItem()`, and how do you work around it?**
- _Answer:_ The spec intentionally dispatches `storage` only to _other_ windows/tabs on the same origin to prevent redundant updates in the originating tab. For same-tab syncing without Context/Redux, dispatch a `CustomEvent` on `window` (or use `useSyncExternalStore` with a shared subscriber set).

- **Q2. In `useSyncLocalStorage`, why is calling `window.dispatchEvent(new CustomEvent(...))` inside `setState((prev) => ...)` an anti-pattern?**
- _Answer:_ State updater functions must be pure. Triggering a synchronous event listener that calls `setState` on a sibling component inside an updater causes side-effects during rendering and can double-fire in React StrictMode.

- **Q3. In `PaginatedSortedCrudTable`, why is the derived pipeline ordered `Filter -> Sort -> Paginate` instead of `Paginate -> Filter -> Sort`?**
- _Answer:_ If you paginate first, you only search and sort the 5 items on the current page instead of the whole dataset—breaking both search accuracy and global sort order.

- **Q4. Why is lazy initialization (`useState(() => JSON.parse(...))`) critical for `localStorage` hooks?**
- _Answer:_ Passing the expression directly (`useState(JSON.parse(...))`) executes synchronous `localStorage.getItem` and `JSON.parse` on _every_ re-render, even though React discards the result after mount.

---

Rewrite useSyncLocalStorage from 2.md using React 18/19's useSyncExternalStore with SSR safety, same-tab CustomEvent, and cross-tab storage syncing.

Here is **`useSyncLocalStorage`** rewritten using React 18/19's **`useSyncExternalStore`**, with SSR safety, same-tab `CustomEvent` syncing, cross-tab `storage` syncing, and stable snapshot caching so React avoids tearing or infinite re-renders.

### Key Architectural Improvements over `useState` + `useEffect`

- **Tearing-free concurrent reads:** `useSyncExternalStore` lets React read directly from `localStorage` as an external store and guarantees every subscribed component sees the same snapshot during a render.
- **No side effects inside updaters:** Writing to `localStorage` and dispatching the `CustomEvent` happen outside React's render/updater cycle, preventing _"Cannot update a component while rendering a different component"_ warnings and StrictMode double-writes.
- **Stable snapshot reference (`rawString`):** Returning the raw serialized string from `getSnapshot` (and memoizing `JSON.parse` with `useMemo`) prevents the classic `useSyncExternalStore` infinite-loop trap caused by `JSON.parse` returning a new object/array reference on every call.
- **SSR safe:** Provides a dedicated `getServerSnapshot` that returns `null` during server rendering without touching `window.localStorage`.

---

### `useSyncLocalStorage.ts` (TypeScript)

```typescript
import { useCallback, useMemo, useRef, useSyncExternalStore } from "react";

const CUSTOM_STORAGE_EVENT = "on-local-storage-update";

interface StorageEventDetail {
  key: string;
}

const isBrowser = typeof window !== "undefined";

function getRawSnapshot(key: string): string | null {
  if (!isBrowser) return null;
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    console.error(`[useSyncLocalStorage] Error reading key "${key}":`, error);
    return null;
  }
}

function subscribeToKey(key: string, onStoreChange: () => void): () => void {
  if (!isBrowser) return () => {};

  const handleSameTabChange = (event: Event) => {
    const customEvent = event as CustomEvent<StorageEventDetail>;
    if (customEvent.detail?.key === key) {
      onStoreChange();
    }
  };

  const handleCrossTabChange = (event: StorageEvent) => {
    if (event.storageArea !== window.localStorage) return;
    // event.key === null happens when localStorage.clear() is called in another tab
    if (event.key === key || event.key === null) {
      onStoreChange();
    }
  };

  window.addEventListener(CUSTOM_STORAGE_EVENT, handleSameTabChange);
  window.addEventListener("storage", handleCrossTabChange);

  return () => {
    window.removeEventListener(CUSTOM_STORAGE_EVENT, handleSameTabChange);
    window.removeEventListener("storage", handleCrossTabChange);
  };
}

function dispatchSameTabEvent(key: string): void {
  window.dispatchEvent(
    new CustomEvent<StorageEventDetail>(CUSTOM_STORAGE_EVENT, {
      detail: { key },
    }),
  );
}

export function useSyncLocalStorage<T>(
  key: string,
  initialValue: T,
): readonly [T, (value: T | ((prev: T) => T)) => void, () => void] {
  // Keep initialValue stable in a ref so inline literals like [] or {} never reset listeners
  const initialValueRef = useRef<T>(initialValue);
  initialValueRef.current = initialValue;

  const subscribe = useCallback(
    (onStoreChange: () => void) => subscribeToKey(key, onStoreChange),
    [key],
  );

  // Returning the raw string keeps the snapshot referentially stable (Object.is)
  const getSnapshot = useCallback(() => getRawSnapshot(key), [key]);
  const getServerSnapshot = useCallback(() => null, []);

  const rawValue = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  // Parse only when the raw string changes
  const value = useMemo<T>(() => {
    if (rawValue === null) return initialValueRef.current;
    try {
      return JSON.parse(rawValue) as T;
    } catch (error) {
      console.error(`[useSyncLocalStorage] Error parsing key "${key}":`, error);
      return initialValueRef.current;
    }
  }, [rawValue, key]);

  // Write to localStorage and notify same-tab subscribers
  const setValue = useCallback(
    (nextValue: T | ((prev: T) => T)) => {
      if (!isBrowser) return;

      try {
        // Read the latest raw snapshot directly so rapid sequential updates never go stale
        const currentRaw = getRawSnapshot(key);
        const currentParsed =
          currentRaw !== null
            ? (JSON.parse(currentRaw) as T)
            : initialValueRef.current;

        const valueToStore =
          typeof nextValue === "function"
            ? (nextValue as (prev: T) => T)(currentParsed)
            : nextValue;

        const serialized = JSON.stringify(valueToStore);

        // Skip redundant writes & notifications if serialized value is unchanged
        if (currentRaw === serialized) return;

        window.localStorage.setItem(key, serialized);
        dispatchSameTabEvent(key);
      } catch (error) {
        console.error(
          `[useSyncLocalStorage] Error setting key "${key}":`,
          error,
        );
      }
    },
    [key],
  );

  // Helper to remove the key and reset all subscribers back to initialValue
  const removeValue = useCallback(() => {
    if (!isBrowser) return;
    try {
      window.localStorage.removeItem(key);
      dispatchSameTabEvent(key);
    } catch (error) {
      console.error(
        `[useSyncLocalStorage] Error removing key "${key}":`,
        error,
      );
    }
  }, [key]);

  return [value, setValue, removeValue] as const;
}
```

---

### Usage Example

```js
interface CartItem {
  id: string;
  name: string;
}

export function HeaderCartBadge() {
  const [items] = useSyncLocalStorage<CartItem[]>("cart_items", []);
  return <span>{items.length} Items</span>;
}

export function ProductActions() {
  const [items, setItems, clearItems] = useSyncLocalStorage<CartItem[]>(
    "cart_items",
    [],
  );

  const handleAdd = () => {
    setItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: `Item ${prev.length + 1}` },
    ]);
  };

  return (
    <div>
      <button onClick={handleAdd}>Add Item ({items.length})</button>
      <button onClick={clearItems}>Clear Cart</button>
    </div>
  );
}
```

---

### Senior Interview Talking Points

- **Why return `rawValue` (a `string | null`) instead of the parsed object from `getSnapshot`?**
  `useSyncExternalStore` compares snapshots with `Object.is`. Returning `JSON.parse(...)` directly inside `getSnapshot` produces a brand-new object reference every time React checks the store, triggering an infinite re-render loop. Returning the raw string and parsing inside `useMemo` solves this cleanly.
- **Why handle `event.key === null` in `handleCrossTabChange`?**
  Calling `localStorage.clear()` in another tab fires a `StorageEvent` with `event.key === null`. Without that check, cleared keys stay stuck in stale UI state in open tabs.
- **Why read `getRawSnapshot(key)` directly inside `setValue`?**
  If two components or event handlers call `setItems((prev) => ...)` in the same tick, reading the live `localStorage` snapshot avoids stale closure overwrites.

Yes, show how to integrate this useSyncExternalStore-based useSyncLocalStorage hook with UrlSyncedCrudApp for optimistic offline caching.

Here is how to wire **`useSyncLocalStorage`** (powered by `useSyncExternalStore`) directly into **`UrlSyncedCrudApp`** for **stale-while-revalidate (SWR) offline caching** and **multi-tab sync**.

### How the Offline Cache Architecture Works

1. **Per-view cache keys:** Key the cache by the current URL query params (`todos_cache:${queryParam}:${pageParam}:${limitParam}`) so switching tabs, refreshing offline, or opening a second browser tab immediately hydrates the exact page you were viewing.
2. **Stale-while-revalidate reads:** Render cached items immediately while `isFetching` runs silently in the background. If the network request fails (offline), keep displaying the cached data with a non-blocking banner instead of wiping the screen.
3. **Optimistic mutations reflected in cache:** Because `setCachedItems` updates `localStorage` and emits the same-tab `CustomEvent` (and cross-tab `storage` event), creating, editing, or deleting an item updates **both** the active tab and any other open tabs pointing at the same URL params instantly.

---

### `UrlSyncedCrudApp.tsx` (TypeScript + Offline Cache)

```js
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { useSyncLocalStorage } from "./useSyncLocalStorage";
import { useUndoDelete } from "./useUndoDelete";

const API_URL = "https://jsonplaceholder.typicode.com/todos";
const ALLOWED_LIMITS = [5, 10, 20] as const;
const DEFAULT_LIMIT = 5;

interface TodoItem {
  id: number | string;
  title: string;
  completed: boolean;
  isOptimistic?: boolean;
}

interface CacheEntry {
  items: TodoItem[];
  totalCount: number;
  updatedAt: number;
}

function parsePositiveInt(value: string | null, fallback: number): number {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : fallback;
}

function parseLimit(value: string | null): number {
  const num = Number(value);
  return (ALLOWED_LIMITS as readonly number[]).includes(num)
    ? num
    : DEFAULT_LIMIT;
}

const EMPTY_CACHE: CacheEntry = {
  items: [],
  totalCount: 0,
  updatedAt: 0,
};

export default function UrlSyncedCrudApp() {
  const [searchParams, setSearchParams] = useSearchParams();

  const queryParam = searchParams.get("q") || "";
  const pageParam = parsePositiveInt(searchParams.get("page"), 1);
  const limitParam = parseLimit(searchParams.get("limit"));

  // Unique cache key per URL view so different pages/searches don't collide
  const cacheKey = useMemo(
    () => `todos_cache:q=${queryParam}:p=${pageParam}:l=${limitParam}`,
    [queryParam, pageParam, limitParam],
  );

  // useSyncExternalStore-backed cache (SSR-safe, same-tab + cross-tab synced)
  const [cache, setCache] = useSyncLocalStorage<CacheEntry>(
    cacheKey,
    EMPTY_CACHE,
  );
  const { items, totalCount } = cache;

  const [searchInput, setSearchInput] = useState(queryParam);
  const [formData, setFormData] = useState({ title: "" });
  const [editingId, setEditingId] = useState<number | string | null>(null);

  const [isFetching, setIsFetching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== "undefined" ? !navigator.onLine : false,
  );
  const [error, setError] = useState<string | null>(null);

  // Track live browser online/offline transitions
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Helper to update cached items atomically via functional updater
  const updateCachedItems = (
    updater: (prevItems: TodoItem[]) => TodoItem[],
    totalDelta = 0,
  ) => {
    setCache((prev) => ({
      items: updater(prev.items),
      totalCount: Math.max(0, prev.totalCount + totalDelta),
      updatedAt: Date.now(),
    }));
  };

  const restoreItem = (item: TodoItem, index: number) => {
    updateCachedItems((prev) => {
      const next = [...prev];
      next.splice(Math.min(index, next.length), 0, item);
      return next;
    }, 1);
  };

  // Stacked Undo Delete with tab-close flushing
  const {
    undoToasts,
    scheduleDelete,
    cancelDelete,
    getToastProps,
    getProgressBarStyle,
  } = useUndoDelete({
    delayMs: 4000,
    onCommit: async (id) => {
      await axios.delete(`${API_URL}/${id}`);
    },
    onFlush: (id) => {
      fetch(`${API_URL}/${id}`, { method: "DELETE", keepalive: true });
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
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete item. Restored to list.",
      );
    },
  });

  // Sync local search input on Back/Forward navigation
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
            const next = new URLSearchParams(prevParams);
            if (trimmed) next.set("q", trimmed);
            else next.delete("q");
            next.set("page", "1");
            return next;
          },
          { replace: true },
        );
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput, queryParam, setSearchParams]);

  // Background revalidation (SWR): updates cache when online, preserves cache when offline
  useEffect(() => {
    const controller = new AbortController();

    const fetchItems = async () => {
      setIsFetching(true);
      setError(null);

      try {
        const response = await axios.get<TodoItem[]>(API_URL, {
          signal: controller.signal,
          params: {
            q: queryParam || undefined,
            _page: pageParam,
            _limit: limitParam,
          },
        });

        const totalHeader = response.headers["x-total-count"];
        const parsedTotal = parseInt(String(totalHeader), 10);

        setCache({
          items: response.data,
          totalCount:
            Number.isFinite(parsedTotal) && parsedTotal >= 0
              ? parsedTotal
              : 200,
          updatedAt: Date.now(),
        });
      } catch (err) {
        if (axios.isCancel(err)) return;

        // If we already have cached items, show a soft notice instead of wiping the list
        const message = err instanceof Error ? err.message : "Network error";
        setError(
          cache.updatedAt > 0
            ? `Showing cached data (offline or unreachable: ${message})`
            : message,
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsFetching(false);
        }
      }
    };

    fetchItems();
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParam, pageParam, limitParam, setCache]);

  const totalPages = Math.max(1, Math.ceil(totalCount / limitParam));

  const handlePageChange = (newPage: number) => {
    const clamped = Math.min(Math.max(1, newPage), totalPages);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("page", String(clamped));
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = formData.title.trim();
    if (!trimmedTitle) return;

    setError(null);
    setIsSubmitting(true);

    if (editingId !== null) {
      const targetId = editingId;
      const previousItem = items.find((item) => item.id === targetId);

      updateCachedItems((prev) =>
        prev.map((item) =>
          item.id === targetId ? { ...item, title: trimmedTitle } : item,
        ),
      );
      setEditingId(null);
      setFormData({ title: "" });

      try {
        const res = await axios.patch<TodoItem>(`${API_URL}/${targetId}`, {
          title: trimmedTitle,
        });
        updateCachedItems((prev) =>
          prev.map((item) =>
            item.id === targetId ? { ...item, ...res.data } : item,
          ),
        );
      } catch (err) {
        if (previousItem) {
          updateCachedItems((prev) =>
            prev.map((item) => (item.id === targetId ? previousItem : item)),
          );
        }
        setEditingId(targetId);
        setFormData({ title: trimmedTitle });
        setError(err instanceof Error ? err.message : "Failed to update item.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      const tempId = `temp-${crypto.randomUUID()}`;
      const optimisticItem: TodoItem = {
        id: tempId,
        title: trimmedTitle,
        completed: false,
        isOptimistic: true,
      };

      updateCachedItems((prev) => [optimisticItem, ...prev], 1);
      setFormData({ title: "" });

      try {
        const res = await axios.post<TodoItem>(API_URL, {
          title: trimmedTitle,
          completed: false,
        });
        updateCachedItems((prev) =>
          prev.map((item) =>
            item.id === tempId ? { ...res.data, isOptimistic: false } : item,
          ),
        );
      } catch (err) {
        updateCachedItems(
          (prev) => prev.filter((item) => item.id !== tempId),
          -1,
        );
        setFormData({ title: trimmedTitle });
        setError(err instanceof Error ? err.message : "Failed to create item.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleDelete = (id: number | string) => {
    setError(null);
    const index = items.findIndex((item) => item.id === id);
    const item = items[index];
    if (!item) return;

    const wasEditing = editingId === id;
    if (wasEditing) {
      setEditingId(null);
      setFormData({ title: "" });
    }

    updateCachedItems((prev) => prev.filter((i) => i.id !== id), -1);
    scheduleDelete({
      id,
      item,
      label: item.title,
      meta: { index, wasEditing },
    });
  };

  return (
    <div
      style={{ maxWidth: 580, margin: "20px auto", fontFamily: "sans-serif" }}
    >
      <h2>URL Synced CRUD App (Offline Cached)</h2>

      {isOffline && (
        <div
          role="status"
          style={{ padding: 8, background: "#fff3cd", marginBottom: 12 }}
        >
          You are offline. Displaying cached data.
        </div>
      )}

      {error && (
        <div
          role="alert"
          style={{ padding: 8, background: "#f8d7da", marginBottom: 12 }}
        >
          {error}
        </div>
      )}

      <input
        type="text"
        placeholder="Search items..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 12 }}
      />

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", gap: 8, marginBottom: 12 }}
      >
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ title: e.target.value })}
          placeholder={
            editingId !== null ? "Update title..." : "New item title..."
          }
          disabled={isSubmitting}
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" disabled={isSubmitting}>
          {editingId !== null ? "Update" : "Add"}
        </button>
      </form>

      {isFetching && items.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {items.map((item) => (
            <li
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "8px 0",
                opacity: item.isOptimistic ? 0.6 : 1,
                borderBottom: "1px solid #eee",
              }}
            >
              <span>{item.title}</span>
              <span style={{ display: "flex", gap: 6 }}>
                <button
                  onClick={() => {
                    setEditingId(item.id);
                    setFormData({ title: item.title });
                  }}
                >
                  Edit
                </button>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </span>
            </li>
          ))}
        </ul>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 12,
        }}
      >
        <button
          onClick={() => handlePageChange(pageParam - 1)}
          disabled={pageParam <= 1}
        >
          &laquo; Prev
        </button>
        <span>
          Page <strong>{pageParam}</strong> of <strong>{totalPages}</strong>
          {isFetching && items.length > 0 && " (syncing...)"}
        </span>
        <button
          onClick={() => handlePageChange(pageParam + 1)}
          disabled={pageParam >= totalPages}
        >
          Next &raquo;
        </button>
      </div>

      {/* Stacked Undo Toasts */}
      {undoToasts.length > 0 && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {undoToasts.map((toast) => (
            <div
              key={toast.id}
              {...getToastProps(toast.id)}
              style={{
                background: "#212529",
                color: "#fff",
                borderRadius: 6,
                overflow: "hidden",
                minWidth: 280,
              }}
            >
              <div
                style={{
                  padding: "10px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <span>Deleted &ldquo;{toast.label}&rdquo;</span>
                <button type="button" onClick={() => cancelDelete(toast.id)}>
                  Undo
                </button>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 3,
                  background: "rgba(255,255,255,0.2)",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    background: "#4dabf7",
                    transformOrigin: "left",
                    ...getProgressBarStyle(toast),
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

Here is a production-ready **`cacheManager.ts`** helper that adds **TTL expiration checks** and **LRU-style key pruning** (plus a `QuotaExceededError` retry fallback) for your `todos_cache:*` entries, followed by the exact small updates to wire it into `UrlSyncedCrudApp.tsx`.

### How It Works

- **TTL expiration (`TTL_MS`):** Each cache entry stores `updatedAt` (write time) and `lastAccessedAt` (read/write time for LRU). On read, if `Date.now() - updatedAt > TTL_MS`, it's treated as stale—you can still render it as an offline fallback while revalidating, or skip it when online.
- **LRU-style pruning (`MAX_ENTRIES`):** Keeps at most `MAX_ENTRIES` (e.g., `25`) `todos_cache:*` keys in `localStorage`. Whenever a new entry is written or `pruneTodosCache()` runs, it first deletes expired entries, then evicts the **least recently accessed** (`lastAccessedAt`) entries until the count is within bounds.
- **`QuotaExceededError` recovery:** If `localStorage.setItem` throws a quota error despite pruning, `setCacheWithPruning` aggressively evicts the oldest half of `todos_cache:*` keys and retries the write once instead of crashing.

---

### 1. `cacheManager.ts` (TTL + LRU Pruning Helper)

```typescript
const CACHE_PREFIX = "todos_cache:";
const DEFAULT_TTL_MS = 1000 * 60 * 30; // 30 minutes
const DEFAULT_MAX_ENTRIES = 25;

export interface CacheMeta {
  updatedAt: number;
  lastAccessedAt: number;
}

export interface CacheEntry<T> extends CacheMeta {
  items: T[];
  totalCount: number;
}

interface StoredKeyInfo {
  key: string;
  updatedAt: number;
  lastAccessedAt: number;
}

const isBrowser = typeof window !== "undefined";

function getCacheKeys(): string[] {
  if (!isBrowser) return [];
  const keys: string[] = [];
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith(CACHE_PREFIX)) {
      keys.push(key);
    }
  }
  return keys;
}

function isQuotaExceededError(err: unknown): boolean {
  if (!(err instanceof DOMException)) return false;
  return (
    err.name === "QuotaExceededError" ||
    err.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
    err.code === 22 ||
    err.code === 1014
  );
}

/**
 * Returns true if the cache entry is older than the configured TTL.
 */
export function isCacheExpired(
  entry: Pick<CacheMeta, "updatedAt">,
  ttlMs = DEFAULT_TTL_MS,
): boolean {
  if (!entry.updatedAt) return true;
  return Date.now() - entry.updatedAt > ttlMs;
}

/**
 * Removes expired `todos_cache:*` entries and enforces an LRU cap.
 * Corrupt/unparseable entries are removed automatically.
 */
export function pruneTodosCache({
  maxEntries = DEFAULT_MAX_ENTRIES,
  ttlMs = DEFAULT_TTL_MS,
  excludeKey,
}: {
  maxEntries?: number;
  ttlMs?: number;
  excludeKey?: string;
} = {}): number {
  if (!isBrowser) return 0;

  const keys = getCacheKeys();
  const validEntries: StoredKeyInfo[] = [];
  let removedCount = 0;

  for (const key of keys) {
    if (key === excludeKey) continue;

    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) continue;

      const parsed = JSON.parse(raw) as Partial<CacheMeta>;
      const updatedAt =
        typeof parsed.updatedAt === "number" ? parsed.updatedAt : 0;
      const lastAccessedAt =
        typeof parsed.lastAccessedAt === "number"
          ? parsed.lastAccessedAt
          : updatedAt;

      if (Date.now() - updatedAt > ttlMs) {
        window.localStorage.removeItem(key);
        removedCount += 1;
      } else {
        validEntries.push({ key, updatedAt, lastAccessedAt });
      }
    } catch {
      // Remove corrupted JSON entries so they don't waste quota
      window.localStorage.removeItem(key);
      removedCount += 1;
    }
  }

  // Reserve room for excludeKey if provided
  const allowedCount = excludeKey ? Math.max(0, maxEntries - 1) : maxEntries;

  if (validEntries.length > allowedCount) {
    // Sort oldest-accessed first (LRU eviction order)
    validEntries.sort((a, b) => a.lastAccessedAt - b.lastAccessedAt);

    const toEvict = validEntries.length - allowedCount;
    for (let i = 0; i < toEvict; i += 1) {
      window.localStorage.removeItem(validEntries[i].key);
      removedCount += 1;
    }
  }

  return removedCount;
}

/**
 * Safely writes a cache entry via your setter callback, pruning first and
 * retrying once with aggressive LRU eviction if QuotaExceededError occurs.
 */
export function writeCacheWithQuotaGuard(
  key: string,
  writeFn: () => void,
  options: { maxEntries?: number; ttlMs?: number } = {},
): void {
  const { maxEntries = DEFAULT_MAX_ENTRIES, ttlMs = DEFAULT_TTL_MS } = options;

  // 1. Routine TTL + LRU housekeeping before writing
  pruneTodosCache({ maxEntries, ttlMs, excludeKey: key });

  try {
    writeFn();
  } catch (err) {
    if (!isQuotaExceededError(err)) throw err;

    // 2. Emergency eviction: drop half of the oldest entries and retry once
    const remainingKeys = getCacheKeys().filter((k) => k !== key);
    const halfCap = Math.floor(remainingKeys.length / 2);
    pruneTodosCache({ maxEntries: halfCap, ttlMs, excludeKey: key });

    writeFn();
  }
}

/**
 * Updates `lastAccessedAt` on a cache hit so actively viewed pages
 * stay warm and aren't evicted before unused pages.
 */
export function touchCacheKey(key: string): void {
  if (!isBrowser) return;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return;

    const parsed = JSON.parse(raw) as CacheEntry<unknown>;
    parsed.lastAccessedAt = Date.now();
    window.localStorage.setItem(key, JSON.stringify(parsed));
  } catch {
    // Ignore touch failures (non-critical metadata update)
  }
}
```

---

### 2. Wiring `cacheManager.ts` into `UrlSyncedCrudApp.tsx`

Update the cache shape, touch on view, and check TTL before deciding whether to skip a background fetch when the cache is still fresh:

```js
import {
  isCacheExpired,
  pruneTodosCache,
  touchCacheKey,
  writeCacheWithQuotaGuard,
  type CacheEntry,
} from "./cacheManager";

const CACHE_TTL_MS = 1000 * 60 * 5; // 5 minutes
const MAX_CACHE_ENTRIES = 25;

const EMPTY_CACHE: CacheEntry<TodoItem> = {
  items: [],
  totalCount: 0,
  updatedAt: 0,
  lastAccessedAt: 0,
};
```

#### A. Touch `lastAccessedAt` when viewing a cached key

```js
useEffect(() => {
  if (cache.updatedAt > 0) {
    touchCacheKey(cacheKey);
  }
}, [cacheKey, cache.updatedAt]);
```

#### B. Prune & guard writes when saving fetched data or optimistic mutations

```js
const saveCacheEntry = (nextEntry: CacheEntry<TodoItem>) => {
  writeCacheWithQuotaGuard(cacheKey, () => setCache(nextEntry), {
    maxEntries: MAX_CACHE_ENTRIES,
    ttlMs: CACHE_TTL_MS,
  });
};

// Inside handleSubmit / updateCachedItems:
const updateCachedItems = (
  updater: (prevItems: TodoItem[]) => TodoItem[],
  totalDelta = 0,
) => {
  const now = Date.now();
  writeCacheWithQuotaGuard(
    cacheKey,
    () =>
      setCache((prev) => ({
        items: updater(prev.items),
        totalCount: Math.max(0, prev.totalCount + totalDelta),
        updatedAt: now,
        lastAccessedAt: now,
      })),
    { maxEntries: MAX_CACHE_ENTRIES, ttlMs: CACHE_TTL_MS },
  );
};
```

#### C. Respect TTL inside the fetch `useEffect`

```js
useEffect(() => {
  const hasFreshCache =
    cache.updatedAt > 0 && !isCacheExpired(cache, CACHE_TTL_MS);

  // Skip network call if still fresh (and online)
  if (hasFreshCache) {
    return;
  }

  const controller = new AbortController();

  const fetchItems = async () => {
    setIsFetching(true);
    setError(null);

    try {
      const response = await axios.get<TodoItem[]>(API_URL, {
        signal: controller.signal,
        params: {
          q: queryParam || undefined,
          _page: pageParam,
          _limit: limitParam,
        },
      });

      const totalHeader = response.headers["x-total-count"];
      const parsedTotal = parseInt(String(totalHeader), 10);
      const now = Date.now();

      saveCacheEntry({
        items: response.data,
        totalCount:
          Number.isFinite(parsedTotal) && parsedTotal >= 0 ? parsedTotal : 200,
        updatedAt: now,
        lastAccessedAt: now,
      });
    } catch (err) {
      if (axios.isCancel(err)) return;

      const message = err instanceof Error ? err.message : "Network error";
      setError(
        cache.updatedAt > 0
          ? `Showing expired cached data (offline or unreachable: ${message})`
          : message,
      );
    } finally {
      if (!controller.signal.aborted) {
        setIsFetching(false);
      }
    }
  };

  fetchItems();
  return () => controller.abort();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [cacheKey, queryParam, pageParam, limitParam]);
```

#### D. Optional startup sweep

Call `pruneTodosCache({ maxEntries: MAX_CACHE_ENTRIES, ttlMs: CACHE_TTL_MS })` once on app mount so stale entries from previous sessions are cleaned up immediately.
