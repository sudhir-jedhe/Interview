# 4. Focus Management

One of the most important WCAG requirements.

## Auto Focus First Control

```js
const playButtonRef = useRef(null);

useEffect(() => {
  playButtonRef.current?.focus();
}, []);
```

```js
<button ref={playButtonRef}>Play</button>
```

---

## Focus After Loading Video

```js
const progressRef = useRef();

function handleVideoLoaded() {
  progressRef.current?.focus();
}
```

---
