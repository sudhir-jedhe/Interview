# 4. Focus Management

One of the most important WCAG requirements.

## Auto Focus First Control

```jsx
const playButtonRef =
  useRef(null);

useEffect(() => {

  playButtonRef.current
    ?.focus();

}, []);
```

```jsx
<button ref={playButtonRef}>
  Play
</button>
```

***

## Focus After Loading Video

```jsx
const progressRef =
  useRef();

function handleVideoLoaded() {

  progressRef.current
    ?.focus();
}
```

***

