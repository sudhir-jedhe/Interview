# Previous / Next Navigation

```js
const [current, setCurrent] = useState(0);
```

Next:

```js
setCurrent((prev) => (prev + 1) % images.length);
```

Previous:

```js
setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
```

---

# Lazy Loading

Improves performance.

```js
{
  image.url;
}
```

---
