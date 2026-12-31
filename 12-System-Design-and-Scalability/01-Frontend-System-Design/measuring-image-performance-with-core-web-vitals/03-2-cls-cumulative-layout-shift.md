# 2. CLS (Cumulative Layout Shift)

### What It Measures

```text
Unexpected page movement
while loading
```

Good score:

```text
< 0.1
```

[\[melotools.com\]](https://melotools.com/guide/image-optimization-core-web-vitals), [\[digitalapplied.com\]](https://www.digitalapplied.com/blog/core-web-vitals-2026-inp-lcp-cls-optimization-guide), [\[imgcraftlab.com\]](https://www.imgcraftlab.com/blog/core-web-vitals-image-optimization)

---

## Classic Problem

Bad:

hero.jpg![Visualization](../../../Assets/images/extracted/03-2-cls-cumulative-layout-shift-f5ae4ff3-01.png)

Browser doesn't know:

```text
Width?
Height?
```

Page renders:

```text
Text
 ↓

Image arrives

Everything jumps
```

Layout shifts caused by images without dimensions are a common source of CLS problems. [\[melotools.com\]](https://melotools.com/guide/image-optimization-core-web-vitals), [\[corewebvitals.io\]](https://www.corewebvitals.io/pagespeed/optimize-images-for-core-web-vitals), [\[imgfast.com\]](https://imgfast.com/learn/performance/core-vitals)

---

## Fix

hero.jpg![Visualization](../../../Assets/images/extracted/03-2-cls-cumulative-layout-shift-f5ae4ff3-02.png)

or

```css
img {
  aspect-ratio: 16/9;
}
```

Explicit dimensions or aspect ratios reserve space before the image loads. [\[melotools.com\]](https://melotools.com/guide/image-optimization-core-web-vitals), [\[corewebvitals.io\]](https://www.corewebvitals.io/pagespeed/optimize-images-for-core-web-vitals)

---

