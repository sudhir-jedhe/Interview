# **Resource Hints: DNS Prefetch, Preconnect, Prefetch, Prerender and Preload**

This is an important senior React performance topic. Resource hints allow developers to tell the browser which resources or destinations are likely to be needed, so the browser can start work earlier.

The goal is to reduce waiting time during navigation and resource loading.

**Important modern update:** The 2019 article explains four hints, but modern performance engineering also needs `preload`, `modulepreload`, and the newer Speculation Rules API. Also, legacy `rel="prerender"` should not be treated as the modern way to prerender pages.

## **1. What are Resource Hints?**

Suppose a user opens your React application:

```plaintext
https://myapp.com/dashboard
```

The dashboard needs:

- JavaScript from `cdn.myapp.com`
- Fonts from `fonts.example.com`
- Images from `images.myapp.com`
- A possible next page: `/analytics`

Normally, the browser discovers resources as it parses HTML, CSS and JavaScript.

Resource hints let us give the browser a head start.

**Resource hint categories**

**DNS Prefetch**

Resolve the domain name.

**Preconnect**

Resolve DNS and establish a connection.

**Prefetch**

Download a resource likely to be needed later.

**Preload**

Fetch a resource needed by the current page with high priority.

**Prerender / Speculation Rules**

Prepare a likely future navigation, potentially including rendering.

A crucial distinction:

- `preload` is generally for the current page.
- `prefetch` is generally for a future navigation or future use.
- `preconnect` prepares a network connection, not a downloaded resource.

## **2. DNS Prefetch**

**Problem:** Your application loads resources from another domain.

Before downloading a resource, the browser may need to resolve its hostname into an IP address.

Example:

```html
<link rel="dns-prefetch" href="//images.example.com" />
```

The browser can resolve the hostname before it actually needs the image.

### **React application example**

Your dashboard loads images from a CDN.

Add this to `index.html`:

```html
<head>
  <link rel="dns-prefetch" href="//images.example.com" />
</head>
```

**When should you use it?**

- Third-party image domains.
- Analytics domains.
- External resource hosts.
- Domains that are likely to be used later.

Don't add dozens of DNS hints indiscriminately. They create unnecessary work.

## **3. Preconnect**

DNS prefetch performs DNS resolution.

Preconnect goes further by attempting to establish the connection.

For HTTPS, this generally includes:

1. DNS lookup.
2. TCP connection, where applicable.
3. TLS negotiation.

Example:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />

<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
```

Why `crossorigin` for fonts?

Cross-origin font requests generally use CORS. The preconnect should use compatible connection credentials mode so the browser can reuse the connection for the font request.

### **React example**

For a page using external fonts:

```html
<head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />

  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />

  <link
    href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap"
    rel="stylesheet"
  />
</head>
```

**Senior-level consideration:** Preconnect only to origins that are important and likely to be used soon. Unnecessary preconnects consume connection resources and can compete with more important requests.

## **4. Prefetch**

**Scenario:** A user is viewing the first page of a multi-page article. The next page is likely to be opened.

You can hint that the next document might be needed.

```html
<link rel="prefetch" href="/articles/page-2" as="document" />
```

Prefetch asks the browser to fetch the resource at low priority when appropriate.

It does not mean that the resource will definitely be downloaded. The browser decides based on its own scheduling, network and resource constraints.

### **React example: prefetch on hover**

```typescript
import { useCallback } from "react";

export function ArticleLink() {
  const prefetchNextPage = useCallback(() => {
    const link = document.createElement("link");

    link.rel = "prefetch";
    link.href = "/articles/page-2";
    link.as = "document";

    document.head.appendChild(link);
  }, []);

  return (
    <a
      href="/articles/page-2"
      onMouseEnter={prefetchNextPage}
      onFocus={prefetchNextPage}
    >
      Read next article
    </a>
  );
}
```

This starts the hint when the user shows interest by hovering or focusing the link.

For production code, avoid appending duplicate hints repeatedly. Also remember that a browser may ignore the hint.

## **5. Preload**

This is one of the most important resource hints for frontend performance.

**Scenario:** Your page needs a critical font, hero image, or stylesheet immediately. You don't want the browser to discover it late.

Use:

```html
<link
  rel="preload"
  href="/fonts/inter.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
