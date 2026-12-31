# Create lazy loading image logic

## **43. Create lazy loading image logic**

**Problem:** Load images only when they approach the viewport.

```javascript
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const image = entry.target;

        image.src = image.dataset.src;

        image.removeAttribute("data-src");

        observer.unobserve(image);
      });
    },
    {
      rootMargin: "200px",
    },
  );

  images.forEach((image) => {
    observer.observe(image);
  });

  return () => observer.disconnect();
}
```

HTML:

```html
<img data-src="/images/pizza.jpg" alt="Pizza" width="400" height="300" />
```

Modern alternative:

```html
<img
  src="/images/pizza.jpg"
  loading="lazy"
  alt="Pizza"
  width="400"
  height="300"
/>
```

**Optimization:** Native lazy loading is sufficient for many applications. Avoid lazy loading the main hero image above the fold because it may delay LCP.

