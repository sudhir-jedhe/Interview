# Search Functionality

Interview favourite.

```jsx
const [search, setSearch] = useState("");
```

Filter:

```jsx
const filteredImages = images.filter((image) =>
  image.title.toLowerCase().includes(search.toLowerCase()),
);
```

Search UI:

```jsx
<input
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  placeholder="Search..."
/>
```

---

