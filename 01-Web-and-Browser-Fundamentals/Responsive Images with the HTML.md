This can be implemented using **Responsive Images with the HTML&#x20;**`<picture>`**&#x20;element and CSS media queries**.

The requirement is to display different foreground images depending on the device or viewport size.

- Mobile → Display mobile-specific foreground image.
- Desktop/Laptop → Display desktop-specific foreground image.
- Tablet → Display the appropriate image based on the agreed breakpoint.

## **1. Best approach: HTML&#x20;**`<picture>`**&#x20;element**

The `<picture>` element allows the browser to select an appropriate image based on media queries.

**React example:**

```javascript
function HeroSection() {
  return (
    <section className="hero">
      <picture>
        {/* Mobile image */}
        <source
          media="(max-width: 767px)"
          srcSet="/images/hero-mobile.png"
        />

        {/* Tablet image */}
        <source
          media="(max-width: 1024px)"
          srcSet="/images/hero-tablet.png"
        />

        {/* Desktop fallback */}
        <img
          src="/images/hero-desktop.png"
          alt="Banking dashboard illustration"
          className="hero-image"
        />
      </picture>
    </section>
  );
}

export default HeroSection;
```

**CSS:**

```css
.hero {
  width: 100%;
  overflow: hidden;
}

.hero-image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}
```

The browser selects the matching image source. The final `<img>` is the fallback when no source media condition matches.

## **2. How does it work?**

**Mobile**

Up to 767px

