# GreatFrontEnd 371 Solutions — Batch 8 (Questions 141–160)

This file covers questions **141 to 160** with their title, question description, input/output examples, and JavaScript / React implementations.

---

## 141. Modal Dialog III

**Meta:** Premium · UI coding · Medium

### Question Description

Build a moderately accessible modal dialog component that supports common ways to close the dialog: Close button, pressing `Escape`, and clicking the backdrop overlay.

### Input / Output

- **Input:** `{ open, title, onClose, children }`
- **Output:** Accessible React modal dialog that closes on Escape, backdrop click, or button click.

### Solution (React)

```js
import { useEffect, useId } from "react";
import { createPortal } from "react-dom";

export function ModalDialogIII({ open, title, onClose, children }) {
  const titleId = useId();
  const bodyId = useId();

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "grid",
        placeItems: "center",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          minWidth: 320,
        }}
      >
        <h2 id={titleId}>{title}</h2>
        <div id={bodyId}>{children}</div>
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body,
  );
}
```

---

## 142. Modal Dialog IV

**Meta:** Premium · UI coding · Hard

### Question Description

Build a fully accessible modal dialog component that supports focus trapping (`Tab` / `Shift+Tab`), restores focus to the trigger element on close, closes on `Escape`/backdrop click, and locks background scrolling.

### Input / Output

- **Input:** `{ open, title, onClose, children }`
- **Output:** Fully accessible React modal dialog.

### Solution (React)

```js
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ModalDialogIV({ open, title, onClose, children }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll(FOCUSABLE);
    if (focusables && focusables.length > 0) focusables[0].focus();
    else dialog?.focus();

    function onKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialog) {
        const els = Array.from(dialog.querySelectorAll(FOCUSABLE));
        if (els.length === 0) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      triggerRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "grid",
        placeItems: "center",
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          minWidth: 320,
        }}
      >
        <h2 id={titleId}>{title}</h2>
        <div>{children}</div>
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body,
  );
}
```

---

## 143. Data Table

**Meta:** Free · UI coding · Medium

### Question Description

Build a user data table component with pagination controls (items per page selector, Previous/Next buttons, and page indicator).

### Input / Output

- **Input:** `users: Array<{ id, name, age, occupation }>`
- **Output:** Paginated React table component.

### Solution (React)

```js
import { useState } from "react";

export function DataTable({ users }) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const totalPages = Math.max(1, Math.ceil(users.length / pageSize));
  const start = (page - 1) * pageSize;
  const pageUsers = users.slice(start, start + pageSize);

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Occupation</th>
          </tr>
        </thead>
        <tbody>
          {pageUsers.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.age}</td>
              <td>{u.occupation}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(1);
          }}
        >
          {[5, 10, 20].map((size) => (
            <option key={size} value={size}>
              Show {size}
            </option>
          ))}
        </select>
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
```

---

## 144. Data Table II

**Meta:** Premium · UI coding · Medium

### Question Description

Build a user data table with ascending/descending column sorting features.

### Input / Output

- **Input:** `users: Array<{ id, name, age, occupation }>`
- **Output:** Sortable React table component.

### Solution (React)

```js
import { useMemo, useState } from "react";

const COLUMNS = [
  { key: "id", label: "ID" },
  { key: "name", label: "Name" },
  { key: "age", label: "Age" },
  { key: "occupation", label: "Occupation" },
];

export function DataTableII({ users }) {
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState("asc");

  function toggleSort(key) {
    if (sortField !== key) {
      setSortField(key);
      setSortDir("asc");
    } else {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    }
  }

  const sorted = useMemo(() => {
    if (!sortField) return users;
    return [...users].sort((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      const cmp =
        typeof av === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [users, sortField, sortDir]);

  return (
    <table>
      <thead>
        <tr>
          {COLUMNS.map(({ key, label }) => (
            <th key={key}>
              <button onClick={() => toggleSort(key)}>
                {label}{" "}
                {sortField === key ? (sortDir === "asc" ? "▲" : "▼") : ""}
              </button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map((u) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td>{u.age}</td>
            <td>{u.occupation}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

---

## 145. Data Table III

**Meta:** Premium · UI coding · Hard

### Question Description

Build a generalized data table accepting `rows` and `columns` config, supporting both pagination and sorting features.

### Input / Output

- **Input:** `{ rows, columns: Array<{ key, label, render? }> }`
- **Output:** Reusable sortable and paginated React data table.

### Solution (React)

```js
import { useMemo, useState } from "react";

