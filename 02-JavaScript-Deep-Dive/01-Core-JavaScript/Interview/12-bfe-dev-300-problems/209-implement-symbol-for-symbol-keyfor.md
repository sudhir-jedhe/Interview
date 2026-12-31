# Implement Symbol.for() & Symbol.keyFor()

### 209. Implement `Symbol.for()` & `Symbol.keyFor()`

Implements the global runtime Symbol registry table.

```javascript
const globalSymbolRegistry = new Map();

function mySymbolFor(key) {
  const stringKey = String(key);

  if (globalSymbolRegistry.has(stringKey)) {
    return globalSymbolRegistry.get(stringKey);
  }

  const sym = Symbol(stringKey);
  globalSymbolRegistry.set(stringKey, sym);
  return sym;
}

function mySymbolKeyFor(sym) {
  if (typeof sym !== 'symbol') {
    throw new TypeError(`${sym} is not a symbol`);
  }

  for (const [key, value] of globalSymbolRegistry.entries()) {
    if (value === sym) {
      return key;
    }
  }

  return undefined;
}

```

---

