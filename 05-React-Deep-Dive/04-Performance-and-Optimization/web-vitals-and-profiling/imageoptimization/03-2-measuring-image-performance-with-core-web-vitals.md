# 2. Measuring Image Performance with Core Web Vitals

## Largest Contentful Paint (LCP)

Measures:

```text
Time until largest visible element appears
```

Good:

```text
< 2.5 seconds
```

The LCP element is often a hero image.

***

## Cumulative Layout Shift (CLS)

Measures:

```text
Visual stability
```

Good:

```text
< 0.1
```

Images without dimensions commonly cause CLS problems.

***

## Interaction to Next Paint (INP)

Measures:

```text
Responsiveness after interaction
```

Good:

```text
< 200 ms
```

Heavy image processing and decoding can indirectly affect responsiveness.

***

## Monitoring Tools

```text
Chrome DevTools
Lighthouse
PageSpeed Insights
WebPageTest
RUM Platforms
```

Lighthouse and DevTools are commonly used to identify LCP elements and layout-shift contributors.

***

