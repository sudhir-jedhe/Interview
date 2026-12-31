# **Responsive Images — Complete Guide for React + TypeScript**

This web.dev article explains how to deliver images that are:

1. Responsive across mobile, tablet, and desktop.
2. Sharp on high-density displays.
3. Optimized for bandwidth and loading speed.
4. Accessible to screen-reader users.
5. Less likely to cause layout shifts.
6. Efficiently prioritized by the browser.

For senior frontend interviews, the important distinction is:

**Responsive CSS controls how an image is displayed. Responsive image attributes control which image file the browser downloads.**

These are two different optimizations.

## **1. Constrain images using CSS**

An image has intrinsic dimensions.

For example, an image might be 1920 × 1080 pixels. If the container is only 360 pixels wide, the image can overflow without responsive styling.

Use:

```css
img {
  max-inline-size: 100%;
  block-size: auto;
}
```

Equivalent physical properties:

```css
img {
  max-width: 100%;
  height: auto;
}
```

### **Why these properties?**

- `max-inline-size: 100%` prevents the image from becoming wider than its container.
- `block-size: auto` preserves the original aspect ratio.
- Logical properties such as `inline-size` and `block-size` adapt better to different writing directions.

Apply similar constraints to embedded media:

```css
img,
video,
iframe {
  max-inline-size: 100%;
}

img,
video {
  block-size: auto;
}
```

Note that `iframe` generally needs its own aspect-ratio or height strategy rather than `height: auto`.

## **2. Understand aspect-ratio**

Suppose your original image is:

```plaintext
Width: 1200px
Height: 800px

Aspect ratio: 3:2
```

But your card design requires a 2:1 image.

You can use:

```css
.image {
  width: 100%;
  aspect-ratio: 2 / 1;
}
```

However, changing the rendered aspect ratio without controlling how the image fits can distort it.

Use `object-fit`.

## **3. object-fit: contain vs cover**

**Original image**

Example source image.