```

Another example for a hero image:

```html
<link rel="preload" href="/images/dashboard-hero.webp" as="image" />
```

### **What does preload do?**

It tells the browser:

> This resource is important for the current page. Start fetching it early.

Common `as` values:

| Value      | Resource           |
| ---------- | ------------------ |
| `script`   | JavaScript         |
| `style`    | CSS                |
| `font`     | Fonts              |
| `image`    | Images             |
| `fetch`    | Fetch/XHR resource |
| `document` | Document           |

### **React LCP example**

Suppose your dashboard hero image is the Largest Contentful Paint (LCP) element.

Without preload:

1. Browser downloads HTML.
2. Browser discovers CSS.
3. CSS is downloaded and parsed.
4. Browser discovers the background image.
5. Image download begins.

With preload, the browser can begin downloading the image earlier.

```html
<head>
  <link
    rel="preload"
    as="image"
    href="/images/dashboard-hero.webp"
    fetchpriority="high"
  />
</head>
```

Then use the same image in React:

```typescript
function Hero() {
  return (
    <img
      src="/images/dashboard-hero.webp"
      alt="Dashboard overview"
      fetchPriority="high"
      width="1200"
      height="600"
    />
  );
}
```

**Important:** Preload only resources that are genuinely important and used by the current page. Preloading too many resources can compete with other critical downloads.

MDN recommends strategic use of preload, especially for resources that are discovered late.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN

## **6. Module Preload**

This is especially useful for React applications that use JavaScript modules.

Consider:

```javascript
import "./dashboard.js";
```

A module can depend on other modules. The browser may need to discover those dependencies before fetching them.

Use:

```html
<link rel="modulepreload" href="/assets/dashboard.js" />
```

Unlike ordinary preload, `modulepreload` understands JavaScript modules and can fetch, parse and compile them into the module map.

It can also help fetch module dependencies earlier.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN+1

**Interview distinction:**

| Preload                                 | Modulepreload                       |
| --------------------------------------- | ----------------------------------- |
| General resource hint                   | Specifically for JavaScript modules |
| Requires `as`                           | Does not require `as`               |
| Fetches resource early                  | Fetches and prepares module         |
| Can preload fonts, images, scripts, CSS | Module graph resources              |

For most Vite applications, let Vite manage the generated module dependencies and preload behavior unless you have a measured reason to add custom hints.

## **7. Prerendering: modern approach**

The 2019 article uses:

```html
<link rel="prerender" href="/news/page-2" />
```

This is legacy guidance.

Modern browsers should use the **Speculation Rules API** where supported. The older `rel="prerender"` mechanism is deprecated and does not provide the full modern prerender behavior.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN+1

Example:

```html
<script type="speculationrules">
  {
    "prerender": [
      {
        "source": "list",
        "urls": ["/news/page-2"]
      }
    ]
  }
</script>
```

What happens?

1. The browser identifies a possible future navigation.
2. It fetches the page.
3. It loads its resources.
4. It can execute the page's JavaScript in a hidden prerendered context.
5. When the user navigates there, activation can make the transition feel nearly instant.

**Prefetch vs prerender**

**Prefetch**

Fetches the document for later use.

Lower resource cost

**Prerender**

Fetches, loads and prepares the page.

Higher resource cost

### **When should you prerender?**

- A user is highly likely to navigate to the next page.
- The destination is on the same origin.
- The extra CPU and memory usage is justified.
- The page can safely run in a speculative context.

Avoid prerendering every link. It can waste bandwidth, memory, CPU and battery.

The Speculation Rules API is not supported in every browser. Treat it as progressive enhancement.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN+1

## **8. Speculation Rules: choosing which page to prepare**

You don't always know exactly which page the user will open.

Modern speculation rules support two useful approaches:

**A. URL list**

```html
<script type="speculationrules">
  {
    "prefetch": [
      {
        "source": "list",
        "urls": ["/products", "/analytics", "/reports"]
      }
    ]
  }
</script>
```

**B. Document rules**

You can use selectors to identify links worth prerendering:

```html
<script type="speculationrules">
  {
    "prerender": [
      {
        "where": {
          "selector_matches": ".likely-next-page"
        }
      }
    ]
  }
</script>
```

Then:

```html
<a href="/analytics" class="likely-next-page"> Analytics </a>
```

The browser decides whether to act on these hints. You can also add and remove matching classes dynamically.

See [Chrome's guide to implementing Speculation Rules](https://developer.chrome.com/docs/web-platform/implementing-speculation-rules?utm_source=chatgpt.com).

## **9. Implement resource hints in a React + TypeScript application**

Let's connect these concepts to a realistic dashboard.

Imagine the application has these routes:

```plaintext
/dashboard
/transactions
/analytics
/reports
```

When a user visits the dashboard, we want to:

- Preconnect to the API.
- Preload the dashboard's critical image.
- Prefetch the Analytics JavaScript chunk when the user shows interest.
- Optionally prefetch Analytics data.

### **Step 1: Add static hints in Vite's&#x20;**`index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />

    <link rel="preconnect" href="https://api.example.com" />

    <link rel="dns-prefetch" href="//images.example.com" />

    <link
      rel="preload"
      href="/images/dashboard-hero.webp"
      as="image"
      fetchpriority="high"
    />

    <title>Financial Dashboard</title>
  </head>

  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### **Step 2: Create lazy-loaded routes**

