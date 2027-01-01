# Project Structure

Here is a complete, full-stack **Phone Contact Manager** built with **Node.js + Express** (Backend REST API) and **React + Redux Toolkit** (Frontend), structured using the scalable **Atomic Design** principles from your earlier guide.

---

### Project Structure

```text
contact-manager/
├── backend/
│   ├── package.json
│   └── server.js                  # Express REST API + Validation
└── frontend/
    ├── package.json
    └── src/
        ├── app/
        │   └── store.js           # Redux Store configuration
        ├── features/
        │   └── contacts/
        │       └── contactsSlice.js # Async Thunks & Reducers
        ├── components/
        │   ├── atoms/             # Button, Input, Avatar, Text
        │   ├── molecules/         # SearchInput, ContactIdentity
        │   ├── organisms/         # ContactForm, ContactCard
        │   └── templates/         # ManagerTemplate
        ├── pages/
        │   └── ContactsPage.jsx   # Smart Container connected to Redux
        └── App.jsx

```

---

### Part 1: Backend (Node.js & Express)

#### 1. `backend/package.json`

```json
{
  "name": "contact-manager-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.21.0"
  }
}
```

#### 2. `backend/server.js`

Provides full CRUD endpoints (`GET`, `POST`, `PUT`, `DELETE`) with server-side validation and pre-seeded contacts. _(Uses in-memory storage so it runs immediately without database setup; swap the `contacts` array for Mongoose/PostgreSQL in production)._

```javascript
import express from "express";
import cors from "cors";
import crypto from "crypto";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// In-memory store seeded with initial data
let contacts = [
  {
    id: crypto.randomUUID(),
    name: "Ananya Sharma",
    phone: "+91 98201 55410",
    email: "ananya.sharma@example.com",
    category: "Work",
    isFavorite: true,
  },
  {
    id: crypto.randomUUID(),
    name: "Vikram Kulkarni",
    phone: "+91 97654 32109",
    email: "vikram.k@example.com",
    category: "Personal",
    isFavorite: false,
  },
];

// GET all contacts (supports ?q= search query)
app.get("/api/contacts", (req, res) => {
  const { q } = req.query;
  if (q) {
    const term = q.toLowerCase();
    const filtered = contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.phone.includes(term) ||
        c.email.toLowerCase().includes(term),
    );
    return res.json(filtered);
  }
  res.json(contacts);
});

// POST create a new contact
app.post("/api/contacts", (req, res) => {
  const {
    name,
    phone,
    email = "",
    category = "Personal",
    isFavorite = false,
  } = req.body;

  if (!name?.trim() || !phone?.trim()) {
    return res
      .status(400)
      .json({ message: "Name and phone number are required." });
  }

  const newContact = {
    id: crypto.randomUUID(),
    name: name.trim(),
    phone: phone.trim(),
    email: email.trim(),
    category,
    isFavorite: Boolean(isFavorite),
  };

  contacts.unshift(newContact);
  res.status(201).json(newContact);
});

// PUT update an existing contact
app.put("/api/contacts/:id", (req, res) => {
  const { id } = req.params;
  const index = contacts.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Contact not found." });
  }

  const { name, phone } = req.body;
  if (name !== undefined && !name.trim()) {
    return res.status(400).json({ message: "Name cannot be empty." });
  }
  if (phone !== undefined && !phone.trim()) {
    return res.status(400).json({ message: "Phone cannot be empty." });
  }

  contacts[index] = { ...contacts[index], ...req.body, id };
  res.json(contacts[index]);
});

// DELETE a contact
app.delete("/api/contacts/:id", (req, res) => {
  const { id } = req.params;
  const exists = contacts.some((c) => c.id === id);

  if (!exists) {
    return res.status(404).json({ message: "Contact not found." });
  }

  contacts = contacts.filter((c) => c.id !== id);
  res.json({ id });
});

app.listen(PORT, () => {
  console.log(`Contacts API running on http://localhost:${PORT}`);
});
```

---

### Part 2: Frontend (React + Redux Toolkit)

#### 1. `frontend/package.json`

```json
{
  "name": "contact-manager-frontend",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "@reduxjs/toolkit": "^2.3.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-redux": "^9.1.2"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.1",
    "vite": "^5.4.0"
  }
}
```

#### 2. Redux Slice & Store (`src/features/contacts/contactsSlice.js` & `src/app/store.js`)

```javascript
// src/features/contacts/contactsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000/api/contacts";

