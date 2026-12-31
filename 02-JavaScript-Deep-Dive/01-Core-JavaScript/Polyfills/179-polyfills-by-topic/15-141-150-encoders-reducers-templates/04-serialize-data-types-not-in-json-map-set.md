# Serialize Data Types Not in JSON (Map, Set, BigInt, undefined)

**144. Serialize Data Types Not in JSON (`Map`, `Set`, `BigInt`, `undefined`)**

```javascript
function customSerialize(data) {
  return JSON.stringify(data, (k, v) => {
    if (typeof v === "bigint") return { __type: "bigint", __val: v.toString() };
    if (v instanceof Map)
      return { __type: "map", __val: Array.from(v.entries()) };
    if (v instanceof Set) return { __type: "set", __val: Array.from(v) };
    if (v === undefined) return { __type: "undefined" };
    return v;
  });
}
function customDeserialize(str) {
  return JSON.parse(str, (k, v) => {
    if (v && v.__type === "bigint") return BigInt(v.__val);
    if (v && v.__type === "map") return new Map(v.__val);
    if (v && v.__type === "set") return new Set(v.__val);
    if (v && v.__type === "undefined") return undefined;
    return v;
  });
}
```