`src/App.tsx`

```typescript
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Transactions = lazy(() => import("./pages/Transactions"));
const Reports = lazy(() => import("./pages/Reports"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p>Loading page...</p>}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

### **Step 3: Prefetch the JavaScript chunk on hover**

One simple technique is to export a reusable import function.

`src/preloaders.ts`

```typescript
export function preloadAnalytics() {
  return import("./pages/Analytics");
}

export function preloadReports() {
  return import("./pages/Reports");
}
```

Then use it in your navigation:

```typescript
import { Link } from "react-router-dom";
import {
  preloadAnalytics,
  preloadReports
} from "./preloaders";

export function Navigation() {
  return (
    <nav>
      <Link to="/dashboard">
        Dashboard
      </Link>

      <Link
        to="/analytics"
        onMouseEnter={() => void preloadAnalytics()}
        onFocus={() => void preloadAnalytics()}
      >
        Analytics
      </Link>

      <Link
        to="/reports"
        onMouseEnter={() => void preloadReports()}
        onFocus={() => void preloadReports()}
      >
        Reports
      </Link>
    </nav>
  );
}
```

What happens?

1. The user visits Dashboard.
2. Analytics is not immediately loaded.
3. The user hovers over Analytics.
4. `import()` starts loading its JavaScript chunk.
5. The user clicks Analytics.
6. The module is already loaded or its import is already in progress.

This is particularly useful for route-level code splitting.

**Important distinction:** This is JavaScript module preloading through dynamic imports, not necessarily the HTML `rel="prefetch"` mechanism. The bundler and browser handle module loading.

### **Step 4: Prefetch API data**

We can also prepare data before navigation.

```typescript
import { useQuery, useQueryClient } from "@tanstack/react-query";

async function fetchAnalytics() {
  const response = await fetch(
    "https://api.example.com/analytics"
  );

  if (!response.ok) {
    throw new Error("Analytics request failed");
  }

  return response.json();
}

export function AnalyticsLink() {
  const queryClient = useQueryClient();

  function prefetchData() {
    void queryClient.prefetchQuery({
      queryKey: ["analytics"],
      queryFn: fetchAnalytics,
      staleTime: 30_000
    });
  }

  return (
    <a
      href="/analytics"
      onMouseEnter={prefetchData}
      onFocus={prefetchData}
    >
      Analytics
    </a>
  );
}
```

Here, TanStack Query manages application data caching. This is not the same as browser resource prefetching.

For React Router navigation, use its navigation and route-loading mechanisms as appropriate instead of mixing ordinary anchors and client-side navigation accidentally.

**Senior-level distinction:**

| What are you preparing?        | Technique                        |
| ------------------------------ | -------------------------------- |
| DNS                            | `dns-prefetch`                   |
| Server connection              | `preconnect`                     |
| Current page image/font        | `preload`                        |
| Current page JavaScript module | `modulepreload`                  |
| Future JavaScript chunk        | Dynamic `import()`               |
| Future API data                | TanStack Query `prefetchQuery()` |
| Future document navigation     | `prefetch` / Speculation Rules   |

### **Step 5: Dynamically add a resource hint**

Sometimes the application knows that a resource will be needed only after user interaction.

A reusable helper:

```typescript
const addedHints = new Set<string>();

export function addPrefetchHint(url: string) {
  if (addedHints.has(url)) return;

  const link = document.createElement("link");

  link.rel = "prefetch";
  link.href = url;

  document.head.appendChild(link);

  addedHints.add(url);
}
```

Usage:

```typescript
<button
  onMouseEnter={() => addPrefetchHint("/help/article.html")}
>
  Help
