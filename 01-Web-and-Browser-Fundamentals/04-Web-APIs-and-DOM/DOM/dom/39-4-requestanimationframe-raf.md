# 4. requestAnimationFrame (rAF)

## What Is It?

```javascript
requestAnimationFrame(callback);
```

Schedules work right before the browser renders the next frame. [6](https://dev.to/kapil_thukral_b4fd1a02bee/browser-rendering-cycle-uselayouteffect-and-requestanimationframe-56p0)

---

## Why It Exists

Screen refresh rate:

```text
60 FPS
=
16.6ms/frame
```

Without rAF:

```javascript
setInterval(update, 16);
```

Browser timing becomes inaccurate.

With rAF:

```javascript
requestAnimationFrame(update);
```

Browser executes at the optimal rendering moment.

[6](https://dev.to/kapil_thukral_b4fd1a02bee/browser-rendering-cycle-uselayouteffect-and-requestanimationframe-56p0)[1](https://www.css-animation.com/core-css-animation-fundamentals/hardware-accelerated-properties/avoiding-layout-thrashing-in-css-animations/)

---

## Good Animation

```javascript
function animate() {
  element.style.transform = "translateX(10px)";

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
```

---

## Why rAF Helps

```text
Read Layout
↓
Compute
↓
Write Changes
↓
Browser Paint
```

Everything stays synchronized with rendering.

---

