# URLSearchParams Implementation

**80. `URLSearchParams` Implementation**

```javascript
class MyURLSearchParams {
  constructor(init = "") {
    this.params = [];
    const query = init.startsWith("?") ? init.slice(1) : init;
    if (query) {
      query.split("&").forEach((p) => {
        const [k, ...v] = p.split("=");
        this.append(decodeURIComponent(k), decodeURIComponent(v.join("=")));
      });
    }
  }
  append(k, v) {
    this.params.push([String(k), String(v)]);
  }
  delete(k) {
    this.params = this.params.filter(([key]) => key !== String(k));
  }
  get(k) {
    const item = this.params.find(([key]) => key === String(k));
    return item ? item[1] : null;
  }
  getAll(k) {
    return this.params.filter(([key]) => key === String(k)).map((p) => p[1]);
  }
  has(k) {
    return this.params.some(([key]) => key === String(k));
  }
  set(k, v) {
    let replaced = false;
    this.params = this.params.filter(([key]) => {
      if (key === String(k)) {
        if (!replaced) {
          replaced = true;
          return true;
        }
        return false;
      }
      return true;
    });
    if (replaced) this.params.find(([key]) => key === String(k))[1] = String(v);
    else this.append(k, v);
  }
  toString() {
    return this.params
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join("&");
  }
}
```

---

