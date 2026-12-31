# Semver Compare

### 157. Semver Compare

Compares two semantic version strings (`"1.2.3"` vs `"1.10.0"`). Returns `1` if `v1 > v2`, `-1` if `v1 < v2`, and `0` if equal.

```javascript
function compare(v1, v2) {
  const parts1 = v1.split('.').map(Number);
  const parts2 = v2.split('.').map(Number);

  for (let i = 0; i < 3; i++) {
    const num1 = parts1[i] || 0;
    const num2 = parts2[i] || 0;

    if (num1 > num2) return 1;
    if (num1 < num2) return -1;
  }

  return 0;
}

```

---

