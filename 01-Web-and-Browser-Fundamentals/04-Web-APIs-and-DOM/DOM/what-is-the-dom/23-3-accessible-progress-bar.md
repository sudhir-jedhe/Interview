# 3. Accessible Progress Bar

## ❌ Bad

```js
<div className="progress" />
```

Screen readers know nothing about it.

---

## ✅ Good

```js
<input
  type="range"
  min="0"
  max="100"
  value={progress}
  onChange={handleSeek}
  aria-label="Video progress"
/>
```

Screen Reader:

```text
Video Progress Slider
50 Percent
```

---