export function DataTableIII({ rows, columns, defaultPageSize = 5 }) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [sort, setSort] = useState({ key: null, dir: "asc" });

  const sortedRows = useMemo(() => {
    if (!sort.key) return rows;
    return [...rows].sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      const cmp =
        typeof av === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sort.dir === "asc" ? cmp : -cmp;
    });
  }, [rows, sort]);

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const visibleRows = sortedRows.slice((page - 1) * pageSize, page * pageSize);

  function handleSort(key) {
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" },
    );
    setPage(1);
  }

  return (
    <div>
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>
                <button onClick={() => handleSort(col.key)}>
                  {col.label}{" "}
                  {sort.key === col.key ? (sort.dir === "asc" ? "▲" : "▼") : ""}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibleRows.map((row, idx) => (
            <tr key={row.id ?? idx}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(1);
          }}
        >
          {[5, 10, 20].map((s) => (
            <option key={s} value={s}>
              {s} / page
            </option>
          ))}
        </select>
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        <span>
          {page} / {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
```

---

## 146. Users Database

**Meta:** Premium · UI coding · Medium

### Question Description

Build a CRUD UI to filter, create, update, and delete users (inspired by the 7GUIs CRUD benchmark).

### Input / Output

- **Input:** `initialUsers: Array<{ id, first, last }>`
- **Output:** Interactive React CRUD widget.

### Solution (React)

```js
import { useState } from "react";

export function UsersDatabase({ initialUsers = [] }) {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");

  const filtered = users.filter((u) =>
    `${u.first} ${u.last}`.toLowerCase().includes(search.toLowerCase()),
  );

  function handleSelect(u) {
    setSelectedId(u.id);
    setFirst(u.first);
    setLast(u.last);
  }

  function handleCreate() {
    if (!first.trim() || !last.trim()) return;
    setUsers((prev) => [
      ...prev,
      { id: Date.now(), first: first.trim(), last: last.trim() },
    ]);
    setFirst("");
    setLast("");
  }

  function handleUpdate() {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === selectedId
          ? { ...u, first: first.trim(), last: last.trim() }
          : u,
      ),
    );
  }

  function handleDelete() {
    setUsers((prev) => prev.filter((u) => u.id !== selectedId));
    setSelectedId(null);
    setFirst("");
    setLast("");
  }

  return (
    <div>
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {filtered.map((u) => (
          <li key={u.id}>
            <button
              onClick={() => handleSelect(u)}
              style={{ fontWeight: u.id === selectedId ? "bold" : "normal" }}
            >
              {u.first} {u.last}
            </button>
          </li>
        ))}
      </ul>
      <input
        placeholder="First Name"
        value={first}
        onChange={(e) => setFirst(e.target.value)}
      />
      <input
        placeholder="Last Name"
        value={last}
        onChange={(e) => setLast(e.target.value)}
      />
      <button onClick={handleCreate}>Create</button>
      <button disabled={!selectedId} onClick={handleUpdate}>
        Update
      </button>
      <button disabled={!selectedId} onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
}
```

---

## 147. Selectable Cells

**Meta:** Premium · UI coding · Hard

### Question Description

Build an `M x N` grid interface where users can click and drag to select a rectangular region of cells.

### Input / Output

- **Input:** `{ rows = 10, cols = 10 }`
- **Output:** Interactive drag-selectable React grid.

### Solution (React)

```js
import { useState } from "react";

export function SelectableCells({ rows = 10, cols = 10 }) {
  const [isDragging, setIsDragging] = useState(false);
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);

  function isSelected(r, c) {
    if (!start || !end) return false;
    const minR = Math.min(start.r, end.r);
    const maxR = Math.max(start.r, end.r);
    const minC = Math.min(start.c, end.c);
    const maxC = Math.max(start.c, end.c);
    return r >= minR && r <= maxR && c >= minC && c <= maxC;
  }

  return (
    <div
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      style={{
        display: "inline-grid",
        gridTemplateColumns: `repeat(${cols}, 32px)`,
        userSelect: "none",
      }}
    >
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <div
            key={`${r}-${c}`}
            onMouseDown={() => {
              setIsDragging(true);
              setStart({ r, c });
              setEnd({ r, c });
            }}
            onMouseEnter={() => {
              if (isDragging) setEnd({ r, c });
            }}
            style={{
              width: 32,
              height: 32,
              border: "1px solid #ccc",
              background: isSelected(r, c) ? "#93c5fd" : "#fff",
            }}
          />
        )),
      )}
    </div>
  );
}
```

---

## 148. getElementsByTagNameHierarchy

**Meta:** Premium · JS functions · Hard

### Question Description

Implement a function that traverses a DOM tree and returns all elements matching a descendant tag hierarchy string (e.g., `'div span a'`).

### Input / Output

- **Input:** `getElementsByTagNameHierarchy(document.body, 'div span')`
- **Output:** `Element[]`

### Solution (JS)

```javascript
export function getElementsByTagNameHierarchy(documentElement, tagNames) {
  const tags = tagNames.trim().toUpperCase().split(/\s+/);
  if (tags.length === 0) return [];
  const results = [];

  function traverse(element, index) {
    for (const child of element.children) {
      if (child.tagName === tags[index]) {
        if (index === tags.length - 1) {
          results.push(child);
        } else {
          traverse(child, index + 1);
        }
      }
      traverse(child, index);
    }
  }

  traverse(documentElement, 0);
  return Array.from(new Set(results));
}
```

---

## 149. Promise.withResolvers

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `promiseWithResolvers()`, returning an object containing a new `Promise` and its `resolve` and `reject` functions.

### Input / Output

- **Input:** `const { promise, resolve, reject } = promiseWithResolvers();`
- **Output:** `{ promise: Promise, resolve: Function, reject: Function }`

### Solution (JS)

```javascript
export function promiseWithResolvers() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
```

---

## 150. Auth Code Input

**Meta:** Premium · UI coding · Hard

### Question Description

Build a 6-digit OTP / auth code input component supporting auto-advance, backspace navigation, and pasting a full code.

### Input / Output

- **Input:** `{ length = 6, onComplete }`
- **Output:** Interactive React OTP input component.

### Solution (React)

```js
import { useRef, useState } from "react";

