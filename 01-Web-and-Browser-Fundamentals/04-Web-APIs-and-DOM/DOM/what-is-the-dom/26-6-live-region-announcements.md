# 6. Live Region Announcements

Announce state changes.

```js
<div aria-live="polite" className="sr-only">
  {status}
</div>
```

---

## Example

```js
setStatus("Video Paused");
```

Screen Reader announces:

```text
Video Paused
```

---

# 7. Volume Control

```js
<input
  type="range"
  min="0"
  max="1"
  step="0.1"
  value={volume}
  onChange={changeVolume}
  aria-label="Volume"
/>
```

---
