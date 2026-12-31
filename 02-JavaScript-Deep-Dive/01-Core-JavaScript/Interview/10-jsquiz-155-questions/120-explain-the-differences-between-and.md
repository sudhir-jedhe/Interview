# Explain the differences between == and ===.

### 1. **Explain the differences between `==` and `===`.**

- **`==` (loose equality)**: Compares values for equality after performing type coercion. It converts the operands to a common type before comparing.
- **`===` (strict equality)**: Compares both the value and the type of the operands, without performing type coercion.

**Example:**

```javascript
"5" == 5; // true (because '5' is coerced to a number)
"5" === 5; // false (because they are of different types)
```

---

