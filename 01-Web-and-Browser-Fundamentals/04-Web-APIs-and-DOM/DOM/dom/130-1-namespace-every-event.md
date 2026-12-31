# 1. Namespace Every Event

One of the most common problems:

```javascript
window.dispatchEvent(new CustomEvent("open"));
```

Which team owns:

```text
"open"
```

?

Nobody knows.

---

## Better

```javascript
checkout: open - cart;

search: query - change;

profile: user - updated;
```

Example:

```javascript
new CustomEvent("checkout:open-cart");
```

This avoids collisions between teams.

---

