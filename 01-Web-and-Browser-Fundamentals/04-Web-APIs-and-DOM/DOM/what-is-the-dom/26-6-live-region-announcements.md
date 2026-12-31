# 6. Live Region Announcements

Announce state changes.

```jsx
<div
  aria-live="polite"
  className="sr-only"
>
  {status}
</div>
```

***

## Example

```jsx
setStatus(
  "Video Paused"
);
```

Screen Reader announces:

```text
Video Paused
```

***

# 7. Volume Control

```jsx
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

***