// Async Thunks
export const fetchContacts = createAsyncThunk(
  "contacts/fetchContacts",
  async (searchQuery = "", { rejectWithValue }) => {
    try {
      const url = searchQuery
        ? `${API_URL}?q=${encodeURIComponent(searchQuery)}`
        : API_URL;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to load contacts");
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const addContact = createAsyncThunk(
  "contacts/addContact",
  async (contactData, { rejectWithValue }) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });
      const data = await res.json();
      if (!res.ok)
        return rejectWithValue(data.message || "Failed to add contact");
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const updateContact = createAsyncThunk(
  "contacts/updateContact",
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (!res.ok)
        return rejectWithValue(data.message || "Failed to update contact");
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const deleteContact = createAsyncThunk(
  "contacts/deleteContact",
  async (id, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete contact");
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const contactsSlice = createSlice({
  name: "contacts",
  initialState: {
    items: [],
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    editingContact: null,
    filterCategory: "All", // 'All' | 'Favorites' | 'Work' | 'Personal'
  },
  reducers: {
    setEditingContact: (state, action) => {
      state.editingContact = action.payload;
    },
    setFilterCategory: (state, action) => {
      state.filterCategory = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchContacts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // Add
      .addCase(addContact.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.error = null;
      })
      .addCase(addContact.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Update
      .addCase(updateContact.fulfilled, (state, action) => {
        const idx = state.items.findIndex((c) => c.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
        state.editingContact = null;
        state.error = null;
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Delete
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c.id !== action.payload);
        if (state.editingContact?.id === action.payload) {
          state.editingContact = null;
        }
      });
  },
});

export const { setEditingContact, setFilterCategory, clearError } =
  contactsSlice.actions;
export default contactsSlice.reducer;
```

```javascript
// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import contactsReducer from "../features/contacts/contactsSlice";

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
  },
});
```

---

#### 3. Atoms (`src/components/atoms/`)

```js
// src/components/atoms/Button.jsx
import React from "react";

export const Button = ({
  children,
  variant = "primary", // 'primary' | 'secondary' | 'danger' | 'ghost'
  size = "md",
  type = "button",
  isDisabled = false,
  onClick,
  ariaLabel,
}) => {
  const palette = {
    primary: { bg: "#2563eb", color: "#fff", border: "none" },
    secondary: { bg: "#f1f5f9", color: "#0f172a", border: "1px solid #cbd5e1" },
    danger: { bg: "#fee2e2", color: "#b91c1c", border: "1px solid #fecaca" },
    ghost: { bg: "transparent", color: "#475569", border: "none" },
  }[variant];

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-label={ariaLabel}
      onClick={onClick}
      style={{
        backgroundColor: palette.bg,
        color: palette.color,
        border: palette.border,
        padding: size === "sm" ? "0.35rem 0.65rem" : "0.55rem 1rem",
        fontSize: size === "sm" ? "0.825rem" : "0.925rem",
        borderRadius: "6px",
        fontWeight: 600,
        cursor: isDisabled ? "not-allowed" : "pointer",
        opacity: isDisabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
};
```

```js
// src/components/atoms/Input.jsx
import React from "react";

export const Input = ({
  label,
  id,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "0.25rem",
      width: "100%",
    }}
  >
    {label && (
      <label
        htmlFor={id}
        style={{ fontSize: "0.825rem", fontWeight: 600, color: "#334155" }}
      >
        {label} {required && <span style={{ color: "#dc2626" }}>*</span>}
      </label>
    )}
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      style={{
        padding: "0.5rem 0.75rem",
        borderRadius: "6px",
        border: "1px solid #cbd5e1",
        fontSize: "0.925rem",
        width: "100%",
      }}
    />
  </div>
);
```

```js
// src/components/atoms/Avatar.jsx
import React from "react";

export const Avatar = ({ name }) => {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <div
      aria-hidden="true"
      style={{
        width: "44px",
        height: "44px",
        borderRadius: "9999px",
        backgroundColor: "#2563eb",
        color: "#fff",
        fontWeight: 700,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {initials || "?"}
    </div>
  );
};
```

---

#### 4. Molecules (`src/components/molecules/`)

```js
// src/components/molecules/SearchInput.jsx
import React from "react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

export const SearchInput = ({ value, onChange, onClear }) => (
  <div
    role="search"
    style={{ display: "flex", gap: "0.5rem", alignItems: "center", flex: 1 }}
  >
    <Input
      id="contact-search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by name, phone, or email..."
    />
    {value && (
      <Button variant="secondary" onClick={onClear}>
        Clear
      </Button>
    )}
  </div>
);
```

```js
// src/components/molecules/ContactIdentity.jsx
import React from "react";
import { Avatar } from "../atoms/Avatar";

export const ContactIdentity = ({ name, phone, email, category }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
    <Avatar name={name} />
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <strong style={{ fontSize: "1rem", color: "#0f172a" }}>{name}</strong>
        <span
          style={{
            fontSize: "0.72rem",
            padding: "0.1rem 0.45rem",
            borderRadius: "999px",
            backgroundColor: category === "Work" ? "#dbeafe" : "#f1f5f9",
            color: category === "Work" ? "#1e40af" : "#475569",
            fontWeight: 600,
          }}
        >
          {category}
        </span>
      </div>
      <div
        style={{ fontSize: "0.9rem", color: "#334155", marginTop: "0.15rem" }}
      >
        {phone}
      </div>
      {email && (
        <div style={{ fontSize: "0.8rem", color: "#64748b" }}>{email}</div>
      )}
    </div>
  </div>
);
```

---

#### 5. Organisms (`src/components/organisms/`)

```js
// src/components/organisms/ContactForm.jsx
import React, { useState, useEffect } from "react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

const INITIAL_FORM = { name: "", phone: "", email: "", category: "Personal" };

export const ContactForm = ({ editingContact, onSubmit, onCancelEdit }) => {
  const [formData, setFormData] = useState(INITIAL_FORM);

  useEffect(() => {
    if (editingContact) {
      setFormData({
        name: editingContact.name,
        phone: editingContact.phone,
        email: editingContact.email || "",
        category: editingContact.category || "Personal",
      });
    } else {
      setFormData(INITIAL_FORM);
    }
  }, [editingContact]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!editingContact) setFormData(INITIAL_FORM);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        backgroundColor: "#fff",
        padding: "1.25rem",
        borderRadius: "8px",
        border: "1px solid #e2e8f0",
        display: "flex",
        flexDirection: "column",
        gap: "0.85rem",
      }}
    >
      <h2 style={{ fontSize: "1.1rem", margin: 0, color: "#0f172a" }}>
        {editingContact ? "Edit Contact" : "Add New Contact"}
      </h2>

      <Input
        id="name"
        name="name"
        label="Full Name"
        value={formData.name}
        onChange={handleChange}
        placeholder="e.g., Rohan Joshi"
        required
      />

      <Input
        id="phone"
        name="phone"
        type="tel"
        label="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        placeholder="e.g., +91 98765 43210"
        required
      />

      <Input
        id="email"
        name="email"
        type="email"
        label="Email Address"
        value={formData.email}
        onChange={handleChange}
        placeholder="rohan@example.com"
      />

      <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        <label
          htmlFor="category"
          style={{ fontSize: "0.825rem", fontWeight: 600, color: "#334155" }}
        >
          Category
        </label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          style={{
            padding: "0.5rem 0.75rem",
            borderRadius: "6px",
            border: "1px solid #cbd5e1",
            fontSize: "0.925rem",
          }}
        >
          <option value="Personal">Personal</option>
          <option value="Work">Work</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.25rem" }}>
        <Button type="submit" variant="primary">
          {editingContact ? "Save Changes" : "Create Contact"}
        </Button>
        {editingContact && (
          <Button type="button" variant="secondary" onClick={onCancelEdit}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};
```

```js
// src/components/organisms/ContactCard.jsx
import React from "react";
import { ContactIdentity } from "../molecules/ContactIdentity";
import { Button } from "../atoms/Button";

export const ContactCard = ({
  contact,
  onToggleFavorite,
  onEdit,
  onDelete,
}) => (
  <article
    style={{
      backgroundColor: "#fff",
      padding: "1rem 1.25rem",
      borderRadius: "8px",
      border: "1px solid #e2e8f0",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "1rem",
      flexWrap: "wrap",
    }}
  >
    <ContactIdentity
      name={contact.name}
      phone={contact.phone}
      email={contact.email}
      category={contact.category}
    />

    <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
      <Button
        variant="ghost"
        size="sm"
        ariaLabel={
          contact.isFavorite ? "Remove from favorites" : "Add to favorites"
        }
        onClick={() => onToggleFavorite(contact)}
      >
        {contact.isFavorite ? "★" : "☆"}
      </Button>
      <Button variant="secondary" size="sm" onClick={() => onEdit(contact)}>
        Edit
      </Button>
      <Button variant="danger" size="sm" onClick={() => onDelete(contact.id)}>
        Delete
      </Button>
    </div>
  </article>
);
```

---

#### 6. Template & Smart Page (`src/components/templates/ManagerTemplate.jsx` & `src/pages/ContactsPage.jsx`)

```js
// src/components/templates/ManagerTemplate.jsx
import React from "react";

export const ManagerTemplate = ({
  headerSlot,
  sidebarSlot,
  toolbarSlot,
  listSlot,
}) => (
  <div
    style={{
      minHeight: "100vh",
      backgroundColor: "#f8fafc",
      fontFamily: "system-ui, sans-serif",
    }}
  >
    <header
      style={{
        backgroundColor: "#0f172a",
        color: "#fff",
        padding: "1rem 2rem",
      }}
    >
      {headerSlot}
    </header>

    <main
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "2rem 1rem",
        display: "grid",
        gridTemplateColumns: "minmax(280px, 340px) 1fr",
        gap: "2rem",
        alignItems: "start",
      }}
    >
      <aside>{sidebarSlot}</aside>
      <section
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        {toolbarSlot}
        {listSlot}
      </section>
    </main>
  </div>
);
```

```js
// src/pages/ContactsPage.jsx
import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchContacts,
  addContact,
  updateContact,
  deleteContact,
  setEditingContact,
  setFilterCategory,
  clearError,
} from "../features/contacts/contactsSlice";
import { ManagerTemplate } from "../components/templates/ManagerTemplate";
import { ContactForm } from "../components/organisms/ContactForm";
import { ContactCard } from "../components/organisms/ContactCard";
import { SearchInput } from "../components/molecules/SearchInput";
import { Button } from "../components/atoms/Button";

export const ContactsPage = () => {
  const dispatch = useDispatch();
  const { items, status, error, editingContact, filterCategory } = useSelector(
    (state) => state.contacts,
  );
  const [searchTerm, setSearchTerm] = useState("");

  // Debounced server-side search via Redux Thunk
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchContacts(searchTerm));
    }, 250);
    return () => clearTimeout(timer);
  }, [dispatch, searchTerm]);

  // Client-side category filter
  const visibleContacts = useMemo(() => {
    if (filterCategory === "All") return items;
    if (filterCategory === "Favorites")
      return items.filter((c) => c.isFavorite);
    return items.filter((c) => c.category === filterCategory);
  }, [items, filterCategory]);

  const handleFormSubmit = (formData) => {
    if (editingContact) {
      dispatch(updateContact({ id: editingContact.id, updates: formData }));
    } else {
      dispatch(addContact(formData));
    }
  };

  const handleToggleFavorite = (contact) => {
    dispatch(
      updateContact({
        id: contact.id,
        updates: { isFavorite: !contact.isFavorite },
      }),
    );
  };

  return (
    <ManagerTemplate
      headerSlot={
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1 style={{ fontSize: "1.25rem", margin: 0 }}>
            Phone Contact Manager
          </h1>
          <span style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
            {items.length} Total Contacts
          </span>
        </div>
      }
      sidebarSlot={
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {error && (
            <div
              role="alert"
              style={{
                backgroundColor: "#fee2e2",
                color: "#991b1b",
                padding: "0.75rem",
                borderRadius: "6px",
                fontSize: "0.875rem",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>{error}</span>
              <button
                onClick={() => dispatch(clearError())}
                style={{
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                ×
              </button>
            </div>
          )}
          <ContactForm
            editingContact={editingContact}
            onSubmit={handleFormSubmit}
            onCancelEdit={() => dispatch(setEditingContact(null))}
          />
        </div>
      }
      toolbarSlot={
        <div
          style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
        >
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            onClear={() => setSearchTerm("")}
          />
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {["All", "Favorites", "Work", "Personal"].map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={filterCategory === cat ? "primary" : "secondary"}
                onClick={() => dispatch(setFilterCategory(cat))}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      }
      listSlot={
        status === "loading" && items.length === 0 ? (
          <p style={{ color: "#64748b" }}>Loading contacts...</p>
        ) : visibleContacts.length === 0 ? (
          <p
            style={{
              color: "#64748b",
              backgroundColor: "#fff",
              padding: "1.5rem",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            No contacts found.
          </p>
        ) : (
          visibleContacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onToggleFavorite={handleToggleFavorite}
              onEdit={(c) => dispatch(setEditingContact(c))}
              onDelete={(id) => dispatch(deleteContact(id))}
            />
          ))
        )
      }
    />
  );
};
```

#### 7. Entry Point (`src/App.jsx` & `src/main.jsx`)

```js
// src/App.jsx
import React from "react";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { ContactsPage } from "./pages/ContactsPage";

export default function App() {
  return (
    <Provider store={store}>
      <ContactsPage />
    </Provider>
  );
}
```

---

### How to Run Locally

1. **Start the Node/Express API:**

```bash
cd backend
npm install
npm start

```

1. **Start the React/Redux Frontend (in a second terminal):**

```bash
cd frontend
npm install
npm run dev

```

/**********************************\*\*\*\***********************************/
Here is an upgraded, full-featured **Google Contacts-style Manager** built with **Node.js + Express** and **React + Redux Toolkit**, still maintaining strict **Atomic Design** boundaries.

It includes:

- **List View & Grid View** toggle
- **Favorites** pinning & filtering
- **Rich Contact Profile Fields:** Profile Picture (URL or auto-generated Material avatar), Name, Multiple Phones, Multiple Emails, Work Info (Company, Job Title, Department), Physical Address, Important Dates (Birthday, Anniversary), Groups/Labels, Website, Relationship, Notes, and an interactive **Call History** log (log incoming/outgoing/missed calls directly from the profile card).
- **Profile Detail Drawer / Modal** + **Full Create/Edit Modal**.

---

### Part 1: Backend (`backend/server.js`)

Run `npm install express cors` in `backend/` with `"type": "module"` in `package.json`.

```javascript
import express from "express";
import cors from "cors";
import crypto from "crypto";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let contacts = [
  {
    id: crypto.randomUUID(),
    name: "Ananya Sharma",
    picture: "",
    phones: [
      { label: "Mobile", number: "+91 98201 55410" },
      { label: "Work", number: "+91 20 2745 8890" },
    ],
    emails: [
      { label: "Work", address: "ananya.sharma@techcorp.in" },
      { label: "Personal", address: "ananya.s@gmail.com" },
    ],
    workInfo: {
      company: "TechCorp India",
      jobTitle: "Principal Product Designer",
      department: "Design Systems",
    },
    address: "Baner Road, Pune, Maharashtra 411045",
    importantDates: [
      { label: "Birthday", date: "1993-08-14" },
      { label: "Work Anniversary", date: "2021-03-01" },
    ],
    groups: ["Work", "Design Team"],
    website: "https://ananyasharma.design",
    relationship: "Colleague",
    notes: "Leads the annual UI summit. Prefers WhatsApp for quick syncs.",
    isFavorite: true,
    callHistory: [
      {
        id: crypto.randomUUID(),
        type: "Outgoing",
        duration: "04m 18s",
        timestamp: "2026-12-13T15:30:00Z",
      },
      {
        id: crypto.randomUUID(),
        type: "Incoming",
        duration: "12m 05s",
        timestamp: "2026-12-10T11:15:00Z",
      },
    ],
  },
  {
    id: crypto.randomUUID(),
    name: "Vikram Kulkarni",
    picture: "",
    phones: [{ label: "Mobile", number: "+91 97654 32109" }],
    emails: [{ label: "Personal", address: "vikram.k@example.com" }],
    workInfo: {
      company: "FinEdge Solutions",
      jobTitle: "Backend Architect",
      department: "Core Platform",
    },
    address: "Kothrud, Pune, Maharashtra 411038",
    importantDates: [{ label: "Birthday", date: "1991-11-22" }],
    groups: ["Family & Friends", "College"],
    website: "https://github.com/vikramk",
    relationship: "Friend",
    notes: "Met during hackathon in 2018.",
    isFavorite: false,
    callHistory: [
      {
        id: crypto.randomUUID(),
        type: "Missed",
        duration: "00m 00s",
        timestamp: "2026-12-14T09:10:00Z",
      },
    ],
  },
];

// GET all contacts (search across name, phones, emails, company, groups)
app.get("/api/contacts", (req, res) => {
  const { q } = req.query;
  if (!q?.trim()) return res.json(contacts);

  const term = q.toLowerCase();
  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(term) ||
      c.phones.some((p) => p.number.toLowerCase().includes(term)) ||
      c.emails.some((e) => e.address.toLowerCase().includes(term)) ||
      c.workInfo?.company?.toLowerCase().includes(term) ||
      c.groups.some((g) => g.toLowerCase().includes(term)),
  );
  res.json(filtered);
});

// POST create contact
app.post("/api/contacts", (req, res) => {
  const { name, phones } = req.body;
  if (!name?.trim() || !phones?.length || !phones[0]?.number?.trim()) {
    return res
      .status(400)
      .json({ message: "Name and at least one phone number are required." });
  }

  const newContact = {
    id: crypto.randomUUID(),
    name: name.trim(),
    picture: req.body.picture || "",
    phones: req.body.phones || [],
    emails: req.body.emails || [],
    workInfo: req.body.workInfo || {
      company: "",
      jobTitle: "",
      department: "",
    },
    address: req.body.address || "",
    importantDates: req.body.importantDates || [],
    groups: req.body.groups || [],
    website: req.body.website || "",
    relationship: req.body.relationship || "",
    notes: req.body.notes || "",
    isFavorite: Boolean(req.body.isFavorite),
    callHistory: [],
  };

  contacts.unshift(newContact);
  res.status(201).json(newContact);
});

// PUT update contact
app.put("/api/contacts/:id", (req, res) => {
  const idx = contacts.findIndex((c) => c.id === req.params.id);
  if (idx === -1)
    return res.status(404).json({ message: "Contact not found." });

  contacts[idx] = { ...contacts[idx], ...req.body, id: req.params.id };
  res.json(contacts[idx]);
});

// POST log a call in call history
app.post("/api/contacts/:id/calls", (req, res) => {
  const contact = contacts.find((c) => c.id === req.params.id);
  if (!contact) return res.status(404).json({ message: "Contact not found." });

  const callEntry = {
    id: crypto.randomUUID(),
    type: req.body.type || "Outgoing", // 'Incoming' | 'Outgoing' | 'Missed'
    duration: req.body.duration || "01m 30s",
    timestamp: new Date().toISOString(),
  };

  contact.callHistory.unshift(callEntry);
  res.status(201).json(contact);
});

// DELETE contact
app.delete("/api/contacts/:id", (req, res) => {
  const exists = contacts.some((c) => c.id === req.params.id);
  if (!exists) return res.status(404).json({ message: "Contact not found." });

  contacts = contacts.filter((c) => c.id !== req.params.id);
  res.json({ id: req.params.id });
});

app.listen(PORT, () =>
  console.log(`Google Contacts API running on http://localhost:${PORT}`),
);
```

---

### Part 2: Redux State (`frontend/src/features/contacts/contactsSlice.js` & `store.js`)

```javascript
// src/features/contacts/contactsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000/api/contacts";

export const fetchContacts = createAsyncThunk(
  "contacts/fetch",
  async (q = "") => {
    const res = await fetch(
      q ? `${API_URL}?q=${encodeURIComponent(q)}` : API_URL,
    );
    return res.json();
  },
);

export const createContact = createAsyncThunk(
  "contacts/create",
  async (payload, { rejectWithValue }) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) return rejectWithValue(data.message);
    return data;
  },
);

export const updateContact = createAsyncThunk(
  "contacts/update",
  async ({ id, updates }, { rejectWithValue }) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    const data = await res.json();
    if (!res.ok) return rejectWithValue(data.message);
    return data;
  },
);

