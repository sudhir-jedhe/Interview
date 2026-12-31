# 1. LCP (Largest Contentful Paint)

### What It Measures

```text
How quickly the main content
becomes visible
```

Google's "good" threshold:

```text
< 2.5 seconds
```

[\[melotools.com\]](https://melotools.com/guide/image-optimization-core-web-vitals), [\[imgfast.com\]](https://imgfast.com/learn/performance/core-vitals), [\[digitalapplied.com\]](https://www.digitalapplied.com/blog/core-web-vitals-2026-inp-lcp-cls-optimization-guide)

---

## Typical LCP Element

Usually:

```text
Hero Image
Banner
Product Image
Featured Image
```

Images frequently become the LCP element of a page. [\[corewebvitals.io\]](https://www.corewebvitals.io/pagespeed/optimize-images-for-core-web-vitals), [\[imgcraftlab.com\]](https://www.imgcraftlab.com/blog/core-web-vitals-image-optimization)

---

## Bad Example

hero-10mb.jpg![Visualization](../../../Assets/images/extracted/02-1-lcp-largest-contentful-paint-a0616c09-01.png)

Problems:

```text
❌ Huge file
❌ Slow download
❌ Poor mobile performance
❌ LCP > 4s
```

[\[imgfast.com\]](https://imgfast.com/learn/performance/core-vitals), [\[melotools.com\]](https://melotools.com/guide/image-optimization-core-web-vitals)

---

## Improve LCP

### Use Modern Formats

```text
AVIF
WebP
```

[\[imgfast.com\]](https://imgfast.com/learn/performance/core-vitals), [\[imgcraftlab.com\]](https://www.imgcraftlab.com/blog/core-web-vitals-image-optimization)

### Compress Images

```text
Before : 5 MB
After  : 250 KB
```

[\[imgfast.com\]](https://imgfast.com/learn/performance/core-vitals), [\[melotools.com\]](https://melotools.com/guide/image-optimization-core-web-vitals)

### Preload Hero Image

hero.webp![Visualization](../../../Assets/images/extracted/02-1-lcp-largest-contentful-paint-a0616c09-02.png)

Preloading allows the browser to begin downloading critical images earlier. [\[imgfast.com\]](https://imgfast.com/learn/performance/core-vitals), [\[imgcraftlab.com\]](https://www.imgcraftlab.com/blog/core-web-vitals-image-optimization)

---