</button>
```

This is a browser hint, not a guarantee that the file will be fetched.

For production, consider cleanup, duplicate detection, browser support, and whether the destination is actually likely to be used.

## **10. Important: Resource hints and Single Page Applications**

This is a common senior React interview question.

The Speculation Rules API primarily targets **full document navigations**, not client-side route transitions inside a React SPA.

For example:

```plaintext
/dashboard → /analytics
```

If React Router handles this navigation without loading a new HTML document, browser document prerendering doesn't automatically prepare the Analytics route.

Instead, use:

- Dynamic `import()` to prepare the route's JavaScript.
- TanStack Query to prepare route data.
- React Router's route-level loading and prefetch features where appropriate.

The Speculation Rules API can still help prepare a full-page navigation into your SPA from another document.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.chrome.com&sz=32)

Chrome for Developers+1

## **11. Common mistakes and senior-level edge cases**

| Mistake                                             | Better approach                                      |
| --------------------------------------------------- | ---------------------------------------------------- |
| Preconnect to every external domain                 | Preconnect only to critical origins                  |
| Preload every image                                 | Preload only critical above-the-fold assets          |
| Prefetch every route                                | Prefetch likely destinations                         |
| Use legacy `rel="prerender"`                        | Use Speculation Rules where supported                |
| Assume hints always execute                         | Treat hints as browser suggestions                   |
| Prefetch API mutations                              | Only speculate safe, side-effect-free requests       |
| Ignore mobile bandwidth                             | Consider data-saving preferences                     |
| Leave obsolete hints in HTML                        | Review hints as routes and assets change             |
| Preload a font without matching CORS mode           | Match the actual font request's CORS settings        |
| Assume React route changes are document navigations | Distinguish SPA navigation from full-page navigation |

### **Important security and privacy consideration**

Speculative requests may happen before the user explicitly navigates to a page.

Therefore:

- Avoid speculative requests that trigger purchases, updates or other mutations.
- Do not assume a user has explicitly visited a page just because it received a speculative request.
- Ensure analytics can distinguish speculative activity from actual navigation.
- Ensure private pages and responses have correct authorization and caching behavior.

For example, a GET request that deletes a record is an application design bug. GET requests used for speculative loading should be safe and side-effect-free.

## **12. How to measure resource hint improvements**

Don't add resource hints simply because they sound useful. Measure their impact.

Use Chrome DevTools:

[Network issues guide - Microsoft Edge Developer documentation | Microsoft Learn](https://images.openai.com/static-rsc-4/NaA-KR5yheNgUremW8D1-Te3-DzFdOELEZhAJZS_tD-SuwPHNQ9820n6WtzEIzpaK5IrwScjHspKC5UGpO-awNzbqEKsrSUGeOm6SrGu9SKfqwFYtJwoc7nQbFJZEJ-yQp4tyc90i6IuGKkX9Cg09pIKmN4iGqh35rTQnbpR0aA?purpose=inline)

[learn.microsoft.com](https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/issues?utm_source=chatgpt.com)

1. Open DevTools.
2. Select Network.
3. Reload the application.
4. Inspect the resource request waterfall.
5. Compare the timing before and after adding hints.
6. Check whether the resource was fetched earlier.
7. Check whether the resource was actually used.

Measure these metrics:

| Metric          | What to evaluate                               |
| --------------- | ---------------------------------------------- |
| LCP             | How quickly the main content appears           |
| FCP             | When the first content appears                 |
| INP             | Responsiveness to user interaction             |
| TTFB            | Server response time                           |
| Resource timing | DNS, connection, download and response timings |
| Wasted bytes    | Resources fetched but never used               |

Test on both desktop and mobile network conditions.

## **13. Senior React interview questions**

**Q1. Difference between DNS prefetch and preconnect?**

DNS prefetch resolves the domain name. Preconnect can also establish the network connection and perform TLS negotiation.

**Q2. Difference between preload and prefetch?**

Preload prioritizes resources required by the current page. Prefetch prepares resources likely to be needed later.

**Q3. Difference between preload and modulepreload?**

Preload works with general resource types. Modulepreload is specifically designed for JavaScript modules and their dependency graph.

**Q4. Can prefetch guarantee that the resource will be downloaded?**

No. Browser scheduling, user preferences, network conditions and resource availability influence whether it happens.

**Q5. When should you use preconnect?**

For critical cross-origin resources that the current page will definitely need soon.

**Q6. Why is excessive preloading harmful?**

It competes with other important resources for bandwidth and browser scheduling priority.

**Q7. Can you prerender a React Router route using Speculation Rules?**

Not as a separate client-side route transition. Speculation Rules target full document navigations. Use dynamic imports and data prefetching for SPA route transitions.

**Q8. How do you preload a React component?**

Use a dynamic import:

```typescript
const preload = () => import("./Analytics");
```

Call it on hover, focus or another appropriate user interaction.

**Q9. What happens if a prefetched page is never visited?**

Its bandwidth and processing costs may be wasted.

**Q10. How do you know whether resource hints helped?**

Compare real-user and lab performance measurements, especially LCP, resource timing and wasted bytes.

## **14. Practical implementation checklist**

**Resource hints lab**

# **0/14**

Add dns-prefetch for an external image domain

Add preconnect for the critical API origin

Preload the LCP hero image

Preload a critical font with crossorigin

Implement route-level React.lazy loading

Implement dynamic import on hover and keyboard focus

Implement API data prefetching with TanStack Query

Implement a reusable dynamic prefetch helper

Experiment with Speculation Rules for a full document navigation

Test browser support and fallback behavior

Inspect Network waterfall before and after

Measure LCP and wasted speculative downloads

Verify that speculative requests never trigger mutations

Review resource hints after route and asset changes

## **Further reading**

- [MDN – Speculative loading](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Speculative_loading?utm_source=chatgpt.com)
- [MDN – Speculation Rules API](https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API?utm_source=chatgpt.com)
- [MDN – Modulepreload](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/modulepreload?utm_source=chatgpt.com)
- [Chrome – Implementing Speculation Rules](https://developer.chrome.com/docs/web-platform/implementing-speculation-rules?utm_source=chatgpt.com)
- [Chrome – Prerender pages](https://developer.chrome.com/docs/web-platform/prerender-pages?utm_source=chatgpt.com)

**Final senior-level takeaway:** Resource hints are a way to optimize the browser's resource discovery and scheduling. Use `preconnect` for critical connections, `preload` for critical current-page resources, dynamic imports for future React components, data prefetching for future API needs, and Speculation Rules for likely full-page navigations. Measure the benefit and avoid wasting the user's bandwidth and device resources.

# **Optimizing Performance With Resource Hints — Complete Guide**

The article explains how to make websites faster by helping the browser predict what resources the user will need next.

The central idea is:

**Don't wait until a resource is needed. Give the browser an early hint so it can prepare in advance.**

For a senior React developer, resource hints are important because they connect frontend performance, browser networking, lazy loading, code splitting, and Core Web Vitals.

One important modern update: the article was published in 2019. Today, we should also understand `preload`, `modulepreload`, and the Speculation Rules API. The old `rel="prerender"` approach is not the modern way to prerender pages.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN+2

## **1. Resource hints overview**

There are several different resource hints, each solving a different problem.

| Hint              | What it does                                       | Typical use                 |
| ----------------- | -------------------------------------------------- | --------------------------- |
| `dns-prefetch`    | Resolves domain name                               | External API/image domain   |
| `preconnect`      | Establishes connection                             | Critical API or font server |
| `prefetch`        | Downloads a resource for future use                | Likely next page            |
| `preload`         | Downloads a current-page critical resource early   | Hero image, font            |
| `modulepreload`   | Fetches and prepares a JavaScript module           | Important JS module         |
| Speculation Rules | Prefetches or prerenders likely future navigations | Next full-page navigation   |

**How resource hints progressively prepare the browser**

1. **DNS Prefetch**

   Find the server's IP address.

2. **Preconnect**

   Establish the network connection.

3. **Prefetch**

   Download the future resource.

4. **Prerender**

   Prepare the future page in a hidden browsing context.

These are different hints, not mandatory stages in one browser pipeline.

## **2. DNS Prefetch**

When the browser accesses a domain, it needs to resolve the domain name into an IP address.

For example:

```plaintext
https://images.example.com/photo.jpg
```

The browser needs to resolve:

```plaintext
images.example.com → IP address
```

You can tell the browser to start resolving the domain early.

```html
<head>
  <link rel="dns-prefetch" href="//images.example.com" />