export const logCallHistory = createAsyncThunk(
  "contacts/logCall",
  async ({ id, callData }) => {
    const res = await fetch(`${API_URL}/${id}/calls`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(callData),
    });
    return res.json();
  },
);

export const deleteContact = createAsyncThunk("contacts/delete", async (id) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return id;
});

const contactsSlice = createSlice({
  name: "contacts",
  initialState: {
    items: [],
    status: "idle",
    error: null,
    viewMode: "list", // 'list' | 'grid'
    activeFilter: "all", // 'all' | 'favorites' | groupName
    selectedContactId: null, // Opens Profile Card Drawer
    formModalState: { open: false, contact: null }, // Create or Edit Modal
  },
  reducers: {
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },
    setActiveFilter: (state, action) => {
      state.activeFilter = action.payload;
    },
    selectContact: (state, action) => {
      state.selectedContactId = action.payload;
    },
    openFormModal: (state, action) => {
      state.formModalState = { open: true, contact: action.payload || null };
      state.error = null;
    },
    closeFormModal: (state) => {
      state.formModalState = { open: false, contact: null };
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(createContact.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.formModalState = { open: false, contact: null };
      })
      .addCase(createContact.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        const idx = state.items.findIndex((c) => c.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
        state.formModalState = { open: false, contact: null };
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(logCallHistory.fulfilled, (state, action) => {
        const idx = state.items.findIndex((c) => c.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c.id !== action.payload);
        if (state.selectedContactId === action.payload)
          state.selectedContactId = null;
      });
  },
});

export const {
  setViewMode,
  setActiveFilter,
  selectContact,
  openFormModal,
  closeFormModal,
} = contactsSlice.actions;

export default contactsSlice.reducer;
```

```javascript
// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import contactsReducer from "../features/contacts/contactsSlice";

export const store = configureStore({
  reducer: { contacts: contactsReducer },
});
```

---

### Part 3: Atoms (`src/components/atoms/`)

```js
// src/components/atoms/Avatar.jsx
import React from "react";

const COLORS = [
  "#1a73e8",
  "#d93025",
  "#188038",
  "#f29900",
  "#9334e6",
  "#007b83",
];

export const Avatar = ({ name = "", src, size = "md" }) => {
  const dim = size === "sm" ? 36 : size === "lg" ? 84 : 44;
  const initials =
    name
      .split(" ")
      .slice(0, 2)
      .map((n) => n[0]?.toUpperCase())
      .join("") || "?";
  const bg = COLORS[name.length % COLORS.length];

  return (
    <div
      style={{
        width: dim,
        height: dim,
        borderRadius: "50%",
        backgroundColor: bg,
        color: "#fff",
        fontWeight: 600,
        fontSize: size === "lg" ? "1.85rem" : "0.95rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        initials
      )}
    </div>
  );
};
```

```js
// src/components/atoms/Badge.jsx
import React from "react";

export const Badge = ({ children, variant = "default" }) => {
  const styles = {
    default: { bg: "#f1f3f4", color: "#3c4043" },
    primary: { bg: "#e8f0fe", color: "#1967d2" },
    success: { bg: "#e6f4ea", color: "#137333" },
    danger: { bg: "#fce8e6", color: "#c5221f" },
  }[variant];

  return (
    <span
      style={{
        display: "inline-block",
        padding: "0.15rem 0.55rem",
        borderRadius: "999px",
        fontSize: "0.75rem",
        fontWeight: 500,
        backgroundColor: styles.bg,
        color: styles.color,
      }}
    >
      {children}
    </span>
  );
};
```

```js
// src/components/atoms/Button.jsx
import React from "react";

export const Button = ({
  children,
  variant = "secondary", // 'primary' | 'secondary' | 'ghost' | 'danger'
  size = "md",
  type = "button",
  onClick,
  title,
}) => {
  const theme = {
    primary: { bg: "#1a73e8", color: "#fff", border: "none" },
    secondary: { bg: "#fff", color: "#1a73e8", border: "1px solid #dadce0" },
    ghost: { bg: "transparent", color: "#5f6368", border: "none" },
    danger: { bg: "#fce8e6", color: "#c5221f", border: "1px solid #f6aea9" },
  }[variant];

  return (
    <button
      type={type}
      title={title}
      onClick={onClick}
      style={{
        backgroundColor: theme.bg,
        color: theme.color,
        border: theme.border,
        padding: size === "sm" ? "0.35rem 0.7rem" : "0.55rem 1.15rem",
        fontSize: size === "sm" ? "0.8rem" : "0.875rem",
        borderRadius: "999px",
        fontWeight: 500,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: "0.35rem",
      }}
    >
      {children}
    </button>
  );
};
```

---

### Part 4: Molecules (`src/components/molecules/`)

```js
// src/components/molecules/InfoRow.jsx
import React from "react";

export const InfoRow = ({ label, value, subLabel, href }) => {
  if (!value) return null;
  return (
    <div
      style={{ display: "flex", flexDirection: "column", padding: "0.45rem 0" }}
    >
      <span style={{ fontSize: "0.75rem", color: "#5f6368" }}>
        {label} {subLabel && `• ${subLabel}`}
      </span>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          style={{
            color: "#1a73e8",
            fontSize: "0.9rem",
            textDecoration: "none",
          }}
        >
          {value}
        </a>
      ) : (
        <span style={{ color: "#202124", fontSize: "0.9rem" }}>{value}</span>
      )}
    </div>
  );
};
```

```js
// src/components/molecules/ViewToggle.jsx
import React from "react";
import { Button } from "../atoms/Button";

