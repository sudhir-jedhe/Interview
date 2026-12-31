# 2. Avoid Layout Thrashing

Bad:

```javascript
write;
read;
write;
read;
```

Example:

```javascript
el.style.width = "500px";

console.log(el.offsetWidth);
```

This forces layout recalculation.

Good:

```text
Read All
↓↓↓
Write All
```

---

