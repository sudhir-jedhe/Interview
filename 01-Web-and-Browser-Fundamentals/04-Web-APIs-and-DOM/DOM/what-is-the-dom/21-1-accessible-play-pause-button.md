# 1. Accessible Play / Pause Button

## ❌ Bad

```jsx
<div onClick={togglePlay}>
  Play
</div>
```

Problems:

```text
Not keyboard accessible
Not announced by screen readers
```

***

## ✅ Good

```jsx
<button
  onClick={togglePlay}
  aria-label={
    isPlaying
      ? "Pause video"
      : "Play video"
  }
>
  {isPlaying ? "⏸" : "▶"}
</button>
```

Screen Reader:

```text
Play Video Button
```

***