export const ViewToggle = ({ viewMode, onChange }) => (
  <div
    style={{
      display: "flex",
      gap: "0.35rem",
      backgroundColor: "#f1f3f4",
      padding: "0.25rem",
      borderRadius: "999px",
    }}
  >
    <Button
      size="sm"
      variant={viewMode === "list" ? "primary" : "ghost"}
      onClick={() => onChange("list")}
    >
      ☰ List
    </Button>
    <Button
      size="sm"
      variant={viewMode === "grid" ? "primary" : "ghost"}
      onClick={() => onChange("grid")}
    >
      ⊞ Grid
    </Button>
  </div>
);
```

---

### Part 5: Organisms (`src/components/organisms/`)

#### 1. `ContactItem.jsx` (Renders either a List Row or a Grid Card)

```js
import React from "react";
import { Avatar } from "../atoms/Avatar";
import { Badge } from "../atoms/Badge";
import { Button } from "../atoms/Button";

export const ContactItem = ({
  contact,
  viewMode,
  onSelect,
  onToggleFavorite,
  onEdit,
  onDelete,
}) => {
  const primaryPhone = contact.phones?.[0]?.number || "No phone";
  const primaryEmail = contact.emails?.[0]?.address || "";
  const jobSummary = [contact.workInfo?.jobTitle, contact.workInfo?.company]
    .filter(Boolean)
    .join(" • ");

  if (viewMode === "grid") {
    return (
      <div
        onClick={() => onSelect(contact.id)}
        style={{
          backgroundColor: "#fff",
          border: "1px solid #dadce0",
          borderRadius: "12px",
          padding: "1.25rem",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "0.85rem",
          transition: "box-shadow 0.15s",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <Avatar name={contact.name} src={contact.picture} size="md" />
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ display: "flex", gap: "0.2rem" }}
          >
            <Button
              size="sm"
              variant="ghost"
              title="Favorite"
              onClick={() => onToggleFavorite(contact)}
            >
              {contact.isFavorite ? "★" : "☆"}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => onEdit(contact)}>
              ✎
            </Button>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "#202124" }}>
            {contact.name}
          </div>
          {jobSummary && (
            <div
              style={{
                fontSize: "0.8rem",
                color: "#5f6368",
                marginTop: "0.15rem",
              }}
            >
              {jobSummary}
            </div>
          )}
        </div>

        <div style={{ fontSize: "0.85rem", color: "#3c4043" }}>
          <div>{primaryPhone}</div>
          {primaryEmail && (
            <div style={{ color: "#5f6368", fontSize: "0.8rem" }}>
              {primaryEmail}
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
          {contact.groups?.map((g) => (
            <Badge key={g} variant="primary">
              {g}
            </Badge>
          ))}
        </div>
      </div>
    );
  }

  // LIST VIEW ROW (Google Contacts Table Row Style)
  return (
    <div
      onClick={() => onSelect(contact.id)}
      style={{
        display: "grid",
        gridTemplateColumns: "2fr 1.5fr 1.5fr 1.5fr auto",
        alignItems: "center",
        gap: "1rem",
        padding: "0.75rem 1rem",
        backgroundColor: "#fff",
        borderBottom: "1px solid #f1f3f4",
        cursor: "pointer",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
        <Avatar name={contact.name} src={contact.picture} size="sm" />
        <div>
          <div
            style={{ fontWeight: 500, color: "#202124", fontSize: "0.925rem" }}
          >
            {contact.name}
          </div>
          {contact.relationship && (
            <span style={{ fontSize: "0.75rem", color: "#5f6368" }}>
              {contact.relationship}
            </span>
          )}
        </div>
      </div>

      <div style={{ fontSize: "0.875rem", color: "#3c4043" }}>
        {primaryEmail || "—"}
      </div>
      <div style={{ fontSize: "0.875rem", color: "#3c4043" }}>
        {primaryPhone}
      </div>
      <div style={{ fontSize: "0.85rem", color: "#5f6368" }}>
        {jobSummary || "—"}
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{ display: "flex", gap: "0.25rem" }}
      >
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onToggleFavorite(contact)}
        >
          {contact.isFavorite ? "★" : "☆"}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => onEdit(contact)}>
          Edit
        </Button>
        <Button size="sm" variant="ghost" onClick={() => onDelete(contact.id)}>
          🗑
        </Button>
      </div>
    </div>
  );
};
```

#### 2. `ContactProfileDrawer.jsx` (Full Profile Card with Picture, Work, Dates, Groups, Website, Notes & Call History)

```js
import React, { useState } from "react";
import { Avatar } from "../atoms/Avatar";
import { Badge } from "../atoms/Badge";
import { Button } from "../atoms/Button";
import { InfoRow } from "../molecules/InfoRow";

