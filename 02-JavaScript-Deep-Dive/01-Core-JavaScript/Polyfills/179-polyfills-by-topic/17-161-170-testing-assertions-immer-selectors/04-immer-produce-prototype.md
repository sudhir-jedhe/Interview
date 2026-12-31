# Immer produce() Prototype

**164. Immer `produce()` Prototype**

```javascript
function produce(base, recipe) {
  let modified = false;
  const copies = new Map();
  const getCopy = (target) => {
    if (!copies.has(target))
      copies.set(target, Array.isArray(target) ? [...target] : { ...target });
    return copies.get(target);
  };
  const proxyHandler = {
    get(target, prop) {
      const copy = copies.get(target) || target;
      const val = copy[prop];
      if (val && typeof val === "object") return new Proxy(val, proxyHandler);
      return val;
    },
    set(target, prop, val) {
      modified = true;
      const copy = getCopy(target);
      copy[prop] = val;
      return true;
    },
  };
  const proxy = new Proxy(base, proxyHandler);
  recipe(proxy);
  const finalize = (obj) => {
    if (!obj || typeof obj !== "object") return obj;
    if (copies.has(obj)) {
      const copy = copies.get(obj);
      for (const k of Object.keys(copy)) copy[k] = finalize(copy[k]);
      return copy;
    }
    return obj;
  };
  return modified ? finalize(base) : base;
}
```