export function AuthCodeInput({ length = 6, onComplete }) {
  const [digits, setDigits] = useState(Array(length).fill(""));
  const refs = useRef([]);

  function updateAt(index, val) {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[index] = val;
    setDigits(next);
    if (val && index < length - 1) refs.current[index + 1]?.focus();
    if (next.every((d) => d !== "")) onComplete?.(next.join(""));
  }

  function onKeyDown(index, e) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  }

  function onPaste(e) {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    const next = Array(length).fill("");
    pasted.split("").forEach((ch, i) => {
      next[i] = ch;
    });
    setDigits(next);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
    if (pasted.length === length) onComplete?.(pasted);
  }

  return (
    <div style={{ display: "flex", gap: 8 }} onPaste={onPaste}>
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          value={digit}
          maxLength={1}
          inputMode="numeric"
          onChange={(e) => updateAt(i, e.target.value)}
          onKeyDown={(e) => onKeyDown(i, e)}
          style={{ width: 40, height: 48, textAlign: "center", fontSize: 20 }}
        />
      ))}
    </div>
  );
}
```

---

## 151. Birth Year Histogram

**Meta:** Premium · UI coding · Medium

### Question Description

Build a widget that fetches random birth years from an API, buckets them by decade, and plots them on a bar histogram.

### Input / Output

- **Input:** API endpoint returning newline-separated years (e.g., `1950`–`2019`).
- **Output:** Interactive React histogram chart with a Refresh button.

### Solution (React)

```js
import { useEffect, useState } from "react";

