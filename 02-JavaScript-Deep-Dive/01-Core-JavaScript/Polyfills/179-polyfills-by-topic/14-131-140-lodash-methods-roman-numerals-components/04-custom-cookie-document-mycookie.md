# Custom Cookie (document.myCookie)

**134. Custom Cookie (`document.myCookie`)**

```javascript
function installCookie() {
  const store = new Map();
  Object.defineProperty(document, "myCookie", {
    get() {
      const now = Date.now();
      for (const [k, e] of store) if (e.exp && e.exp <= now) store.delete(k);
      return Array.from(store.entries())
        .map(([k, e]) => `${k}=${e.val}`)
        .join("; ");
    },
    set(str) {
      const [pair, ...opts] = str.split(";");
      const [k, ...v] = pair.split("=");
      const entry = { val: v.join("=").trim(), exp: null };
      opts.forEach((opt) => {
        const [oK, oV] = opt.split("=").map((s) => s.trim());
        if (oK.toLowerCase() === "max-age") entry.exp = Date.now() + +oV * 1000;
      });
      store.set(k.trim(), entry);
    },
  });
}
```

