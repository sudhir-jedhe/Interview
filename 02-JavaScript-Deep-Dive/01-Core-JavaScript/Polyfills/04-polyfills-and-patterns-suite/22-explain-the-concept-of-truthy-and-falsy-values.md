# Explain the Concept of "Truthy" and "Falsy" Values

### 22. **Explain the Concept of "Truthy" and "Falsy" Values**

- **Truthy**: Values that are considered true when evaluated in a boolean context (`1`, `"string"`, `{}`, `[]`, etc.).
- **Falsy**: Values that are considered false (`false`, `0`, `""`, `null`, `undefined`, `NaN`).

#### Example

```javascript
if ("hello") { // truthy
  console.log("Truthy");
}

if (0) { // falsy
  console.log("Falsy");
}
```

---

