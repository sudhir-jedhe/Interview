# `IntersectionObserver` & `MutationObserver` — Quick Guide

> Two essential browser observers for modern frontend performance, lazy loading, infinite scroll, and safe DOM monitoring.

---

## 1. `IntersectionObserver` (Visibility & Viewport)

```js
const io = new IntersectionObserver(
  (entries, obs) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        loadMoreItems();
        obs.unobserve(entry.target); // if one-shot (e.g. lazy image)
      }
    }
  },
  { root: null, rootMargin: "200px 0px", threshold: 0.1 }
);

io.observe(document.querySelector("#sentinel"));
```

- Runs asynchronously off the scroll hot path — far faster than `window.addEventListener("scroll", ...)` + `getBoundingClientRect()`.

---

## 2. `MutationObserver` (DOM Tree Changes)

```js
const mo = new MutationObserver((mutations) => {
  for (const m of mutations) {
    if (m.type === "childList") {
      console.log("Added nodes:", m.addedNodes.length);
    }
  }
});

mo.observe(document.body, { childList: true, subtree: true, attributes: false });
// Always clean up: mo.disconnect();
```

- Batches mutations and delivers them as a **microtask** (faster & safer than legacy deprecated `DOMSubtreeModified`).

---

## 3. Self-Check Question
### Q1. Why should you avoid mutating the observed attribute unconditionally inside a `MutationObserver` callback?
<details><summary>Show Answer</summary>

Every write triggers another mutation record and causes an infinite microtask loop. Always compare old vs. new value first (or temporarily `disconnect()` while writing).
</details>
