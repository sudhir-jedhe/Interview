# First Bad Version

**10. First Bad Version**

```javascript
function firstBadVersion(isBad) {
  return function (version) {
    let l = 1,
      r = version;
    while (l < r) {
      const mid = Math.floor(l + (r - l) / 2);
      if (isBad(mid)) r = mid;
      else l = mid + 1;
    }
    return isBad(l) ? l : -1;
  };
}
```

---