</head>
```

**When should you use it?**

- External image CDN.
- Third-party analytics.
- External API domains.
- Third-party resources that are likely to be requested.

Avoid adding dozens of domains. Only include domains that the page is likely to use.

## **3. Preconnect**

DNS prefetch resolves the domain name.

Preconnect goes further by preparing the connection.

A typical HTTPS connection involves:

1. DNS lookup.
2. TCP connection.
3. TLS negotiation.

Example:

```html
<head>
  <link rel="preconnect" href="https://api.example.com" />
</head>
```

For Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />

<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
```

Why `crossorigin`?

Fonts are fetched using CORS. The preload or connection setup should use compatible request credentials settings with the eventual resource request.

**Senior-level consideration:** Preconnect only to critical origins. An unnecessary preconnect consumes connection resources and can compete with more important requests.

## **4. Prefetch**

Prefetch is used when you predict that the user might need a resource in the future.

Imagine a news website:

```plaintext
Current page: /news?page=1

Likely next page: /news?page=2
```

You can ask the browser to prefetch the next page:

```html
<link rel="prefetch" href="/news?page=2" as="document" />
```

The browser may download the resource in the background.

Unlike prerendering, prefetch does not normally render the page or execute its page JavaScript.

### **When should you use prefetch?**

- Next page in pagination.
- Likely next article.
- Frequently visited product details.
- A route that the user is likely to open.

