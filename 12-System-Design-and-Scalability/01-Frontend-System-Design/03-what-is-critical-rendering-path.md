# What is Critical Rendering Path (CRP)?

## **What is Critical Rendering Path (CRP)?**

**Critical Rendering Path** is the sequence of steps the browser performs to convert HTML, CSS, and JavaScript into visible pixels on the screen.

In simple terms, it explains **how a browser renders a webpage and how we can make it load faster.**

## **1. Critical Rendering Path steps**

[Browser Rendering Process Simplified | Ratan Kavade posted on the topic | LinkedIn](https://images.openai.com/static-rsc-4/b7YAbVLy2AWUOqgWq0moY7EwTzkPRuBOA55DquviV_fztikXN8cj9_EnmbSE42031OEpQlQTxJ_w0wqDszvW4KRFAv3yxHhUqQkZs4yJ8_AqXzCworgu40tRDjEuSy12ujKK5GypVw0bPza0SAOtJM9bFAKupjZjJac7eUW-IzA?purpose=inline)

[linkedin.com](https://www.linkedin.com/posts/ratankavade_frontend-webperformance-javascript-activity-7447979274055368704-t0wa?utm_source=chatgpt.com)

The browser follows these main steps:

1. **HTML Parsing → DOM:** Browser parses HTML and creates the Document Object Model.
2. **CSS Parsing → CSSOM:** Browser parses CSS and creates the CSS Object Model.
3. **Render Tree:** Browser combines DOM and CSSOM to create the Render Tree. It contains visible elements and their styles.
4. **Layout:** Browser calculates the size and position of each element.
5. **Paint:** Browser paints pixels such as text, colors, borders, and images.
6. **Composite:** Browser combines layers and displays the final result on the screen.

## **2. Real-world example**

Consider this HTML:

```html
<html>
<head>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>Hello React</h1>
  <p>Welcome to my application</p>
</body>
</html>
```

CSS:

```css
h1 {
  color: blue;
  font-size: 30px;
}

p {
  color: black;
}
```

Browser execution:

| Step | Browser operation              |
| ---- | ------------------------------ |
| 1    | Downloads and parses HTML      |
| 2    | Creates DOM                    |
| 3    | Downloads and parses CSS       |
| 4    | Creates CSSOM                  |
| 5    | Combines DOM and CSSOM         |
| 6    | Calculates element positions   |
| 7    | Paints and composites the page |

## **3. What blocks Critical Rendering Path?**

Three important things can delay rendering:

**1. Render-blocking CSS**

```html
<link rel="stylesheet" href="style.css" />
```

The browser generally needs CSSOM before it can construct the render tree and render styled content.

**2. Parser-blocking JavaScript**

```html
<script src="app.js"></script>
```

A classic script without `async` or `defer` can block HTML parsing while it is fetched and executed.

**3. Large resources**

Large CSS files, JavaScript bundles, fonts, and images can delay page rendering or make important content appear late.

## **4. How to optimize CRP in React applications?**

As a senior React developer, these are important optimization techniques:

| Technique                 | Benefit                                        |
| ------------------------- | ---------------------------------------------- |
| Code splitting            | Reduces initial JavaScript bundle              |
| React.lazy + Suspense     | Loads components when needed                   |
| `defer` / `async` scripts | Reduces parser blocking                        |
| Minify CSS and JavaScript | Reduces download size                          |
| Critical CSS              | Prioritizes styles needed for initial viewport |
| Preload important fonts   | Improves text rendering                        |
| Image optimization        | Reduces image download time                    |
| Lazy loading images       | Delays off-screen image downloads              |
| SSR / Streaming SSR       | Can deliver initial HTML earlier               |
| CDN and compression       | Reduces resource delivery time                 |

Example: React lazy loading.

```javascript
import { lazy, Suspense } from "react";

const Dashboard = lazy(
  () => import("./Dashboard")
);

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

Instead of loading the Dashboard code in the initial bundle, React can load it when the component is rendered.

## **5. CRP vs Core Web Vitals**

These concepts are related but different.

| Concept                 | Meaning                                        |
| ----------------------- | ---------------------------------------------- |
| Critical Rendering Path | Browser process for rendering a page           |
| FCP                     | Time until the first content appears           |
| LCP                     | Time until the largest content element appears |
| CLS                     | Measures unexpected layout shifts              |
| INP                     | Measures responsiveness to user interactions   |

## **6. Senior React interview scenario**

**Interviewer:** Your React application takes 5 seconds to display the dashboard. How would you investigate and optimize its initial rendering?

> **Answer:**

I would follow these steps:

1. Open Chrome DevTools Performance panel and record page loading.
2. Check the Network panel for large JavaScript and CSS resources.
3. Use Lighthouse to identify performance bottlenecks.
4. Analyze bundle size and identify unnecessary dependencies.
5. Implement route-based code splitting using React.lazy.
6. Optimize render-blocking CSS and JavaScript.
7. Optimize images and preload critical resources.
8. Measure FCP, LCP, and INP before and after optimization.

**Important interview point:** Critical Rendering Path optimization focuses on getting meaningful content onto the screen as quickly as possible, not simply reducing React component re-renders.

