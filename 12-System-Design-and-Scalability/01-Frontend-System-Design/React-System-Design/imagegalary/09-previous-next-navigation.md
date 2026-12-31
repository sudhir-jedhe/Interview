# Previous / Next Navigation

```jsx
const [current, setCurrent] = useState(0);
```

Next:

```jsx
setCurrent((prev) => (prev + 1) % images.length);
```

Previous:

```jsx
setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
```

---

# Lazy Loading

Improves performance.

```jsx
{
  image.url;
}
```

---