[A Bank 3D Illustrations :: Behance](https://images.openai.com/static-rsc-4/cjUXhDi5LGrrMscHLuFLLkgGP80PwWiOLnU2jHzuFcUQdklKF_V2fm4JaOnmb1dsfeiPWb_LVNNNqrpxWw1h8ZFoABSMXY_--F-ehG7J5qxBrKDhejeIGUju3gxlGiXdfBD7rbSIHXA0Zxp21YhslhtCBTB4hef2fvcz_6QR2vU?purpose=inline)

[behance.net](https://www.behance.net/gallery/145028679/A-Bank-3D-Illustrations?utm_source=chatgpt.com)

hero-mobile.png

**Tablet**

768px–1024px

[SecurePay-Banking Dashboard :: Behance](https://images.openai.com/static-rsc-4/Jm9FreLQ0F8hJ4Pn_QNIsi-khtJ2hc-ztpNJZK5y12yPF-KNyjRmwlW1p5l5ZccMM6gV9qX9RaKYMJqDnehSLJXV5Km_bQXfeuExHUMHUbsJ8FOKsaEnjwembEdZoMqrnoKwM9LUWQtgVmvOW9HKR1AsVGEyn93c_VRJ_mXIXyA?purpose=inline)

[behance.net](https://www.behance.net/gallery/156696395/SecurePay-Banking-Dashboard?utm_source=chatgpt.com)

hero-tablet.png

**Desktop / Laptop**

Above 1024px

[klikBCA - Banking Dashboard Redesign by Bagdja Salim on Dribbble](https://images.openai.com/static-rsc-4/d0yhBJjSREKgf8dU_cIB04JU6ZfixKM_LXOuDPdfWsugVXd71oA3_t-TgRM0RjJS6vmzezQhqgSeM9DCG_KTCOGJ-bFMd8G4CwZzvSs4TRd2P3YB0j-_fOH-r8dFf1S31-6_LRcIMNwGhdxphBmK2Xbaf0IWmt140b3V1cwiSZw?purpose=inline)

[dribbble.com](https://dribbble.com/shots/25259639-klikBCA-Banking-Dashboard-Redesign?utm_source=chatgpt.com)

hero-desktop.png

## **3. Alternative approach: CSS Media Queries**

You can also implement this using CSS background images.

```javascript
function HeroSection() {
  return (
    <section className="hero-banner">
      <h1>Welcome to MyBank</h1>
      <p>Manage your finances securely.</p>
    </section>
  );
}
```

```css
.hero-banner {
  min-height: 450px;
  background-image: url("/images/hero-desktop.png");
  background-size: cover;
  background-position: center;
}

@media (max-width: 1024px) {
  .hero-banner {
    background-image: url("/images/hero-tablet.png");
  }
}

@media (max-width: 767px) {
  .hero-banner {
    min-height: 300px;
    background-image: url("/images/hero-mobile.png");
  }
}
```

**When to use which?**

| Requirement                         | Recommended approach     |
| ----------------------------------- | ------------------------ |
| Meaningful foreground image         | `<picture>`              |
| Decorative background image         | CSS media queries        |
| Different image crops for devices   | `<picture>`              |
| Background banner with text overlay | CSS background image     |
| Image accessibility with alt text   | `<picture>` with `<img>` |

## **4. Important senior-level consideration**

Don't detect mobile or desktop using JavaScript unnecessarily.

Avoid:

```javascript
const isMobile = window.innerWidth < 768;
```

Why?

- Requires resize handling.
- Can cause unnecessary re-renders.
- Can create server-side rendering hydration issues.
- CSS and HTML already support responsive image selection.

Prefer browser-native responsive image features.

Also consider:

- Use appropriate image dimensions for each device.
- Use WebP or AVIF where supported.
- Avoid unnecessarily downloading large desktop images on mobile.
- Use `loading="lazy"` for below-the-fold images.
- Keep the correct `alt` text.
- Test at different viewport widths, not only device names.

## **5. How to test responsive behavior?**

Use Chrome DevTools:

1. Open your webpage.
2. Right-click → Inspect.
3. Enable Device Toolbar (`Cmd + Shift + M` on Mac).
4. Select mobile, tablet and desktop viewport sizes.
5. Verify the correct image appears.
6. Check image scaling, cropping and layout.
7. Inspect Network tab to verify which image is downloaded.

## **6. Interview-ready answer**

I would implement this using the HTML picture element with media queries.

For example, I would define separate image sources for mobile, tablet and desktop using the source element and its media attribute.

The browser automatically selects the appropriate image based on the viewport width.

I would use CSS properties like width, height, object-fit and object-position to make sure the image scales properly without distortion.

If the image is decorative and used as a background, I would use CSS media queries with background-image instead.

I prefer the picture element for meaningful foreground images because it supports responsive image selection, accessibility through alt text and better control over image loading.

Finally, I would validate the behavior using Chrome DevTools across different viewport sizes and check the Network tab to ensure mobile devices are not downloading unnecessarily large desktop images.

**Remember for interviews:**

- `<picture>` → Different image files for different viewport sizes.
- `srcset` + `sizes` → Different image resolutions based on display requirements.
- CSS media queries → Responsive layout and decorative backgrounds.
- `object-fit` → Controls how an image fits its container.

Yes. Both `srcset`**&#x20;and&#x20;**`<picture>` are HTML responsive image techniques. They help browsers deliver appropriate images based on screen size, resolution and device requirements.

However, they solve slightly different problems.

## **1. What is&#x20;**`srcset`**?**

`srcset` is an HTML attribute that allows us to provide multiple versions of the same image in different resolutions or widths.

The browser automatically selects the most appropriate image.

**Example:**

```html
<img
  src="image-800.jpg"
  srcset="
    image-400.jpg 400w,
    image-800.jpg 800w,
    image-1200.jpg 1200w
  "
  sizes="(max-width: 600px) 100vw,
         (max-width: 1024px) 80vw,
         60vw"
  alt="Banking dashboard"
/>
```

Here:

- `400w` → Image is 400 pixels wide.
- `800w` → Image is 800 pixels wide.
- `1200w` → Image is 1200 pixels wide.
- `sizes` tells the browser approximately how much screen width the image will occupy.

The browser selects an appropriate source based on the available candidates, layout size and device characteristics.

**Benefit:** We avoid unnecessarily downloading large images on smaller screens.

## **2. What is the&#x20;**`<picture>`**&#x20;tag?**

The `<picture>` element allows us to provide different image files based on media queries or image formats.

It is especially useful when the mobile and desktop images have different compositions or crops.

**Example:**

```html
<picture>
  <!-- Mobile image -->
  <source
    media="(max-width: 767px)"
    srcset="mobile-banner.jpg"
  />

  <!-- Tablet image -->
  <source
    media="(max-width: 1024px)"
    srcset="tablet-banner.jpg"
  />

  <!-- Desktop fallback -->
  <img
    src="desktop-banner.jpg"
    alt="Banking application banner"
  />
</picture>
```

The browser evaluates the source elements in order and uses the first matching source.

## **3. Difference between&#x20;**`srcset`**&#x20;and&#x20;**`<picture>`

| `srcset`                                | `<picture>`                                        |
| --------------------------------------- | -------------------------------------------------- |
| Attribute of `<img>`                    | HTML element                                       |
| Provides multiple image candidates      | Provides multiple source alternatives              |
| Commonly used for different resolutions | Commonly used for different image crops or formats |
| Works with `sizes`                      | Works with `<source>` and `media`                  |
| Browser selects a suitable candidate    | Browser selects the first matching source          |

## **4. Real-world React example**

Suppose you are developing a banking website.

The design team provides:

- Mobile banner: Portrait image.
- Tablet banner: Medium landscape image.
- Desktop banner: Wide landscape image.

React implementation:

```javascript
function HeroBanner() {
  return (
    <section className="hero">
      <picture>
        <source
          media="(max-width: 767px)"
          srcSet="/images/mobile-banner.webp"
        />

        <source
          media="(max-width: 1024px)"
          srcSet="/images/tablet-banner.webp"
        />

        <img
          src="/images/desktop-banner.webp"
          alt="Manage your banking and investments"
          className="hero-image"
        />
      </picture>
    </section>
  );
}
```

CSS:

```css
.hero-image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
}
```

## **5. Advanced: Using&#x20;**`<picture>`**&#x20;for WebP and fallback formats**

You can also provide modern image formats to improve performance.

```html
<picture>
  <source
    type="image/avif"
    srcset="banner.avif"
  />

  <source
    type="image/webp"
    srcset="banner.webp"
  />

  <img
    src="banner.jpg"
    alt="Banking dashboard"
  />
</picture>
```

The browser selects a supported format and falls back to the JPEG image if necessary.

## **6. How do you test this?**

Using Chrome DevTools:

1. Open the website.
2. Inspect the image element.
3. Check its `srcset`, `sizes` or `<picture>` sources.
4. Enable Device Toolbar.
5. Change viewport width.
6. Open the Network tab and filter by Img.
7. Verify which image resource is downloaded.

## **7. Interview-ready answer**

Yes, I have worked with the concepts of responsive images using srcset and the picture element.

The srcset attribute allows us to provide multiple resolutions of the same image, and the browser selects an appropriate image based on the display requirements.

The picture element is useful when we want to display completely different images based on media queries, such as a portrait image on mobile and a landscape image on desktop.

For example, in a banking application, I can provide separate mobile, tablet and desktop banners using the picture element.

I use srcset for resolution optimization and picture for art direction or format selection. This helps improve image loading performance and user experience across different devices.

## **8. Senior-level interview trick question**

**Interviewer:** If you already have CSS media queries, why do you need `srcset` or `<picture>`?

**Answer:**

CSS media queries mainly control presentation and layout. The picture element and srcset provide browser-native image source selection.

They help the browser choose an appropriate image resource rather than simply resizing one large image for every device.

**Remember:**

- `srcset` = Same image, different resolutions.
- `<picture>` = Different image sources, crops or formats.
- `sizes` = Expected rendered image width.
- CSS media queries = Responsive styling.