export const ContactProfileDrawer = ({
  contact,
  onClose,
  onEdit,
  onDelete,
  onToggleFavorite,
  onLogCall,
}) => {
  const [callType, setCallType] = useState("Outgoing");
  const [duration, setDuration] = useState("02m 15s");

  if (!contact) return null;

  const handleAddCall = (e) => {
    e.preventDefault();
    onLogCall(contact.id, { type: callType, duration });
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "100%",
        maxWidth: "460px",
        height: "100vh",
        backgroundColor: "#fff",
        boxShadow: "-4px 0 24px rgba(0,0,0,0.12)",
        zIndex: 50,
        overflowY: "auto",
        padding: "1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
      }}
    >
      {/* Top Action Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Button variant="ghost" size="sm" onClick={onClose}>
          ✕ Close
        </Button>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleFavorite(contact)}
          >
            {contact.isFavorite ? "★ Starred" : "☆ Star"}
          </Button>
          <Button variant="primary" size="sm" onClick={() => onEdit(contact)}>
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(contact.id)}
          >
            Delete
          </Button>
        </div>
      </div>

      {/* Header Profile Card */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1.25rem",
          paddingBottom: "1rem",
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        <Avatar name={contact.name} src={contact.picture} size="lg" />
        <div>
          <h2 style={{ margin: 0, fontSize: "1.4rem", color: "#202124" }}>
            {contact.name}
          </h2>
          {(contact.workInfo?.jobTitle || contact.workInfo?.company) && (
            <p
              style={{
                margin: "0.2rem 0",
                color: "#5f6368",
                fontSize: "0.9rem",
              }}
            >
              {[
                contact.workInfo.jobTitle,
                contact.workInfo.department,
                contact.workInfo.company,
              ]
                .filter(Boolean)
                .join(" • ")}
            </p>
          )}
          <div
            style={{
              display: "flex",
              gap: "0.4rem",
              flexWrap: "wrap",
              marginTop: "0.5rem",
            }}
          >
            {contact.groups?.map((g) => (
              <Badge key={g} variant="primary">
                {g}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Details Card */}
      <div
        style={{
          backgroundColor: "#f8f9fa",
          borderRadius: "12px",
          padding: "1rem",
        }}
      >
        <h3
          style={{
            margin: "0 0 0.5rem 0",
            fontSize: "0.95rem",
            color: "#202124",
          }}
        >
          Contact Details
        </h3>
        {contact.phones?.map((p, idx) => (
          <InfoRow
            key={idx}
            label="Phone"
            subLabel={p.label}
            value={p.number}
            href={`tel:${p.number}`}
          />
        ))}
        {contact.emails?.map((e, idx) => (
          <InfoRow
            key={idx}
            label="Email"
            subLabel={e.label}
            value={e.address}
            href={`mailto:${e.address}`}
          />
        ))}
        <InfoRow label="Address" value={contact.address} />
        <InfoRow
          label="Website"
          value={contact.website}
          href={contact.website}
        />
        <InfoRow label="Relationship" value={contact.relationship} />
      </div>

      {/* Important Dates */}
      {contact.importantDates?.length > 0 && (
        <div
          style={{
            backgroundColor: "#f8f9fa",
            borderRadius: "12px",
            padding: "1rem",
          }}
        >
          <h3
            style={{
              margin: "0 0 0.5rem 0",
              fontSize: "0.95rem",
              color: "#202124",
            }}
          >
            Important Dates
          </h3>
          {contact.importantDates.map((d, idx) => (
            <InfoRow key={idx} label={d.label} value={d.date} />
          ))}
        </div>
      )}

      {/* Notes */}
      {contact.notes && (
        <div
          style={{
            backgroundColor: "#f8f9fa",
            borderRadius: "12px",
            padding: "1rem",
          }}
        >
          <h3
            style={{
              margin: "0 0 0.35rem 0",
              fontSize: "0.95rem",
              color: "#202124",
            }}
          >
            Notes
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: "0.875rem",
              color: "#3c4043",
              whiteSpace: "pre-wrap",
            }}
          >
            {contact.notes}
          </p>
        </div>
      )}

      {/* Call History Section */}
      <div
        style={{
          backgroundColor: "#f8f9fa",
          borderRadius: "12px",
          padding: "1rem",
        }}
      >
        <h3
          style={{
            margin: "0 0 0.75rem 0",
            fontSize: "0.95rem",
            color: "#202124",
          }}
        >
          Call History ({contact.callHistory?.length || 0})
        </h3>

        <form
          onSubmit={handleAddCall}
          style={{ display: "flex", gap: "0.4rem", marginBottom: "0.85rem" }}
        >
          <select
            value={callType}
            onChange={(e) => setCallType(e.target.value)}
            style={{
              padding: "0.35rem",
              borderRadius: "6px",
              border: "1px solid #dadce0",
              fontSize: "0.8rem",
            }}
          >
            <option value="Outgoing">↗ Outgoing</option>
            <option value="Incoming">↙ Incoming</option>
            <option value="Missed">✕ Missed</option>
          </select>
          <input
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Duration"
            style={{
              width: "85px",
              padding: "0.35rem",
              borderRadius: "6px",
              border: "1px solid #dadce0",
              fontSize: "0.8rem",
            }}
          />
          <Button type="submit" size="sm" variant="secondary">
            + Log Call
          </Button>
        </form>

        <div
          style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
        >
          {contact.callHistory?.length === 0 ? (
            <span style={{ fontSize: "0.8rem", color: "#5f6368" }}>
              No calls recorded yet.
            </span>
          ) : (
            contact.callHistory.map((call) => (
              <div
                key={call.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: "#fff",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "8px",
                  fontSize: "0.825rem",
                }}
              >
                <div>
                  <Badge
                    variant={
                      call.type === "Missed"
                        ? "danger"
                        : call.type === "Incoming"
                          ? "success"
                          : "primary"
                    }
                  >
                    {call.type}
                  </Badge>
                  <span style={{ marginLeft: "0.5rem", color: "#5f6368" }}>
                    {call.duration}
                  </span>
                </div>
                <span style={{ fontSize: "0.75rem", color: "#5f6368" }}>
                  {new Date(call.timestamp).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
```

#### 3. `ContactFormModal.jsx` (Full Create & Edit Modal for All Fields)

```js
import React, { useState, useEffect } from "react";
import { Button } from "../atoms/Button";

const EMPTY_CONTACT = {
  name: "",
  picture: "",
  phones: [{ label: "Mobile", number: "" }],
  emails: [{ label: "Personal", address: "" }],
  workInfo: { company: "", jobTitle: "", department: "" },
  address: "",
  importantDates: [{ label: "Birthday", date: "" }],
  groupsInput: "",
  website: "",
  relationship: "",
  notes: "",
  isFavorite: false,
};

export const ContactFormModal = ({
  isOpen,
  initialContact,
  error,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState(EMPTY_CONTACT);

  useEffect(() => {
    if (initialContact) {
      setForm({
        ...EMPTY_CONTACT,
        ...initialContact,
        phones: initialContact.phones?.length
          ? initialContact.phones
          : [{ label: "Mobile", number: "" }],
        emails: initialContact.emails?.length
          ? initialContact.emails
          : [{ label: "Personal", address: "" }],
        importantDates: initialContact.importantDates?.length
          ? initialContact.importantDates
          : [{ label: "Birthday", date: "" }],
        groupsInput: (initialContact.groups || []).join(", "),
      });
    } else {
      setForm(EMPTY_CONTACT);
    }
  }, [initialContact, isOpen]);

  if (!isOpen) return null;

  const updateArrayItem = (field, idx, key, val) => {
    const copy = form[field].map((item, i) =>
      i === idx ? { ...item, [key]: val } : item,
    );
    setForm({ ...form, [field]: copy });
  };

  const addArrayItem = (field, template) => {
    setForm({ ...form, [field]: [...form[field], template] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      phones: form.phones.filter((p) => p.number.trim()),
      emails: form.emails.filter((em) => em.address.trim()),
      importantDates: form.importantDates.filter((d) => d.date.trim()),
      groups: form.groupsInput
        .split(",")
        .map((g) => g.trim())
        .filter(Boolean),
    };
    delete payload.groupsInput;
    onSave(payload);
  };

  const inputStyle = {
    width: "100%",
    padding: "0.5rem 0.7rem",
    borderRadius: "6px",
    border: "1px solid #dadce0",
    fontSize: "0.875rem",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.45)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 60,
        padding: "1rem",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#fff",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "620px",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "1.25rem" }}>
            {initialContact ? "Edit Contact" : "Create New Contact"}
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            ✕
          </Button>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: "#fce8e6",
              color: "#c5221f",
              padding: "0.6rem",
              borderRadius: "8px",
              fontSize: "0.85rem",
            }}
          >
            {error}
          </div>
        )}

        {/* Basic Info */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0.75rem",
          }}
        >
          <div>
            <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              Full Name *
            </label>
            <input
              required
              style={inputStyle}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              Profile Picture URL
            </label>
            <input
              placeholder="https://..."
              style={inputStyle}
              value={form.picture}
              onChange={(e) => setForm({ ...form, picture: e.target.value })}
            />
          </div>
        </div>

        {/* Phones */}
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "0.3rem",
            }}
          >
            <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              Phone Numbers *
            </label>
            <button
              type="button"
              onClick={() =>
                addArrayItem("phones", { label: "Work", number: "" })
              }
              style={{
                border: "none",
                background: "none",
                color: "#1a73e8",
                cursor: "pointer",
                fontSize: "0.75rem",
              }}
            >
              + Add Phone
            </button>
          </div>
          {form.phones.map((p, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: "0.5rem",
                marginBottom: "0.4rem",
              }}
            >
              <input
                style={inputStyle}
                value={p.label}
                onChange={(e) =>
                  updateArrayItem("phones", i, "label", e.target.value)
                }
                placeholder="Label"
              />
              <input
                required={i === 0}
                style={inputStyle}
                value={p.number}
                onChange={(e) =>
                  updateArrayItem("phones", i, "number", e.target.value)
                }
                placeholder="+91 ..."
              />
            </div>
          ))}
        </div>

        {/* Emails */}
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "0.3rem",
            }}
          >
            <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              Email Addresses
            </label>
            <button
              type="button"
              onClick={() =>
                addArrayItem("emails", { label: "Work", address: "" })
              }
              style={{
                border: "none",
                background: "none",
                color: "#1a73e8",
                cursor: "pointer",
                fontSize: "0.75rem",
              }}
            >
              + Add Email
            </button>
          </div>
          {form.emails.map((em, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: "0.5rem",
                marginBottom: "0.4rem",
              }}
            >
              <input
                style={inputStyle}
                value={em.label}
                onChange={(e) =>
                  updateArrayItem("emails", i, "label", e.target.value)
                }
                placeholder="Label"
              />
              <input
                type="email"
                style={inputStyle}
                value={em.address}
                onChange={(e) =>
                  updateArrayItem("emails", i, "address", e.target.value)
                }
                placeholder="name@domain.com"
              />
            </div>
          ))}
        </div>

        {/* Work Info */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "0.5rem",
          }}
        >
          <div>
            <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              Company
            </label>
            <input
              style={inputStyle}
              value={form.workInfo.company}
              onChange={(e) =>
                setForm({
                  ...form,
                  workInfo: { ...form.workInfo, company: e.target.value },
                })
              }
            />
          </div>
          <div>
            <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              Job Title
            </label>
            <input
              style={inputStyle}
              value={form.workInfo.jobTitle}
              onChange={(e) =>
                setForm({
                  ...form,
                  workInfo: { ...form.workInfo, jobTitle: e.target.value },
                })
              }
            />
          </div>
          <div>
            <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              Department
            </label>
            <input
              style={inputStyle}
              value={form.workInfo.department}
              onChange={(e) =>
                setForm({
                  ...form,
                  workInfo: { ...form.workInfo, department: e.target.value },
                })
              }
            />
          </div>
        </div>

        {/* Address, Website, Relationship */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0.75rem",
          }}
        >
          <div>
            <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              Website
            </label>
            <input
              style={inputStyle}
              placeholder="https://..."
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>
          <div>
            <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              Relationship
            </label>
            <input
              style={inputStyle}
              placeholder="Colleague, Sibling, Manager..."
              value={form.relationship}
              onChange={(e) =>
                setForm({ ...form, relationship: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
            Physical Address
          </label>
          <input
            style={inputStyle}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>

        {/* Important Dates */}
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "0.3rem",
            }}
          >
            <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              Important Dates
            </label>
            <button
              type="button"
              onClick={() =>
                addArrayItem("importantDates", {
                  label: "Anniversary",
                  date: "",
                })
              }
              style={{
                border: "none",
                background: "none",
                color: "#1a73e8",
                cursor: "pointer",
                fontSize: "0.75rem",
              }}
            >
              + Add Date
            </button>
          </div>
          {form.importantDates.map((d, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "140px 1fr",
                gap: "0.5rem",
                marginBottom: "0.4rem",
              }}
            >
              <input
                style={inputStyle}
                value={d.label}
                onChange={(e) =>
                  updateArrayItem("importantDates", i, "label", e.target.value)
                }
                placeholder="Birthday / Anniversary"
              />
              <input
                type="date"
                style={inputStyle}
                value={d.date}
                onChange={(e) =>
                  updateArrayItem("importantDates", i, "date", e.target.value)
                }
              />
            </div>
          ))}
        </div>

        {/* Groups & Notes */}
        <div>
          <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>
            Groups / Labels (comma-separated)
          </label>
          <input
            style={inputStyle}
            placeholder="Work, Family, VIP"
            value={form.groupsInput}
            onChange={(e) => setForm({ ...form, groupsInput: e.target.value })}
          />
        </div>

        <div>
          <label style={{ fontSize: "0.75rem", fontWeight: 600 }}>Notes</label>
          <textarea
            rows={3}
            style={inputStyle}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </div>

        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.875rem",
          }}
        >
          <input
            type="checkbox"
            checked={form.isFavorite}
            onChange={(e) => setForm({ ...form, isFavorite: e.target.checked })}
          />
          Add to Favorites
        </label>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "0.6rem",
            marginTop: "0.5rem",
          }}
        >
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save Contact
          </Button>
        </div>
      </form>
    </div>
  );
};
```

---

### Part 6: Google Contacts Layout Page (`frontend/src/pages/GoogleContactsPage.jsx` & `App.jsx`)

```js
// src/pages/GoogleContactsPage.jsx
import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchContacts,
  createContact,
  updateContact,
  deleteContact,
  logCallHistory,
  setViewMode,
  setActiveFilter,
  selectContact,
  openFormModal,
  closeFormModal,
} from "../features/contacts/contactsSlice";
import { Button } from "../components/atoms/Button";
import { ViewToggle } from "../components/molecules/ViewToggle";
import { ContactItem } from "../components/organisms/ContactItem";
import { ContactProfileDrawer } from "../components/organisms/ContactProfileDrawer";
import { ContactFormModal } from "../components/organisms/ContactFormModal";