export function BirthYearHistogram({ apiUrl }) {
  const [counts, setCounts] = useState({});

  async function fetchData() {
    const res = await fetch(apiUrl);
    const text = await res.text();
    const buckets = {};
    for (const line of text.trim().split("\n")) {
      const year = Number(line);
      if (!Number.isNaN(year)) {
        const decade = Math.floor(year / 10) * 10;
        buckets[decade] = (buckets[decade] || 0) + 1;
      }
    }
    setCounts(buckets);
  }

  useEffect(() => {
    fetchData();
  }, []);

  const entries = Object.entries(counts).sort(
    (a, b) => Number(a[0]) - Number(b[0]),
  );
  const maxVal = Math.max(1, ...entries.map(([, v]) => v));

  return (
    <div>
      <button onClick={fetchData}>Refresh</button>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 12,
          height: 200,
          marginTop: 16,
        }}
      >
        {entries.map(([decade, count]) => (
          <div key={decade} style={{ textAlign: "center" }}>
            <div
              style={{
                width: 36,
                height: `${(count / maxVal) * 160}px`,
                background: "#3b82f6",
              }}
            />
            <small>{decade}s</small>
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## 152. Data Table IV

**Meta:** Premium · UI coding · Hard

### Question Description

Build a generalized data table supporting filtering (search query), sorting, and pagination together.

### Input / Output

- **Input:** `{ rows, columns }`
- **Output:** React data table with search filter, column sorting, and pagination.

### Solution (React)

```js
import { useMemo, useState } from "react";

export function DataTableIV({ rows, columns, pageSize = 5 }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [page, setPage] = useState(1);

  const processed = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = q
      ? rows.filter((row) =>
          columns.some((c) =>
            String(row[c.key] ?? "")
              .toLowerCase()
              .includes(q),
          ),
        )
      : rows;
    if (sort.key) {
      list = [...list].sort((a, b) => {
        const av = a[sort.key];
        const bv = b[sort.key];
        const cmp =
          typeof av === "number"
            ? av - bv
            : String(av).localeCompare(String(bv));
        return sort.dir === "asc" ? cmp : -cmp;
      });
    }
    return list;
  }, [rows, columns, query, sort]);

  const totalPages = Math.max(1, Math.ceil(processed.length / pageSize));
  const pageRows = processed.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
      <input
        placeholder="Filter rows..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1);
        }}
      />
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key}>
                <button
                  onClick={() =>
                    setSort((s) => ({
                      key: c.key,
                      dir: s.key === c.key && s.dir === "asc" ? "desc" : "asc",
                    }))
                  }
                >
                  {c.label}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pageRows.map((row, i) => (
            <tr key={row.id ?? i}>
              {columns.map((c) => (
                <td key={c.key}>{row[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
        Prev
      </button>
      <span>
        {page} / {totalPages}
      </span>
      <button
        disabled={page === totalPages}
        onClick={() => setPage((p) => p + 1)}
      >
        Next
      </button>
    </div>
  );
}
```

---

## 153. File Explorer II

**Meta:** Premium · UI coding · Medium

### Question Description

Add accessible ARIA tree semantics (`role="tree"`, `role="treeitem"`, `aria-expanded`, `aria-level`) to a file explorer component.

### Input / Output

- **Input:** `data: Array<{ id, name, children?: Array<...> }>`
- **Output:** Accessible React tree view component.

### Solution (React)

```js
import { useState } from "react";

function TreeItem({ node, level }) {
  const [expanded, setExpanded] = useState(false);
  const isDir = Array.isArray(node.children);

  return (
    <li
      role="treeitem"
      aria-expanded={isDir ? expanded : undefined}
      aria-level={level}
      style={{ listStyle: "none" }}
    >
      <div
        onClick={() => isDir && setExpanded((e) => !e)}
        style={{
          paddingLeft: level * 16,
          cursor: isDir ? "pointer" : "default",
        }}
      >
        {isDir ? (expanded ? "▼ " : "▶ ") : "  "}
        {node.name}
      </div>
      {isDir && expanded && (
        <ul role="group">
          {node.children.map((child) => (
            <TreeItem key={child.id} node={child} level={level + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

export function FileExplorerII({ data }) {
  return (
    <ul role="tree">
      {data.map((node) => (
        <TreeItem key={node.id} node={node} level={1} />
      ))}
    </ul>
  );
}
```

---

## 154. File Explorer III

**Meta:** Premium · UI coding · Medium

### Question Description

Build a file explorer component using a flat DOM structure (no nested `<ul>` elements), computing indentation from each node's depth level.

### Input / Output

- **Input:** `data: Array<{ id, name, children?: Array<...> }>`
- **Output:** Flat-DOM React file explorer.

### Solution (React)

```js
import { useState } from "react";

export function FileExplorerIII({ data }) {
  const [expandedIds, setExpandedIds] = useState(new Set());

  function toggle(id) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const flatRows = [];
  function flatten(nodes, level) {
    for (const node of nodes) {
      flatRows.push({ node, level });
      if (node.children && expandedIds.has(node.id)) {
        flatten(node.children, level + 1);
      }
    }
  }
  flatten(data, 0);

  return (
    <div role="tree">
      {flatRows.map(({ node, level }) => {
        const isDir = Array.isArray(node.children);
        const isOpen = expandedIds.has(node.id);
        return (
          <div
            key={node.id}
            role="treeitem"
            aria-level={level + 1}
            aria-expanded={isDir ? isOpen : undefined}
            onClick={() => isDir && toggle(node.id)}
            style={{
              paddingLeft: level * 16,
              cursor: isDir ? "pointer" : "default",
            }}
          >
            {isDir ? (isOpen ? "▼ " : "▶ ") : "  "}
            {node.name}
          </div>
        );
      })}
    </div>
  );
}
```

---

## 155. Pixel Art

**Meta:** Premium · UI coding · Medium

### Question Description

Build a pixel art drawing grid where users can select a color, click or drag to paint pixels, and switch to an eraser.

### Input / Output

- **Input:** `{ rows = 15, cols = 15 }`
- **Output:** Interactive React pixel art canvas.

### Solution (React)

```js
import { useState } from "react";

const COLORS = [
  "#000000",
  "#ef4444",
  "#22c55e",
  "#3b82f6",
  "#eab308",
  "#ffffff",
];

export function PixelArt({ rows = 15, cols = 15 }) {
  const [grid, setGrid] = useState(() =>
    Array.from({ length: rows }, () => Array(cols).fill("#ffffff")),
  );
  const [color, setColor] = useState("#000000");
  const [drawing, setDrawing] = useState(false);

  function paint(r, c) {
    setGrid((prev) =>
      prev.map((row, ri) =>
        ri === r ? row.map((cell, ci) => (ci === c ? color : cell)) : row,
      ),
    );
  }

  return (
    <div
      onMouseUp={() => setDrawing(false)}
      onMouseLeave={() => setDrawing(false)}
    >
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        {COLORS.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            style={{
              width: 24,
              height: 24,
              background: c,
              border: color === c ? "2px solid #000" : "1px solid #999",
            }}
          />
        ))}
      </div>
      <div
        style={{
          display: "inline-grid",
          gridTemplateColumns: `repeat(${cols}, 20px)`,
        }}
      >
        {grid.map((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              onMouseDown={() => {
                setDrawing(true);
                paint(r, c);
              }}
              onMouseEnter={() => {
                if (drawing) paint(r, c);
              }}
              style={{
                width: 20,
                height: 20,
                background: cell,
                border: "1px solid #e5e7eb",
              }}
            />
          )),
        )}
      </div>
    </div>
  );
}
```

---

## 156. Flip Binary Tree

**Meta:** Free · Algo coding · Easy

### Question Description

Invert (flip) a binary tree by swapping the left and right children of every node.

### Input / Output

- **Input:** `root = [4, 2, 7, 1, 3, 6, 9]`
- **Output:** `[4, 7, 2, 9, 6, 3, 1]`

### Solution (JS)

```javascript
export function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}
```

---

## 157. Binary Tree Equal

**Meta:** Free · Algo coding · Easy

### Question Description

Determine whether two binary trees are structurally identical and have the same node values.

### Input / Output

- **Input:** `p = [1, 2, 3]`, `q = [1, 2, 3]`
- **Output:** `true`

### Solution (JS)

```javascript
export function isSameTree(p, q) {
  if (!p && !q) return true;
  if (!p || !q || p.val !== q.val) return false;
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}
```

---

## 158. Binary Tree Level Order Traversal

**Meta:** Free · Algo coding · Medium

### Question Description

Return the level order traversal (breadth-first) of a binary tree's node values as an array of levels.

### Input / Output

- **Input:** `root = [3, 9, 20, null, null, 15, 7]`
- **Output:** `[[3], [9, 20], [15, 7]]`

### Solution (JS)

```javascript
export function levelOrder(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];

  while (queue.length > 0) {
    const size = queue.length;
    const level = [];
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}
```

---

## 159. Binary Tree Maximum Depth

**Meta:** Free · Algo coding · Easy

### Question Description

Return the maximum depth (number of nodes along the longest root-to-leaf path) of a binary tree.

### Input / Output

- **Input:** `root = [3, 9, 20, null, null, 15, 7]`
- **Output:** `3`

### Solution (JS)

```javascript
export function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
```

---

## 160. Find the Longest Palindromic Substring

**Meta:** Free · Algo coding · Medium

### Question Description

Given a string `s`, return the longest palindromic substring in `s`.

### Input / Output

- **Input:** `longestPalindrome('babad')`
- **Output:** `'bab'` (or `'aba'`)

### Solution (JS)

```javascript
export function longestPalindrome(s) {
  let start = 0;
  let maxLen = 0;

  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      if (r - l + 1 > maxLen) {
        start = l;
        maxLen = r - l + 1;
      }
      l--;
      r++;
    }
  }

  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }

  return s.slice(start, start + maxLen);
}
```
