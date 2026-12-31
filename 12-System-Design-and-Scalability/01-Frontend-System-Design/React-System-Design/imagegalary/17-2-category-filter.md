# 2. Category Filter

Very common interview extension.

---

## Requirement

```txt
All
Nature
Travel
Food
```

---

## State

```jsx
const [selectedCategory, setSelectedCategory] = useState("All");
```

---

## Dropdown

```jsx
<select
  value={selectedCategory}
  onChange={(e) => setSelectedCategory(e.target.value)}
>
  <option>All</option>
  <option>Nature</option>
  <option>Travel</option>
  <option>Food</option>
</select>
```

---

## Filter Logic

```jsx
const filteredImages = images.filter((image) => {
  const searchMatch = image.title.toLowerCase().includes(search.toLowerCase());

  const categoryMatch =
    selectedCategory === "All" || image.category === selectedCategory;

  return searchMatch && categoryMatch;
});
```

---

# Example

Category:

```txt
Nature
```

Results:

```txt
Mountain
Forest
```

---

# Combined Search + Filter

```txt
Category = Nature

Search = Mo
```

Result:

```txt
Mountain
```

---

