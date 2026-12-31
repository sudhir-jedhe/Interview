# Semver Compare

**157. Semver Compare**

```javascript
function compareSemver(v1, v2) {
  const p1 = v1.split(".").map(Number),
    p2 = v2.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if (p1[i] > p2[i]) return 1;
    if (p1[i] < p2[i]) return -1;
  }
  return 0;
}
```

