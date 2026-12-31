# localStorage with Expiration

**135. `localStorage` with Expiration**

```javascript
const myLocalStorage = {
  setItem(k, v, maxAge) {
    localStorage.setItem(
      k,
      JSON.stringify({ v, exp: maxAge ? Date.now() + maxAge : null }),
    );
  },
  getItem(k) {
    const raw = localStorage.getItem(k);
    if (!raw) return null;
    const { v, exp } = JSON.parse(raw);
    if (exp && Date.now() > exp) {
      localStorage.removeItem(k);
      return null;
    }
    return v;
  },
};
```