export const GoogleContactsPage = () => {
  const dispatch = useDispatch();
  const {
    items,
    status,
    error,
    viewMode,
    activeFilter,
    selectedContactId,
    formModalState,
  } = useSelector((state) => state.contacts);

  const [search, setSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => dispatch(fetchContacts(search)), 200);
    return () => clearTimeout(t);
  }, [dispatch, search]);

  // Dynamically extract unique groups from all contacts
  const allGroups = useMemo(() => {
    const set = new Set();
    items.forEach((c) => c.groups?.forEach((g) => set.add(g)));
    return Array.from(set);
  }, [items]);

  const filteredContacts = useMemo(() => {
    if (activeFilter === "all") return items;
    if (activeFilter === "favorites") return items.filter((c) => c.isFavorite);
    return items.filter((c) => c.groups?.includes(activeFilter));
  }, [items, activeFilter]);

  const selectedContact = useMemo(
    () => items.find((c) => c.id === selectedContactId) || null,
    [items, selectedContactId],
  );

  const handleSave = (payload) => {
    if (formModalState.contact) {
      dispatch(
        updateContact({ id: formModalState.contact.id, updates: payload }),
      );
    } else {
      dispatch(createContact(payload));
    }
  };

  const handleToggleFavorite = (contact) => {
    dispatch(
      updateContact({
        id: contact.id,
        updates: { isFavorite: !contact.isFavorite },
      }),
    );
  };

  const navItemStyle = (active) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.6rem 1rem",
    borderRadius: "0 999px 999px 0",
    backgroundColor: active ? "#e8f0fe" : "transparent",
    color: active ? "#1967d2" : "#3c4043",
    fontWeight: active ? 600 : 500,
    fontSize: "0.875rem",
    cursor: "pointer",
    border: "none",
    width: "100%",
    textAlign: "left",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#fff",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top Google-style Search Header */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.75rem 1.5rem",
          borderBottom: "1px solid #e0e0e0",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span
            style={{ fontSize: "1.35rem", fontWeight: 600, color: "#1a73e8" }}
          >
            Contacts
          </span>
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search contacts, companies, or groups..."
          style={{
            flex: 1,
            maxWidth: "640px",
            backgroundColor: "#f1f3f4",
            border: "none",
            borderRadius: "8px",
            padding: "0.65rem 1rem",
            fontSize: "0.95rem",
            outline: "none",
          }}
        />

        <ViewToggle
          viewMode={viewMode}
          onChange={(mode) => dispatch(setViewMode(mode))}
        />
      </header>

      {/* Main Two-Column Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "250px 1fr",
          minHeight: "calc(100vh - 65px)",
        }}
      >
        {/* Left Navigation Sidebar */}
        <aside
          style={{
            padding: "1rem 1rem 1rem 0",
            borderRight: "1px solid #f1f3f4",
          }}
        >
          <div style={{ paddingLeft: "1rem", marginBottom: "1.25rem" }}>
            <Button
              variant="primary"
              onClick={() => dispatch(openFormModal(null))}
            >
              + Create contact
            </Button>
          </div>

          <button
            style={navItemStyle(activeFilter === "all")}
            onClick={() => dispatch(setActiveFilter("all"))}
          >
            <span>Contacts</span>
            <span>{items.length}</span>
          </button>

          <button
            style={navItemStyle(activeFilter === "favorites")}
            onClick={() => dispatch(setActiveFilter("favorites"))}
          >
            <span>★ Favorites</span>
            <span>{items.filter((c) => c.isFavorite).length}</span>
          </button>

          <div
            style={{
              padding: "1.25rem 1rem 0.4rem",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "#5f6368",
              textTransform: "uppercase",
            }}
          >
            Labels / Groups
          </div>

          {allGroups.map((group) => (
            <button
              key={group}
              style={navItemStyle(activeFilter === group)}
              onClick={() => dispatch(setActiveFilter(group))}
            >
              <span>🏷 {group}</span>
            </button>
          ))}
        </aside>

        {/* Main Content Canvas */}
        <main style={{ padding: "1.25rem 2rem" }}>
          <div
            style={{
              marginBottom: "1rem",
              fontSize: "0.8rem",
              fontWeight: 600,
              color: "#5f6368",
              textTransform: "uppercase",
            }}
          >
            {activeFilter === "all" ? "All Contacts" : activeFilter} (
            {filteredContacts.length})
          </div>

          {status === "loading" && items.length === 0 ? (
            <p style={{ color: "#5f6368" }}>Loading contacts...</p>
          ) : filteredContacts.length === 0 ? (
            <p style={{ color: "#5f6368" }}>No contacts match this view.</p>
          ) : viewMode === "grid" ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "1rem",
              }}
            >
              {filteredContacts.map((c) => (
                <ContactItem
                  key={c.id}
                  contact={c}
                  viewMode="grid"
                  onSelect={(id) => dispatch(selectContact(id))}
                  onToggleFavorite={handleToggleFavorite}
                  onEdit={(contact) => dispatch(openFormModal(contact))}
                  onDelete={(id) => dispatch(deleteContact(id))}
                />
              ))}
            </div>
          ) : (
            <div
              style={{
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1.5fr 1.5fr 1.5fr auto",
                  padding: "0.65rem 1rem",
                  backgroundColor: "#f8f9fa",
                  borderBottom: "1px solid #e0e0e0",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "#5f6368",
                }}
              >
                <span>Name</span>
                <span>Email</span>
                <span>Phone number</span>
                <span>Job title & company</span>
                <span>Actions</span>
              </div>
              {filteredContacts.map((c) => (
                <ContactItem
                  key={c.id}
                  contact={c}
                  viewMode="list"
                  onSelect={(id) => dispatch(selectContact(id))}
                  onToggleFavorite={handleToggleFavorite}
                  onEdit={(contact) => dispatch(openFormModal(contact))}
                  onDelete={(id) => dispatch(deleteContact(id))}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Slide-Over Contact Profile Card Drawer */}
      <ContactProfileDrawer
        contact={selectedContact}
        onClose={() => dispatch(selectContact(null))}
        onEdit={(c) => dispatch(openFormModal(c))}
        onDelete={(id) => dispatch(deleteContact(id))}
        onToggleFavorite={handleToggleFavorite}
        onLogCall={(id, callData) => dispatch(logCallHistory({ id, callData }))}
      />

      {/* Create / Edit Modal */}
      <ContactFormModal
        isOpen={formModalState.open}
        initialContact={formModalState.contact}
        error={error}
        onClose={() => dispatch(closeFormModal())}
        onSave={handleSave}
      />
    </div>
  );
};
```

```js
// src/App.jsx
import React from "react";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { GoogleContactsPage } from "./pages/GoogleContactsPage";

export default function App() {
  return (
    <Provider store={store}>
      <GoogleContactsPage />
    </Provider>
  );
}
```
