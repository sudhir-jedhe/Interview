# 3. Accessible Progress Bar

## ❌ Bad

```jsx
<div className="progress" />
```

Screen readers know nothing about it.

***

## ✅ Good

```jsx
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

***

