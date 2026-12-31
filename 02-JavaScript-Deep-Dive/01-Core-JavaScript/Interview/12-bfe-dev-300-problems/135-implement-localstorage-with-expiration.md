# Implement localStorage with Expiration

### 135. Implement `localStorage` with Expiration

A wrapper around Web Storage adding TTL/expiration metadata per key.

```javascript
const myLocalStorage = {
  setItem(key, value, maxAge) {
    const expiresAt = typeof maxAge === 'number' ? Date.now() + maxAge : null;
    const payload = JSON.stringify({ value, expiresAt });
    window.localStorage.setItem(key, payload);
  },

  getItem(key) {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;

    try {
      const { value, expiresAt } = JSON.parse(raw);
      if (expiresAt && Date.now() > expiresAt) {
        window.localStorage.removeItem(key);
        return null;
      }
      return value;
    } catch {
      return null;
    }
  },

  removeItem(key) {
    window.localStorage.removeItem(key);
  },

  clear() {
    window.localStorage.clear();
  }
};

```

---

