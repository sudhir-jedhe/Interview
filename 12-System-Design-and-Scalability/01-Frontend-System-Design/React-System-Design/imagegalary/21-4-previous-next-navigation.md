# 4. Previous / Next Navigation

Interviewers usually ask:

> Navigate images inside lightbox.

---

## State

```jsx
const [currentIndex, setCurrentIndex] = useState(0);
```

---

## Previous

```jsx
function previousImage() {
  setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
}
```

---

## Next

```jsx
function nextImage() {
  setCurrentIndex((prev) => (prev + 1) % images.length);
}
```

---

## Buttons

```jsx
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