**Important:** Prefetch is a browser hint, not a guaranteed download. Browsers may ignore it due to bandwidth, battery, memory, or data-saving constraints.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN+1

### **Understanding the&#x20;**`as`**&#x20;attribute**

The `as` attribute describes the resource type.

| Value      | Resource           |
| ---------- | ------------------ |
| `document` | HTML document      |
| `script`   | JavaScript         |
| `style`    | CSS                |
| `font`     | Font               |
| `image`    | Image              |
| `video`    | Video              |
| `audio`    | Audio              |
| `fetch`    | Fetch/XHR resource |
| `worker`   | Web Worker         |

For example:

```html
<link rel="prefetch" href="/assets/dashboard.js" as="script" />
```

Use the resource type appropriate to the resource being prefetched.

## **5. Preload**

This is an important modern addition that the original article's main four-hint discussion does not cover.

Preload tells the browser that a resource is important for the **current page** and should be fetched early.

Example: critical font.

```html
<link
  rel="preload"
  href="/fonts/inter.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
```

Example: hero image.

```html
<link rel="preload" as="image" href="/images/hero.webp" fetchpriority="high" />
```

### **Prefetch vs preload**

| Prefetch                   | Preload                                |
| -------------------------- | -------------------------------------- |
| Future navigation/resource | Current page                           |
| Usually low priority       | High-priority resource discovery       |
| Optional browser hint      | Explicitly marks resource as important |
| Example: next article      | Example: LCP hero image                |

### **React example**

```typescript
function Hero() {
  return (
    <img
      src="/images/hero.webp"
      alt="Dashboard overview"
      fetchPriority="high"
      width="1200"
      height="600"
    />
  );
}
```

The preload URL must match the actual resource URL and request characteristics. Otherwise, the browser may download the resource twice.

Don't preload every image. Preload only genuinely critical resources.

## **6. Module Preload**

JavaScript applications use ES modules.

Consider:

```javascript
import Dashboard from "./Dashboard.js";
```

The browser needs to fetch and process the module and potentially its dependencies.

You can hint that an important module should be prepared early:

```html
<link rel="modulepreload" href="/assets/dashboard.js" />
```

`modulepreload` fetches, parses, and compiles the module without executing it as a normal script would.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org&sz=32)

MDN

For Vite applications, the build tool generally manages module loading and generated module dependencies. Avoid manually adding hashed production asset URLs that will change between builds.

## **7. Prerendering and Speculation Rules API**

The article uses:

```html
<link rel="prerender" href="/news?page=2" />
```

This is legacy guidance. The old `rel="prerender"` mechanism should not be treated as the modern cross-browser solution.

Today, the Speculation Rules API can tell supporting browsers which future pages are good candidates for prefetching or prerendering.

Example:

```html
<script type="speculationrules">
  {
    "prefetch": [
      {
        "source": "list",
        "urls": ["/products", "/analytics", "/reports"]
      }
    ]
  }
</script>
```

Prerender example:

```html
<script type="speculationrules">
  {
    "prerender": [
      {
        "source": "list",
        "urls": ["/reports"]
      }
    ]
  }
</script>
```

Prerendering can load and render a page in a hidden context before the user navigates to it.

However:

- It can consume CPU, memory, and battery.
- The browser may decline to perform it.
- Not all browsers support it.
- The application must not assume that speculative navigation means the user actually visited the page.

[image](https://www.google.com/s2/favicons?domain=https://developer.chrome.com&sz=32)

Chrome for Developers+2

**Important React distinction:** Speculation Rules are designed for full document navigations. They do not automatically accelerate React Router client-side navigation between routes in an already-loaded SPA.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.chrome.com&sz=32)

Chrome for Developers

## **8. React + TypeScript implementation**

Let's apply resource hints to a React dashboard.

Imagine this application:

```plaintext
Financial Dashboard
│
├── Home
├── Dashboard
├── Transactions
├── Analytics
├── Reports
└── Admin
```

We want:

- Dashboard route to load on demand.
- Analytics code to preload when the user shows interest.
- Analytics API data to prefetch.
- Reports code to preload when the user focuses its navigation link.
- Hero image and critical fonts to load early.

### **Step 1: Add critical resource hints**

In Vite's `index.html`:

