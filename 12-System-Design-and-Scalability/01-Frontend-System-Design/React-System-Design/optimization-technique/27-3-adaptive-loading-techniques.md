# 3. Adaptive Loading Techniques

## What is Adaptive Loading?

Adaptive loading means:

```txt
Load different resources based on user's device or network conditions
```

Different users → different UX capabilities.

Example:

- 4G user → HD images
- 2G user → optimized text-only

Reduces friction.

Improves Web Vitals dramatically for users with:

- Older devices
- Weak networks
- Low memory
- Small bandwidth

Used by:

- YouTube
- Netflix
- Amazon
- Instagram
- Facebook

Google promotes this heavily.

---

## Adaptive Loading Techniques

Let’s go over each:

---

## 1. Network-Aware Loading

Use Network Information API:

```js
const { effectiveType } = navigator.connection;
```

Values:

- slow-2g
- 2g
- 3g
- 4g

Example:

```js
if (effectiveType === "4g") {
  loadHDVideo();
} else {
  loadLightVideo();
}
```

---

## 2. Save-Data Header

Users can enable "Save Data" in browser.

Detect it:

```js
navigator.connection.saveData;
```

Then:

```js
if (navigator.connection.saveData) {
  loadLowResImage();
}
```

Used by Facebook Lite, YouTube Go.

---

## 3. Device Memory Adaptive Loading

Detect RAM:

```js
navigator.deviceMemory;
```

Example:

```js
if (navigator.deviceMemory < 2) {
  disableAnimations();
}
```

Great for older devices.

Used by:

- Facebook Lite
- Twitter Lite
- Instagram Lite

---

## 4. CPU Adaptive Loading

Detect logical CPU cores:

```js
navigator.hardwareConcurrency;
```

Example:

```js
if (navigator.hardwareConcurrency < 4) {
  disableHeavyEffects();
}
```

Used by:

- Airbnb search page
- Netflix video engine

---

## 5. Adaptive Image Loading

Serve smaller images to slow devices:

&nbsp;&nbsp;&nbsp; small.jpg&nbsp; 300w,&nbsp;&nbsp;&nbsp; medium.jpg 800w,&nbsp;&nbsp;&nbsp; large.jpg&nbsp; 1200w![Visualization](../../../../Assets/images/extracted/27-3-adaptive-loading-techniques-09f89c15-01.png)

Also:

- WebP for modern devices
- AVIF for latest browsers

Used by:

- Amazon
- Nike
- Booking.com

---

## 6. Adaptive JS Loading

Send lighter JS to weak devices.

Example:

- 4G → full React app
- 2G → server-rendered light HTML

Used by:

- Vercel
- Facebook Lite

---

## 7. Adaptive Video Streaming

Adaptive bitrate (ABR) streaming:

- HLS
- DASH

Video quality dynamically adjusts.

Used by:

- YouTube
- Netflix
- Prime Video
- Zoom
- Google Meet

---

## 8. Adaptive Fonts

Load lighter fonts based on connection:

```js
if (navigator.connection.saveData) {
  loadSystemFont();
} else {
  loadCustomFont();
}
```

Fonts are one of the biggest performance killers.

---

## 9. Adaptive Rendering

Reduce rendering cost:

- Simplify animations
- Reduce parallax
- Remove heavy shadows
- Reduce DOM depth

For low-end devices.

---

## 10. Adaptive Fetch

Reduce data fetched:

```js
if (navigator.connection.saveData) {
  fetch("/lightweight-api");
} else {
  fetch("/full-api");
}
```

Reduces payload size.

---

## Adaptive Loading — Real-World Examples

### Netflix

- Detects device performance
- Switches video quality
- Uses adaptive JS

### YouTube

- Uses AVIF, WebP, JPEG XL
- Adaptive video streaming
- Reduces UI complexity on weak devices

### Facebook

- Different app version for slow networks
- Adaptive JS bundle
- Adaptive image loading

### Amazon

- Adaptive product images
- Adaptive homepage rendering
- Adaptive checkout flow

---

## Benefits of Adaptive Loading

✅ Better mobile UX

✅ Better Web Vitals

✅ Better retention

✅ Better SEO

✅ Better performance in emerging markets

✅ Better inclusivity

---

## Common Mistakes

❌ Ignoring low-end devices

❌ Serving giant images to weak networks

❌ Loading heavy JS on 2G

❌ Not respecting Save Data

❌ Not testing with slow throttled network

Fixing these dramatically improves performance.

---

## Complexity Recap

### Code Splitting

- Time: O(chunks)
- Bundle size: Reduces dramatically
- Load time: Improves

### Tree Shaking

- Time: Build-time analysis
- Bundle size: Reduces
- Runtime: Faster JS execution

### Adaptive Loading

- Time: O(1) checks
- Runtime cost: Small
- Performance: Massive improvement

---

