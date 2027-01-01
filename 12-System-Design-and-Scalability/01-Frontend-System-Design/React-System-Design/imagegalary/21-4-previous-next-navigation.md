# 4. Previous / Next Navigation

Interviewers usually ask:

> Navigate images inside lightbox.

---

## State

```js
const [currentIndex, setCurrentIndex] = useState(0);
```

---

## Previous

```js
function previousImage() {
  setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
}
```

---

## Next

```js
function nextImage() {
  setCurrentIndex((prev) => (prev + 1) % images.length);
}
```

---

## Buttons

```js
<button
  onClick={previousImage}
>
  Prev
</button>

<button
  onClick={nextImage}
>
  Next
</button>
```

---
