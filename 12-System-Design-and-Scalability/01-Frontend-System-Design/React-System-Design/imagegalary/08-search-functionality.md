# Search Functionality

Interview favourite.

```js
const [search, setSearch] = useState("");
```

Filter:

```js
const filteredImages = images.filter((image) =>
  image.title.toLowerCase().includes(search.toLowerCase()),
);
```

Search UI:

```js
<input
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  placeholder="Search..."
/>
```

---
