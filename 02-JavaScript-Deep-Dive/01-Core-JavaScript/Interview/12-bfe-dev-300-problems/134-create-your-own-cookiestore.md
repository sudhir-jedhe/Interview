# Create Your Own CookieStore

### 134. Create Your Own `CookieStore`

Implements a mock browser cookie store parsing strings of key-value pairs with support for `max-age`.

```javascript
class CookieStore {
  constructor() {
    this.store = new Map();
  }

  set(name, value, options = {}) {
    let expiresAt = Infinity;
    if (options['max-age'] !== undefined) {
      expiresAt = Date.now() + options['max-age'] * 1000;
    }
    this.store.set(name, { value, expiresAt });
  }

  get(name) {
    if (!this.store.has(name)) return undefined;

    const entry = this.store.get(name);
    if (Date.now() > entry.expiresAt) {
      this.store.delete(name);
      return undefined;
    }

    return entry.value;
  }
}

```

---

