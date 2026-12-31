# 1. Search Functionality

## Requirement

Suppose we have images:

```js
const images = [
  {
    id: 1,
    title: "Mountain",
    category: "Nature",
    url: "...",
  },
  {
    id: 2,
    title: "Beach",
    category: "Travel",
    url: "...",
  },
  {
    id: 3,
    title: "Forest",
    category: "Nature",
    url: "...",
  },
];
```

User types:

```txt
mou
```

Gallery should show:

```txt
Mountain
```

---

## Search State

```jsx
const [search, setSearch] = useState("");
```

---

## Search Input

```jsx
<input
  type="text"
  placeholder="Search images..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
```

---

## Filter Images

```jsx
const filteredImages = images.filter((image) =>
  image.title.toLowerCase().includes(search.toLowerCase()),
);
```

---

## Render

```jsx
<Gallery images={filteredImages} />
```

---

# Search Flow

```txt
User Types
      │
      ▼
Update Search State
      │
      ▼
Filter Images
      │
      ▼
Render Matching Images
```

---

# Example

Input:

```txt
For
```

Output:

```txt
Forest
```

---

