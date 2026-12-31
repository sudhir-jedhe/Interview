# 2. Keyboard Shortcuts

YouTube style.

```jsx
useEffect(() => {

  const handleKeyDown =
    e => {

      switch (e.code) {

        case "Space":
          togglePlay();
          break;

        case "ArrowRight":

          videoRef.current
            .currentTime += 10;

          break;

        case "ArrowLeft":

          videoRef.current
            .currentTime -= 10;

          break;

        case "KeyM":

          videoRef.current.muted =
            !videoRef.current
              .muted;

          break;
      }
    };

  window.addEventListener(
    "keydown",
    handleKeyDown
  );

  return () => {
    window.removeEventListener(
      "keydown",
      handleKeyDown
    );
  };

}, []);
```

### Accessible Keys

```text
Space → Play / Pause
← → Seek
M → Mute
F → Fullscreen
```

***

