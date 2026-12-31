# Advanced Features (Senior React Interview Version)

You can further add:

```text
✅ Volume Control
✅ Mute / Unmute
✅ Fullscreen API
✅ Picture-in-Picture
✅ Playback Speed (0.5x,1x,1.5x,2x)
✅ Keyboard Shortcuts
✅ Video Buffering Indicator
✅ Video Quality Selector
✅ Video Playlist
✅ Captions/Subtitles
✅ Accessibility (WCAG)
✅ Mini Player
✅ Resume Last Watched Position
```

### Keyboard Shortcuts

```jsx
useEffect(() => {
  const handleKeyDown = e => {
    const video =
      videoRef.current;

    switch (e.code) {
      case "Space":
        togglePlay();
        break;

      case "ArrowRight":
        video.currentTime += 10;
        break;

      case "ArrowLeft":
        video.currentTime -= 10;
        break;

      default:
        break;
    }
  };

  window.addEventListener(
    "keydown",
    handleKeyDown
  );

  return () =>
    window.removeEventListener(
      "keydown",
      handleKeyDown
    );
}, []);
```

This is very similar to how YouTube implements playlist selection + player controls in React applications.

Since you've worked on **WCAG-compliant React applications** and accessibility-focused projects, custom video controls are a great interview topic because they combine React, keyboard navigation, ARIA, focus management, and media APIs. [\[sudhira.jedheresume | PDF\]](https://persistentsystems-my.sharepoint.com/personal/sudhir_jedhe_persistent_com/Documents/Microsoft%20Copilot%20Chat%20Files/sudhira.jedheresume.pdf?web=1), [\[Sudhir A....e – Resume | PDF\]](https://persistentsystems-my.sharepoint.com/personal/sudhir_jedhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/Sudhir%20A.%20Jedhe%20%e2%80%93%20Resume.pdf?web=1)

