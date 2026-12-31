# Implement URLSearchParams Polyfill

### 295. Implement `URLSearchParams` Polyfill

Standard parser and query serializer supporting multiple duplicate parameter keys.

```javascript
class MyURLSearchParams {
  constructor(init = '') {
    this.params = [];

    if (typeof init === 'string') {
      const clean = init.startsWith('?') ? init.slice(1) : init;
      if (clean) {
        for (const pair of clean.split('&')) {
          const [rawKey, rawVal = ''] = pair.split('=');
          this.params.push([
            decodeURIComponent(rawKey.replace(/\+/g, ' ')),
            decodeURIComponent(rawVal.replace(/\+/g, ' '))
          ]);
        }
      }
    } else if (Array.isArray(init)) {
      this.params = init.map(([k, v]) => [String(k), String(v)]);
    } else if (typeof init === 'object' && init !== null) {
      for (const [k, v] of Object.entries(init)) {
        this.params.push([String(k), String(v)]);
      }
    }
  }

  append(name, value) {
    this.params.push([String(name), String(value)]);
  }

  delete(name) {
    this.params = this.params.filter(([k]) => k !== String(name));
  }

  get(name) {
    const entry = this.params.find(([k]) => k === String(name));
    return entry ? entry[1] : null;
  }

  getAll(name) {
    return this.params.filter(([k]) => k === String(name)).map(([, v]) => v);
  }

  has(name) {
    return this.params.some(([k]) => k === String(name));
  }

  set(name, value) {
    const strName = String(name);
    const strVal = String(value);
    const idx = this.params.findIndex(([k]) => k === strName);

    if (idx !== -1) {
      this.params[idx] = [strName, strVal];
      this.params = this.params.filter(([k], i) => k !== strName || i === idx);
    } else {
      this.params.push([strName, strVal]);
    }
  }

  toString() {
    return this.params
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join('&');
  }
}

```

---

