# React Example: Live Region Announcer

```jsx
function LiveAnnouncer() {
  return (
    <div
      id="announcer"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    />
  );
}
```

Announcement helper:

```javascript
function announce(message) {
  const region = document.getElementById("announcer");

  region.textContent = "";

  setTimeout(() => {
    region.textContent = message;
  }, 50);
}
```

Usage:

```javascript
announce("Profile saved successfully");
```

Live regions are specifically designed to announce dynamic content updates that occur without a page refresh.

---

