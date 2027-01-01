# JSON Serialization Edge Cases (BigInt, Circular Graphs, Prototype Pollution)

### 31. JSON Serialization Edge Cases (`BigInt`, Circular Graphs, Prototype Pollution)

**Deep Dive:**

* **`JSON.stringify()` failures:** Throws `TypeError` on `BigInt` values (common when querying PostgreSQL `BIGINT` / `COUNT(*)` columns via drivers configured to return `BigInt`) and circular object references. Drops `undefined`, functions, and `Symbol` keys silently.
* **`JSON.parse()` prototype pollution:** Parsing untrusted JSON containing `"__proto__"` creates an own enumerable property named `"__proto__"`. While safe in `JSON.parse` itself, recursively merging that parsed object into `{}` (`Object.assign` or deep merge) can pollute `Object.prototype` unless guarded.

```javascript
// safe-json-utils.mjs
export function serializeJson(value) {
  const seen = new WeakSet();
  return JSON.stringify(value, (_key, val) => {
    if (typeof val === "bigint") return val.toString();
    if (typeof val === "object" && val !== null) {
      if (seen.has(val)) return "[Circular]";
      seen.add(val);
    }
    return val;
  });
}

export function safeJsonParse(raw) {
  return JSON.parse(raw, (key, value) => {
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      return undefined;
    }
    return value;
  });
}

console.log(serializeJson({ count: 9007199254740993n })); // '{"count":"9007199254740993"}'

```

---

