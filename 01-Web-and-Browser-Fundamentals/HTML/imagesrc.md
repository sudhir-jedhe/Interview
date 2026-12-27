In a React application, I manage responsive images using **HTML&#x20;**`<picture>`**,&#x20;**`<source>`**,&#x20;**`srcSet`**,&#x20;**`sizes`**, and CSS media queries**, depending on the requirement.

There are two different scenarios:

1. Same image, but different resolutions for different screen sizes.
2. Completely different images for desktop, tablet and mobile.

## **1. Same image with different resolutions**

Suppose we have a banking application banner. The image is the same, but we want a smaller image for mobile to improve performance.

Use `srcSet` and `sizes`.

```javascript
function ResponsiveImage() {
  return (
    <img
      src="/images/banner-1200.jpg"
      srcSet="
        /images/banner-480.jpg 480w,
        /images/banner-768.jpg 768w,
        /images/banner-1200.jpg 1200w
      "
      sizes="(max-width: 480px) 100vw,
             (max-width: 768px) 100vw,
             80vw"
      alt="Banking dashboard banner"
    />
  );
}
```

**How it works:**

- `srcSet` provides multiple image files with their intrinsic widths.
- `sizes` tells the browser how much layout width the image will occupy.
- The browser chooses a suitable source based on viewport, layout size and device pixel ratio.

## **2. Different images for desktop, tablet and mobile**

Suppose the requirement is:

- Desktop: Large promotional banner.
- Tablet: Medium promotional banner.
- Mobile: Completely different promotional banner.

Use the HTML `<picture>` element.

[Case Study: Finex Credit Union Thinks Big with Their New Website](https://images.openai.com/static-rsc-4/dvMGIHRuWxC5YdDkLndzUg-4oO_LTuMBkm_CCIh4X4Enznz-FmKqv_a8d7FCoHZGPr4fv6vDG2p53LocKgIiKqEk_Dtp5mkYDpm3pInhgU8s4GY1almrTIZrlXgotY41zheA0WBNbbkWxkydgyivzWPsn9zWS1x9xtABWMy0a2U?purpose=inline)

[The perfect apps for everyone at your Christmas dinner table](https://images.openai.com/static-rsc-4/cPjmuFyG32z_H-_am9ihmLwriV73rcGExXEnRrEDHzFQGFrh72I-S1ss4sZ3wsNO_3ARcuQvrP9gWSK9YwZm61cd8t_nSDY5W1Dwck2sTcFaFbOwQJD3fuWUVbzPnL1uBdIhV0GuVslZFF-eExsUH_dWVRGGuLOsHBml41eZhwY?purpose=inline)

[Swaziland Building Society (@SBSswaziland) on X](https://images.openai.com/static-rsc-4/wfKzUEGuqg5J8K3Q_annWoSOdrqtX-cGRRWq2kvSV5CD0TTOOakbGAz3A-MAg0PfDkXbWRvyqUSOehCsWe6tJjqIXY0iT6pg1JGk61H0s4-4bw9ltflC6DVUpPSF0-ZPHa5nFCjusfC56ETHeQMbpMy9fPIfkI5KHIKkdqIktVk?purpose=inline)

9

```javascript
function ResponsiveBanner() {
  return (
    <picture>
      {/* Mobile */}
      <source
        media="(max-width: 480px)"
        srcSet="/images/banner-mobile.jpg"
      />

      {/* Tablet */}
      <source
        media="(max-width: 1024px)"
        srcSet="/images/banner-tablet.jpg"
      />

      {/* Desktop fallback */}
      <img
        src="/images/banner-desktop.jpg"
        alt="Banking promotional banner"
        className="banner"
      />
    </picture>
  );
}
```

```css
.banner {
  width: 100%;
  height: auto;
  display: block;
}
```

**How it works:**

| Screen size  | Image loaded  |
| ------------ | ------------- |
| Up to 480px  | Mobile image  |
| 481px–1024px | Tablet image  |
| Above 1024px | Desktop image |

The browser evaluates `<source>` elements in order and selects the first matching supported source. The `<img>` provides the fallback.

## **3. Alternative: CSS media queries**

You can also achieve this using CSS background images.

```css
.banner {
  background-image: url("/images/desktop.jpg");
  background-size: cover;
  background-position: center;
  height: 400px;
}

@media (max-width: 1024px) {
  .banner {
    background-image: url("/images/tablet.jpg");
  }
}

@media (max-width: 480px) {
  .banner {
    background-image: url("/images/mobile.jpg");
    height: 200px;
  }
}
```

```javascript
function Banner() {
  return <div className="banner" role="img" aria-label="Banking promotional banner" />;
}
```

Use CSS backgrounds for decorative images. For meaningful content images, prefer `<picture>` and `<img>` with appropriate alternative text.

## **4. Which approach would you choose?**

| Requirement                           | Recommended approach             |
| ------------------------------------- | -------------------------------- |
| Same image, different resolutions     | `srcSet` + `sizes`               |
| Different image for mobile/desktop    | `<picture>` + `<source>`         |
| Decorative background images          | CSS media queries                |
| Art direction (different crop/design) | `<picture>`                      |
| Image optimization                    | WebP / AVIF + responsive sources |

## **5. Senior-level interview considerations**

In a production React application, I also consider:

1. **Lazy loading:** Use `loading="lazy"` for below-the-fold images.
2. **Priority loading:** Use `fetchPriority="high"` for an important above-the-fold hero image when appropriate.
3. **Modern formats:** Prefer AVIF or WebP with suitable fallbacks.
4. **CLS prevention:** Set image width and height or an aspect ratio to reserve layout space.
5. **Accessibility:** Always provide meaningful `alt` text.
6. **Performance:** Avoid downloading unnecessarily large images on mobile.

Example:

```javascript
<img
  src="/images/banner.webp"
  alt="Account overview"
  width="1200"
  height="500"
  loading="lazy"
/>
```

Do not lazy-load the main LCP hero image if it is needed immediately.

## **6. Interview-ready answer**

In my React applications, I handle responsive images using the picture element, srcSet, sizes and CSS media queries.

If the same image needs to be displayed at different resolutions, I use srcSet and sizes so the browser can select an appropriate image based on the viewport and device requirements.

If the requirement is to display completely different images for desktop, tablet and mobile, I use the picture element with multiple source tags and media conditions.

I also focus on performance by using WebP or AVIF formats, lazy loading for below-the-fold images, appropriate image dimensions to prevent layout shifts, and meaningful alt attributes for accessibility.

For important above-the-fold images, I prioritize loading to improve LCP.

**Senior interview follow-up:** What is the difference between `srcSet` and `<picture>`? Why would you use one instead of the other?
