# Shadow DOM Video Player (Web Component + React)

A **Shadow DOM Video Player** is a video player whose HTML, CSS, and controls are encapsulated inside a Shadow Root.

Benefits:

✅ CSS Isolation

✅ No style leakage

✅ Reusable Component

✅ Works across frameworks

✅ Better encapsulation

The React learning material notes that **Shadow DOM is a browser technology used for scoping DOM and CSS in Web Components**.

***

# Architecture

```text
React App
    ↓
<video-player>
    ↓
#shadow-root
    ↓
Video
Controls
Styles
```

Outside styles cannot affect the player.

***

