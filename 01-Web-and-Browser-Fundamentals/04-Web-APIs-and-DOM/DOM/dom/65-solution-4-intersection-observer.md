# Solution 4: Intersection Observer

Avoid:

```javascript
window.addEventListener("scroll");
```

which fires continuously.

Instead:

```javascript
const observer = new IntersectionObserver(callback);
```

When the sentinel row becomes visible:

```text
Load Next Page
```

An internal example references an infinite-scroll hook that lazy-loads content using `IntersectionObserver`. [4](https://persistentsystems.sharepoint.com/sites/MyLifeAtPersistent731/Shared%20Documents/General/Shivani_Pote_Resume.pdf?web=1)

---

## Example

```javascript
const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {
    loadNextPage();
  }
});

observer.observe(loaderRef.current);
```

---

