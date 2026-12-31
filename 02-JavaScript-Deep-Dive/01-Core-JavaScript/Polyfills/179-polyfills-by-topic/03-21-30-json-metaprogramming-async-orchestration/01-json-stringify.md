# Json Stringify

**21. `JSON.stringify()**`

```javascript
function stringify(data) {
  if (data === null) return "null";
  if (typeof data === "bigint") throw new TypeError("BigInt not supported");
  if (
    data === undefined ||
    typeof data === "symbol" ||
    typeof data === "function"
  )
    return undefined;
  if (typeof data === "number" || typeof data === "boolean") return `${data}`;
  if (typeof data === "string") return `"${data}"`;
  if (data instanceof Date) return `"${data.toISOString()}"`;
  if (Array.isArray(data))
    return `[${data.map((i) => stringify(i) ?? "null").join(",")}]`;
  return `{${Object.entries(data)
    .filter(
      ([_, v]) =>
        v !== undefined && typeof v !== "symbol" && typeof v !== "function",
    )
    .map(([k, v]) => `"${k}":${stringify(v)}`)
    .join(",")}}`;
}
```

