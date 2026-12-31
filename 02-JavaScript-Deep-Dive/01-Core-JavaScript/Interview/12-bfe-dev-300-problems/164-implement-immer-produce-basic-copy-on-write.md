# Implement Immer produce() (Basic Copy-on-Write)

### 164. Implement Immer `produce()` (Basic Copy-on-Write)

Uses a Proxy-based shallow copy on write so modifications mutate a draft while returning a fresh immutable copy.

```javascript
function produce(base, recipe) {
  let isModified = false;
  let copy = null;

  function getCopy() {
    if (!copy) {
      copy = Array.isArray(base) ? [...base] : { ...base };
    }
    return copy;
  }

  const proxy = new Proxy(base, {
    get(target, prop, receiver) {
      if (isModified) {
        return Reflect.get(copy, prop, receiver);
      }
      const val = Reflect.get(target, prop, receiver);
      if (val !== null && typeof val === 'object') {
        return produce(val, (draft) => {
          getCopy()[prop] = draft;
        });
      }
      return val;
    },
    set(target, prop, value, receiver) {
      isModified = true;
      return Reflect.set(getCopy(), prop, value, receiver);
    }
  });

  recipe(proxy);
  return isModified ? copy : base;
}

```

---