```html
<head>
  <link rel="preconnect" href="https://api.example.com" />

  <link rel="dns-prefetch" href="//images.example.com" />

  <link
    rel="preload"
    href="/images/dashboard-hero.webp"
    as="image"
    fetchpriority="high"
  />

  <link
    rel="preload"
    href="/fonts/inter.woff2"
    as="font"
    type="font/woff2"
    crossorigin
  />
</head>
```

### **Step 2: Lazy-load React routes**

```typescript
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./pages/Dashboard"));

const Analytics = lazy(() => import("./pages/Analytics"));

const Reports = lazy(() => import("./pages/Reports"));
```

Render the route content inside Suspense:

```typescript
<Suspense fallback={<p>Loading page...</p>}>
  <Dashboard />
</Suspense>
```

Lazy loading and resource hints are complementary:

- Lazy loading delays loading until needed.
- Preloading can start loading before the component is rendered.

### **Step 3: Preload a route on hover or focus**

Create `preloaders.ts`:

```typescript
export function preloadAnalytics() {
  return import("./pages/Analytics");
}

export function preloadReports() {
  return import("./pages/Reports");
}
```

Use them in navigation:

```typescript
import { Link } from "react-router-dom";
import {
  preloadAnalytics,
  preloadReports,
} from "./preloaders";

export function Navigation() {
  return (
    <nav>
      <Link
        to="/analytics"
        onMouseEnter={() => {
          void preloadAnalytics();
        }}
        onFocus={() => {
          void preloadAnalytics();
        }}
      >
        Analytics
      </Link>

      <Link
        to="/reports"
        onMouseEnter={() => {
          void preloadReports();
        }}
        onFocus={() => {
          void preloadReports();
        }}
      >
        Reports
      </Link>
    </nav>
  );
}
```

This is a useful SPA pattern.

The browser starts loading the module when the user shows interest, rather than waiting for the click.

### **Step 4: Prefetch API data**

Loading the JavaScript module is only one part of navigation performance.

The page may also need API data.

Using TanStack Query:

```typescript
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";

function AnalyticsLink() {
  const queryClient = useQueryClient();

  const prefetchAnalyticsData = () => {
    void queryClient.prefetchQuery({
      queryKey: ["analytics"],
      queryFn: async () => {
        const response = await fetch(
          "https://api.example.com/analytics"
        );

        if (!response.ok) {
          throw new Error("Failed to load analytics");
        }

        return response.json();
      },
      staleTime: 30_000,
    });
  };

  return (
    <Link
      to="/analytics"
      onMouseEnter={prefetchAnalyticsData}
      onFocus={prefetchAnalyticsData}
    >
      Analytics
    </Link>
  );
}
```

Now the application can prepare both:

1. JavaScript module.
2. API data.

When the user navigates, the page may already have the resources it needs.

In production, consider whether the user is authorized to request the data, whether the cache is correctly scoped, and whether the data may be stale.

## **9. Dynamically add resource hints**

The original article demonstrates creating a link element using JavaScript.

Here is a reusable TypeScript helper:

```typescript
const addedHints = new Set<string>();

export function addPrefetchHint(url: string) {
  if (addedHints.has(url)) {
    return;
  }

  const link = document.createElement("link");

  link.rel = "prefetch";
  link.href = url;

  document.head.appendChild(link);

  addedHints.add(url);
}
```

Usage:

```typescript
function NextArticleLink() {
  return (
    <a
      href="/articles/react-performance"
      onMouseEnter={() => {
        addPrefetchHint(
          "/articles/react-performance"
        );
      }}
      onFocus={() => {
        addPrefetchHint(
          "/articles/react-performance"
        );
      }}
    >
      Next article
    </a>
  );
}
```

This helper is intentionally simple. A production implementation should validate same-origin URLs where appropriate, account for failed or repeated hints, and avoid adding hints for resources that are unlikely to be used.

## **10. Important differences: Resource hints vs other optimizations**

These concepts are frequently confused in interviews.

| Technique        | Responsibility                                 |
| ---------------- | ---------------------------------------------- |
| Tree shaking     | Removes unused code                            |
| Minification     | Reduces source code size                       |
| Code splitting   | Divides code into chunks                       |
| Lazy loading     | Delays loading until needed                    |
| Preload          | Fetches important current-page resources early |
| Prefetch         | Prepares likely future resources               |
| Preconnect       | Prepares network connection                    |
| HTTP compression | Reduces transferred bytes                      |
| Browser caching  | Reuses previously downloaded resources         |

For example, in a React dashboard:

```plaintext
User opens application
       |
       v
Browser preconnects to API
       |
       v
Loads critical JS and CSS
       |
       v
Dashboard renders
       |
       v
User hovers Analytics
       |
       +----> Analytics JS starts loading
       |
       +----> Analytics API data starts loading
       |
       v
User clicks Analytics
       |
       v
Analytics renders using prepared resources
```

