# 4. Create Event Boundaries

Every MFE should own its root.

```html
<div id="checkout-app"></div>

<div id="search-app"></div>

<div id="profile-app"></div>
```

Delegate events only inside that boundary.

```javascript
checkoutRoot.addEventListener("click", handler);
```

Never:

```javascript
document.addEventListener(...)
```

for feature-specific actions.

---