[Golden Retriever Stops Dead in His Tracks at the Sight of a Tennis Ball Wonderland - Parade Pets](https://images.openai.com/static-rsc-4/ZRZqd5C2a1utAELF_xbhFNuC8lLALulFv3Jl8KVvKfRu-hbhcuzhgDhR4rccC5y9qa1P487V3_Sk0MdX0In0TUJCeL6dz2Munnd8FkVNE-UUzEC08fgxcIZlBXOItsWZ8Ch_hjWzIKeSkqGVhP5-JNGlTscjNgGj4lnUDpWq_6Y?purpose=inline)

**Cropped image**

Example of a tighter crop.

### `object-fit: contain`

```css
img {
  width: 100%;
  height: 200px;
  object-fit: contain;
}
```

- Preserves the complete image.
- May leave empty space.
- Useful for product images where the entire object must remain visible.

### `object-fit: cover`

```css
img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
```

- Preserves aspect ratio.
- Fills the entire container.
- Crops portions of the image.
- Useful for cards, profile banners, and thumbnails.

| Property              | contain         | cover      |
| --------------------- | --------------- | ---------- |
| Preserves ratio       | Yes             | Yes        |
| Shows complete image  | Yes             | Not always |
| Fills container       | Not necessarily | Yes        |
| May crop              | No              | Yes        |
| May leave empty space | Yes             | No         |

### `object-position`

Controls where the crop is focused.

```css
img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  object-position: top center;
}
```

Other examples:

```css
object-position: center;
object-position: left center;
object-position: right center;
object-position: 70% 30%;
```

This is especially useful when the important subject is not in the center of the original image.

## **4. Prevent layout shifts with width and height**

One of the most important performance techniques is reserving image space before the image downloads.

Consider:

```html
<img src="/images/product.webp" alt="Product" />
```

The browser may not know the image's dimensions immediately. When the image loads, the layout can change and move surrounding content.

This contributes to **Cumulative Layout Shift (CLS)**.

Instead, specify intrinsic dimensions:

```html
<img src="/images/product.webp" alt="Product" width="600" height="400" />
```

And use responsive CSS:

```css
img {
  max-inline-size: 100%;
  block-size: auto;
}
```

The browser knows the image's aspect ratio and can reserve space before downloading it.

**Important interview point:** HTML `width` and `height` attributes do not prevent responsive resizing. CSS can still control the rendered dimensions.

You can also reserve space using CSS:

```css
.product-image {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: contain;
}
```

## **5. Lazy loading images**

Suppose a page displays 50 product images.

If all images load immediately, the browser may download many images that the user never sees.

Use native lazy loading:

```html
<img
  src="/images/product-1.webp"
  alt="Product"
  width="300"
  height="200"
  loading="lazy"
/>
```

The browser delays fetching images that are far from the viewport until they are approaching visibility.

### **Eager vs lazy**

| Attribute         | Behavior                        | Usage                          |
| ----------------- | ------------------------------- | ------------------------------ |
| `loading="eager"` | Load without lazy-loading delay | Important above-the-fold image |
| `loading="lazy"`  | Defer off-screen image loading  | Below-the-fold content         |
| Omitted           | Browser default behavior        | Normal loading                 |

Example:

```typescript
function ProductGallery() {
  return (
    <div className="gallery">
      <img
        src="/images/featured.webp"
        alt="Featured product"
        width={600}
        height={400}
        loading="eager"
      />

      <img
        src="/images/product-2.webp"
        alt="Product two"
        width={300}
        height={200}
        loading="lazy"
      />

      <img
        src="/images/product-3.webp"
        alt="Product three"
        width={300}
        height={200}
        loading="lazy"
      />
    </div>
  );
}
```

**Senior-level warning:** Don't lazy-load the main hero or LCP image. Doing so can delay the largest contentful paint.

Also, avoid applying lazy loading indiscriminately to every image. The browser needs to discover important images early.

## **6. Fetch Priority**

The browser decides which resources should receive network priority.

For example, your page may need:

- Main JavaScript bundle.
- CSS.
- Fonts.
- Hero image.
- Product thumbnails.

If the hero image is the LCP element, you can give it higher fetch priority:

```html
<img
  src="/images/hero.webp"
  alt="Dashboard overview"
  width="1200"
  height="800"
  loading="eager"
  fetchpriority="high"
/>
```

React + TypeScript:

```typescript
function Hero() {
  return (
    <img
      src="/images/hero.webp"
      alt="Dashboard overview"
      width={1200}
      height={800}
      loading="eager"
      fetchPriority="high"
    />
  );
}
```

### **Fetch priority values**

| Value  | Meaning                    |
| ------ | -------------------------- |
| `high` | Increase relative priority |
| `low`  | Decrease relative priority |
| `auto` | Let the browser decide     |

Example of a less important image:

```typescript
<img
  src="/images/recommendation.webp"
  alt="Recommended item"
  width={300}
  height={200}
  fetchPriority="low"
/>
```

Use `high` sparingly. If too many resources are marked high, the browser loses the benefit of prioritization.

## **7. Preload important images**

Sometimes the browser cannot discover an important image early.

For example:

- CSS background image.
- Image inserted dynamically through JavaScript.
- Important image discovered late in the rendering process.

You can use preload:

```html
<link rel="preload" href="/images/hero.webp" as="image" fetchpriority="high" />
```

This tells the browser to fetch the image early.

### **Preload vs fetchpriority**

| Preload                           | Fetch priority                            |
| --------------------------------- | ----------------------------------------- |
| Helps discover a resource earlier | Changes relative fetching priority        |
| Uses a link element               | Can be used on an image element           |
| Useful for late-discovered images | Useful for prioritizing discovered images |

You can combine them:

```html
<link rel="preload" href="/images/hero.webp" as="image" fetchpriority="high" />

<img
  src="/images/hero.webp"
  alt="Hero"
  width="1200"
  height="800"
  fetchpriority="high"
/>
```

Be careful that the preload and image request match. Otherwise, the browser may make two downloads.

## **8. Responsive images using srcset**

This is one of the most important topics in the article.

Consider a website displaying the same image on three devices:

[Timeless Tajikistan Tour](https://images.openai.com/static-rsc-4/rum_kuN63UMgSZjUGGLz6UBCPGs2tfcEx561jL8LDgLOGmstY1gL0q-enkg69OTyekZQb8R9alL8JBKItpAxLtyc4a2QaQTmgVFLBOnA7H2ojO27gmIdmhgFZBH7znbjljHf4pfHoh9RS39-53Mua4Xn_5rb5TZb4nGQ3nlKPD8?purpose=inline)

**Mobile**

Small image

[Inicio | Soluciones integrales en de reforestación en Forester](https://images.openai.com/static-rsc-4/NT--ctVH89GCPEzd3eAhzupRCU6sgCVlqGLvjCfoEo4sQhxI7F5-oc5XH8KT3zaq8_C9fH2OQJMa5N_DHxlVB5kHRKseHS5iZLsfFa2zGoHZoTg46SxpGwlW19VGPCUF9NLp4hQSdSItAZM5pGT-pxv87STTwx4YWZG_u1WFngU?purpose=inline)

**Tablet**

Medium image

[4K Ultra HD USA Lake Reflection: Nature’s Majestic Panorama | 6144x3072 | Wallpaper Abyss](https://images.openai.com/static-rsc-4/uBe6KniWb5D9RTrd8fXEY7K5gXor8lCp0ny0B3_u-6LqyE6tqwPMc74Vi_Rj1Q1_IKRALKTyjUAgHOCiTAfF01vI7_Ytt3nTRwfQuKqtY4tpbXmw1uZjtYFqVwAiQefIb2eX3Lt5PPkdpdqihD7WG_IvpBQcXkQDYAh_KsFJ27g?purpose=inline)

**Desktop**

Large image

Without responsive image delivery, a mobile user might download the same large image used on desktop.

That wastes bandwidth.

Instead, provide multiple image files:

```plaintext
product-300.webp
product-600.webp
product-1200.webp
```

Then use `srcset`.

### **Width descriptors**

```html
<img
  src="/images/product-600.webp"
  alt="Product"
  width="600"
  height="400"
  srcset="
    /images/product-300.webp   300w,
    /images/product-600.webp   600w,
    /images/product-1200.webp 1200w
  "
/>
```

What does `300w` mean?

It tells the browser that this image file has an intrinsic width of 300 pixels.

The browser can choose a suitable candidate based on the image's expected display size, device pixel ratio, and other factors.

**Important:** When using width descriptors (`w`), provide `sizes` so the browser can estimate the rendered image width.

### **Understanding sizes**

```html
<img
  src="/images/product-600.webp"
  alt="Product"
  width="600"
  height="400"
  srcset="
    /images/product-300.webp   300w,
    /images/product-600.webp   600w,
    /images/product-1200.webp 1200w
  "
  sizes="
    (min-width: 66em) 33vw,
    (min-width: 44em) 50vw,
    100vw
  "
/>
```

Let's understand this:

| Viewport   | Expected image display width |
| ---------- | ---------------------------- |
| Above 66em | 33% of viewport width        |
| 44em–66em  | 50% of viewport width        |
| Below 44em | 100% of viewport width       |

For example:

```plaintext
Desktop:
Viewport = 1200px
Image display width = 400px

Tablet:
Viewport = 800px
Image display width = 400px

Mobile:
Viewport = 375px
Image display width = 375px
```

The browser chooses a candidate that is appropriate for the expected rendered width and pixel density.

**Remember:**

- `srcset` provides available image candidates.
- `sizes` describes the expected rendered width.
- `src` provides a fallback image URL.

## **9. Pixel density descriptors: 1x, 2x, 3x**

Some devices have high-density displays.

For example:

```plaintext
CSS display width = 300px
Device pixel ratio = 2

Required source width ≈ 600 physical pixels
```

A 300-pixel image may look blurry on a 2x display.

You can provide multiple density versions:

```html
<img
  src="/images/logo-300.png"
  srcset="
    /images/logo-300.png 1x,
    /images/logo-600.png 2x,
    /images/logo-900.png 3x
  "
  width="300"
  height="100"
  alt="Company logo"
/>
```

The browser chooses an appropriate image candidate for the display density.

### **Width descriptor vs density descriptor**

| Width descriptor              | Density descriptor                      |
| ----------------------------- | --------------------------------------- |
| `300w`, `600w`                | `1x`, `2x`, `3x`                        |
| Describes actual image width  | Describes pixel density                 |
| Used with `sizes`             | Does not use `sizes`                    |
| Useful for responsive layouts | Useful for fixed-size images like logos |

**Important:** Don't mix width descriptors and density descriptors in the same `srcset` list.

## **10. Accessible images: alt attribute**

The `alt` attribute provides alternative text when an image conveys meaningful content.

Meaningful image:

```html
<img
  src="/images/employee.webp"
  alt="Employee reviewing a financial dashboard"
  width="400"
  height="300"
/>
```

Decorative image:

```html
<img src="/images/decoration.webp" alt="" width="400" height="50" />
```

Why use an empty `alt`?

It tells assistive technology that the image is decorative and can be ignored.

Compare:

```html
<img src="/images/decoration.webp" />
```

```html
<img src="/images/decoration.webp" alt="" />
```

These are not equivalent.

| Attribute         | Meaning                                                              |
| ----------------- | -------------------------------------------------------------------- |
| Descriptive `alt` | Communicates image content                                           |
| `alt=""`          | Decorative image                                                     |
| Missing `alt`     | No explicit alternative text; may cause the filename to be announced |

For decorative images, CSS backgrounds are often more appropriate.

## **11. Background images and image-set()**

Sometimes an image is decorative and shouldn't be part of the document's meaningful content.

Use CSS:

```css
.hero {
  background-image: url("/images/hero-small.webp");
}
```

For high-density displays, use `image-set()`:

```css
.hero {
  background-image: image-set(
    url("/images/hero-small.webp") 1x,
    url("/images/hero-medium.webp") 2x,
    url("/images/hero-large.webp") 3x
  );
}
```

The browser can choose a suitable image based on device pixel density.

Unlike an HTML `<img>`, a CSS background does not provide meaningful alternative text. Don't use it for important content images.

## **12. The picture element — art direction**

The article finishes by introducing another important HTML feature: `<picture>`.

`srcset` generally selects between different resolutions or widths of the same image.

But sometimes you want completely different image compositions on different screen sizes.

This is called **art direction**.

For example:

- Desktop: wide landscape image.
- Mobile: portrait image with the subject positioned differently.

Use `<picture>`:

```html
<picture>
  <source media="(max-width: 600px)" srcset="/images/mobile-hero.webp" />

  <source media="(min-width: 601px)" srcset="/images/desktop-hero.webp" />

  <img
    src="/images/desktop-hero.webp"
    alt="Financial dashboard overview"
    width="1200"
    height="600"
  />
</picture>
```

The browser evaluates the `<source>` elements and selects an appropriate candidate. The `<img>` provides the fallback and carries the alternative text.

### **picture vs srcset**

| `srcset`                          | `<picture>`                                   |
| --------------------------------- | --------------------------------------------- |
| Different resolutions of an image | Different image sources or compositions       |
| Browser chooses a suitable size   | Developer defines source-selection conditions |
| Uses `img`                        | Uses `source` and `img`                       |
| Resolution switching              | Art direction and format selection            |

### **Supporting modern image formats**

You can also use `<picture>` to offer modern formats with fallbacks:

```html
<picture>
  <source type="image/avif" srcset="/images/product.avif" />

  <source type="image/webp" srcset="/images/product.webp" />

  <img
    src="/images/product.jpg"
    alt="Product photograph"
    width="600"
    height="400"
    loading="lazy"
  />
</picture>
```

The browser selects a supported source, falling back to the JPEG image when necessary.

## **13. Complete responsive image component in React + TypeScript**

Let's build a reusable component suitable for an application containing product cards, transaction attachments, and dashboard images.

**File:&#x20;**`ResponsiveImage.tsx`

```typescript
import React from "react";

type ImageSource = {
  srcSet: string;
  media?: string;
  type?: string;
};

type ResponsiveImageProps = {
  src: string;
  alt: string;

  width: number;
  height: number;

  srcSet?: string;
  sizes?: string;

  sources?: ImageSource[];

  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";

  fit?: "contain" | "cover" | "fill" | "none";
  className?: string;
};

export function ResponsiveImage({
  src,
  alt,
  width,
  height,
  srcSet,
  sizes,
  sources = [],
  loading = "lazy",
  fetchPriority = "auto",
  fit = "cover",
  className,
}: ResponsiveImageProps) {
  return (
    <picture>
      {sources.map((source, index) => (
        <source
          key={index}
          srcSet={source.srcSet}
          media={source.media}
          type={source.type}
        />
      ))}

      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        srcSet={srcSet}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        className={className}
        style={{
          width: "100%",
          height: "auto",
          aspectRatio: `${width} / ${height}`,
          objectFit: fit,
        }}
      />
    </picture>
  );
}
```

Usage:

```typescript
<ResponsiveImage
  src="/images/product-600.webp"
  srcSet="
    /images/product-300.webp 300w,
    /images/product-600.webp 600w,
    /images/product-1200.webp 1200w
  "
  sizes="
    (min-width: 1024px) 33vw,
    (min-width: 640px) 50vw,
    100vw
  "
  alt="Wireless keyboard"
  width={600}
  height={400}
  loading="lazy"
  fit="contain"
/>
```

For a hero image:

```typescript
<ResponsiveImage
  src="/images/hero.webp"
  alt="Dashboard overview"
  width={1200}
  height={600}
  loading="eager"
  fetchPriority="high"
  fit="cover"
/>
```

One production consideration: the component should not default every image to lazy loading if it might be used for an above-the-fold image. Make the loading behavior explicit at the point of use.

## **14. Common production scenarios and edge cases**

| Scenario                    | Recommended approach                                    |
| --------------------------- | ------------------------------------------------------- |
| Product image               | `srcset`, `sizes`, `object-fit: contain`                |
| Hero/LCP image              | Eager loading, possibly high priority                   |
| Image gallery below fold    | Lazy loading                                            |
| Profile avatar              | Fixed dimensions, `object-fit: cover`                   |
| Decorative banner           | CSS background                                          |
| Mobile-specific composition | `<picture>`                                             |
| High-density logo           | Density-based `srcset`                                  |
| Unknown image dimensions    | Obtain dimensions or use a known aspect ratio           |
| Image loaded from CMS       | Include intrinsic dimensions and responsive constraints |

### **Edge case 1: Broken images**

```typescript
import { useState } from "react";

function ProductImage() {
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={
        failed
          ? "/images/fallback.webp"
          : "/images/product.webp"
      }
      alt="Product"
      width={300}
      height={200}
      onError={() => setFailed(true)}
    />
  );
}
```

In production, avoid a fallback URL that itself repeatedly fails. You can also render a placeholder component when the image fails.

### **Edge case 2: Image loading races**

Suppose a user selects product A, then quickly selects product B.

If the image loading or processing logic is asynchronous, an older result must not overwrite the newer selection.

Use a request identifier or cancellation mechanism for asynchronous processing.

### **Edge case 3: Very large images**

Don't load a 5000 × 4000 image into a 300 × 200 product card when an optimized thumbnail is available.

Generate image variants on the server or through an image CDN.

### **Edge case 4: Lazy loading and infinite scroll**

For an infinite-scroll product listing:

- Use stable React keys.
- Lazy-load images below the fold.
- Include dimensions to reserve space.
- Consider virtualization for very large lists.
- Avoid eagerly loading every image in every page.

### **Edge case 5: Preload and responsive srcset**

If you preload a responsive image, you can use `imagesrcset` and `imagesizes`:

```html
<link
  rel="preload"
  as="image"
  imagesrcset="
    /images/hero-600.webp 600w,
    /images/hero-1200.webp 1200w
  "
  imagesizes="100vw"
  fetchpriority="high"
/>
```

This allows the browser to select an appropriate responsive candidate for the preload. Make sure the eventual image uses matching source candidates and sizing information to avoid duplicate downloads.

## **15. Senior frontend interview questions**

**Q1. What is the difference between responsive CSS and responsive images?**

Responsive CSS controls the rendered dimensions. `srcset` and `sizes` help the browser select an appropriately sized image file.

**Q2. Why should we specify image width and height?**

To allow the browser to reserve space based on the intrinsic aspect ratio and reduce layout shifts.

**Q3. What is the difference between&#x20;**`object-fit: cover`**&#x20;and&#x20;**`contain`**?**

`cover` fills the container and crops. `contain` shows the complete image and may leave empty space.

**Q4. Should we lazy-load the LCP image?**

Generally, no. It should be discovered and loaded early. Consider eager loading and high fetch priority when appropriate.

**Q5. What is the difference between&#x20;**`loading="lazy"`**&#x20;and&#x20;**`fetchpriority="low"`**?**

Lazy loading delays resource discovery/fetching until the image approaches the viewport. Low priority influences the priority of a discovered request.

**Q6. What is the difference between&#x20;**`srcset`**&#x20;and&#x20;**`sizes`**?**

`srcset` provides image candidates. `sizes` tells the browser the expected rendered width when using width descriptors.

**Q7. Can we mix&#x20;**`300w`**&#x20;and&#x20;**`2x`**&#x20;in the same srcset?**

No. Use either width descriptors or density descriptors for a given `srcset`.

**Q8. What is the difference between&#x20;**`<picture>`**&#x20;and&#x20;**`<img>`**?**

`img` displays an image. `picture` provides alternative sources and conditions for selecting an image.

**Q9. Why is an empty alt different from a missing alt?**

An empty alt explicitly identifies a decorative image. Missing alt does not provide that instruction to assistive technology.

**Q10. How would you optimize a page with 100 product images?**

- Use appropriately sized image variants.
- Use `srcset` and `sizes`.
- Lazy-load images below the fold.
- Reserve image dimensions.
- Use a suitable object-fit.
- Virtualize very large lists if needed.
- Measure network usage and rendering performance.

## **16. Check your understanding**

**Responsive images quiz**

0/8 answered

**1. Which CSS property prevents an image from overflowing its container?**

min-inline-size

max-inline-size

object-position

**2. Which object-fit value preserves the whole image?**

cover

fill

contain

**3. Why specify width and height on an image?**

Prevent all image resizing

Reserve layout space and reduce CLS

Disable lazy loading

**4. Should the main LCP hero image usually be lazy-loaded?**

Yes, always

No, load it eagerly when appropriate

Only on desktop

**5. What does srcset provide?**

Alternative image candidates

CSS breakpoints

Alternative text

**6. When using width descriptors such as 300w, which attribute provides the expected rendered width?**

alt

sizes

loading

**7. What is the main purpose of the picture element?**

Add image animation

Art direction and alternative image sources

Automatically compress images

**8. What does alt="" indicate?**

Image failed

Decorative image

Image is lazy-loaded

Check answers

## **17. Practical implementation checklist**

- Add responsive image CSS.
- Use width and height attributes.
- Use `object-fit` and `object-position`.
- Lazy-load below-the-fold images.
- Keep the LCP image eager.
- Use fetch priority selectively.
- Add `srcset` and `sizes`.
- Test 1x, 2x and 3x display densities.
- Use `<picture>` for art direction and format fallbacks.
- Add meaningful alt text or an empty alt for decorative images.
- Optimize image file sizes and formats.
- Test mobile network performance and CLS.

**Final takeaway:** Responsive images are not just about making an image fit the screen. They are about delivering the right image, at the right dimensions, with the right priority, while preserving accessibility and layout stability.

A useful next project would be a complete React image gallery with responsive `srcset`, `<picture>`, lazy loading, infinite scrolling, and image error handling.
