# 1. Accessible Play / Pause Button

## ❌ Bad

```js
<div onClick={togglePlay}>Play</div>
```

Problems:

```text
Not keyboard accessible
Not announced by screen readers
```

---

## ✅ Good

```js
<button
  onClick={togglePlay}
  aria-label={isPlaying ? "Pause video" : "Play video"}
>
  {isPlaying ? "⏸" : "▶"}
</button>
```

Screen Reader:

```text
Play Video Button
```

---