## **11. Common production mistakes**

**1. Preconnecting to too many domains**

This wastes connection resources and may compete with critical connections.

**2. Preloading everything**

Preloading non-critical images and scripts can compete with the resources needed for the first render.

**3. Prefetching pages users never visit**

This wastes bandwidth and can be particularly harmful on metered connections.

**4. Treating prefetch as guaranteed**

The browser can ignore hints.

**5. Confusing SPA navigation with document navigation**

Speculation Rules don't automatically prefetch React Router route transitions.

**6. Forgetting to maintain hints**

When routes, filenames, or CDN origins change, old hints may become useless or harmful.

**7. Ignoring security**

Speculative requests must not trigger mutations or assume that the user has actually visited a page. Backend authorization remains necessary.

## **12. How to measure whether resource hints help**

Use Chrome DevTools.

[Browser Dev Tools: The Ultimate Guide 🔥 - DEV Community](https://images.openai.com/static-rsc-4/4iWHjo4lHnlXlUMMjWo62PQ0p09USyXAkq1Et_lAourqmOzpcq8DXHptL-Ev0oDC0fkoN7mZWptr2C1MyUQOaqcimHISX_YglL_SR-cBo53SbIPOGLFdVzVuVhmT66Hbv9r2ep6Yu4J7XPLj8ikm8IBc4TAveJA33Aih_7o440c?purpose=inline)

[dev.to](https://dev.to/lissy93/awesome-dev-tool-tips-32oo?utm_source=chatgpt.com)

Check:

- Network waterfall: did the resource start earlier?
- Resource Timing: how much time was spent connecting?
- LCP: did the critical image or font arrive sooner?
- INP: did interaction responsiveness improve?
- Wasted bytes: were prefetched resources never used?
- Cache behavior: did the browser reuse the prefetched resource?

Compare before and after using the same page, device conditions, and network throttling.

A resource hint is useful only when it produces a measurable improvement without excessive wasted work.

## **13. Senior React interview questions**

**Q1. What is the difference between DNS prefetch and preconnect?**

DNS prefetch resolves the domain name. Preconnect also prepares the network connection, including TCP and TLS where applicable.

**Q2. What is the difference between preload and prefetch?**

Preload prioritizes resources needed by the current page. Prefetch prepares resources that may be needed later.

**Q3. Does prefetch guarantee that a resource will be downloaded?**

No. It is a browser hint. The browser can ignore it depending on resource availability and device conditions.

**Q4. Does preloading a React component execute it?**

No. A dynamic `import()` fetches and evaluates the module when invoked. `React.lazy` uses that promise to load the component when React needs it.

**Q5. How do you preload a React route?**

Call its dynamic import on an appropriate interaction, such as hover or keyboard focus, and let the module loader cache the result.

**Q6. How do you preload both a React route and its API data?**

Use dynamic import for the route and a query cache such as TanStack Query to prefetch the required data.

**Q7. Can Speculation Rules speed up React Router navigation?**

Not directly for client-side SPA route transitions. Use dynamic imports and data prefetching for those transitions.

**Q8. Why can excessive preloading reduce performance?**

It competes for network bandwidth, CPU, memory, and browser scheduling priority with genuinely critical resources.

## **14. Practical implementation checklist**

Use this as a hands-on exercise for your React + TypeScript project.

**Resource hints implementation**

# **0/14**

Add dns-prefetch for an external image CDN.

Add preconnect for the critical API origin.

Preload the dashboard LCP image.

Preload a font with crossorigin.

Lazy-load Dashboard, Analytics, and Reports routes.

Preload Analytics JavaScript on hover and keyboard focus.

Prefetch Analytics API data with TanStack Query.

Build a reusable dynamic prefetch helper.

Add a Speculation Rules example for full-page navigation.

Test behavior in browsers without Speculation Rules support.

Inspect the Network waterfall before and after.

Measure LCP, INP, and wasted downloads.

Verify speculative requests never trigger mutations.

Review resource hints whenever routes or assets change.

Reset checklist

## **Final takeaway**

For a production React application, remember these five principles:

1. **Preconnect** to critical external origins.
2. **Preload** resources essential to the current page.
3. **Prefetch** resources likely to be needed next.
4. **Dynamic import** React routes before the user navigates.
5. **Measure** the actual performance improvement instead of adding hints everywhere.

The senior-level skill is not knowing every resource hint. It is knowing **what to load, when to load it, why it matters, and whether it actually improves the user experience.**
