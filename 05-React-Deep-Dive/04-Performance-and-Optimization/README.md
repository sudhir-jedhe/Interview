# Study Guide: 04-Performance-and-Optimization

> **Track:** [05-React-Deep-Dive](../README.md) · **Full Track Index:** [INDEX.md](../INDEX.md) · **Interview Hub:** [00-INTERVIEW-HUB.md](../../14-Interview-Preparation-and-Mastery/00-INTERVIEW-HUB.md)  
> **Notes:** `143` · **With code examples:** `113` (79%)

## Sub-Modules

- [Caching](Caching/) (`1` notes)
- [Code Splitting](Code%20Splitting/) (`1` notes)
- [Core Web Vitals](Core%20Web%20Vitals/) (`5` notes)
- [Crical Rendering Path](Crical%20Rendering%20Path/) (`0` notes)
- [Intersection Observer](Intersection%20Observer/) (`1` notes)
- [Prioritizing critical resources](Prioritizing%20critical%20resources/) (`2` notes)
- [Resource prefetching](Resource%20prefetching/) (`1` notes)
- [code-splitting-and-lazy](code-splitting-and-lazy/README.md) (`29` notes)
- [images-and-loading-ux](images-and-loading-ux/README.md) (`14` notes)
- [memoization-and-compiler](memoization-and-compiler/README.md) (`18` notes)
- [virtualization-and-lists](virtualization-and-lists/README.md) (`5` notes)
- [web-vitals-and-profiling](web-vitals-and-profiling/README.md) (`42` notes)

## Recommended Sequential Study Order

Follow steps **1 → 5** so theory builds naturally into code, quizzes, and hands-on practice.

### Step 1: Fundamentals & Core Concepts (33)

- [DOM (Document Object Model) manipulation is considered.md](09-dom-document-object-model-manipulation-is-considered.md)
- [How do you find Memory Leaks in a Frontend Application?.md](18-how-do-you-find-memory-leaks-in-a-frontend-application.md)
- [Memory keeps growing through a long session until the tab crashes. The compon...](21-memory-keeps-growing-through-a-long-session-until-the-tab.md) ✅
- [React Performance tracks.md](19-react-performance-tracks.md)
- [hld.md](03-hld.md)
- [renderingPattern.md](13-renderingpattern.md)
- [stateManagment.md](02-statemanagment.md)
- [webFundamental.md](01-webfundamental.md)
- [webSecurity.md](17-websecurity.md)
- [Optimizing React application performance.md](code-splitting-and-lazy/26-optimizing-react-application-performance.md)
- [Optimizing the bundle size.md](code-splitting-and-lazy/05-optimizing-the-bundle-size.md)
- [Tell me about yourself.md](code-splitting-and-lazy/06-tell-me-about-yourself.md)
- [Tree shaking.md](code-splitting-and-lazy/03-tree-shaking.md)
- [Tree shaking__dup1.md](code-splitting-and-lazy/10-tree-shaking-alt1.md)
- [What is Tree Shaking in React?.md](code-splitting-and-lazy/01-what-is-tree-shaking-in-react.md) ✅
- [codeSpiltting.md](code-splitting-and-lazy/09-codespiltting.md)
- [technique.md](code-splitting-and-lazy/02-technique.md)
- [Content Delivery Network (CDN).md](images-and-loading-ux/07-content-delivery-network-cdn.md)
- [Loading States Are Product Communication.md](images-and-loading-ux/02-loading-states-are-product-communication.md)
- [Performance.md](images-and-loading-ux/13-performance.md)
- [lld.md](images-and-loading-ux/01-lld.md)
- [what is reflow & repaint in the browser? And how they affect performance (DOM...](images-and-loading-ux/15-what-is-reflow-repaint-in-the-browser-and-how-they-affect.md) ✅
- [React Compiler: Will It Replace Manual Optimization?.md](memoization-and-compiler/16-react-compiler-will-it-replace-manual-optimization.md)
- [1. How do you measure and identify performance bottlenecks?.md](web-vitals-and-profiling/39-how-do-you-measure-and-identify-performance-bottlenecks.md) ✅
- [How do you monitor frontend in production?.md](web-vitals-and-profiling/10-how-do-you-monitor-frontend-in-production.md)
- [Lighthouse.md](web-vitals-and-profiling/06-lighthouse.md)
- [LinkedinProfile.md](web-vitals-and-profiling/04-linkedinprofile.md)
- [Real Time Examples of Debouncing and Throttling!!.md](web-vitals-and-profiling/31-real-time-examples-of-debouncing-and-throttling.md)
- [ScrollSpy.md](web-vitals-and-profiling/13-scrollspy.md)
- [Stop Using Template Literals for className in React - clsx Makes It 10x Clean...](web-vitals-and-profiling/03-stop-using-template-literals-for-classname-in-react-clsx.md)
- [The Lighthouse score is 95. Field data says LCP is over four seconds for a qu...](web-vitals-and-profiling/08-the-lighthouse-score-is-95-field-data-says-lcp-is-over.md)
- [Web Vitals.md](web-vitals-and-profiling/05-web-vitals.md)
- [What is forwardRef() in React used for?.md](web-vitals-and-profiling/02-what-is-forwardref-in-react-used-for.md) ✅

### Step 2: Deep Dive, Comparisons & Internals (9)

- [CSR vs SSR.md](07-csr-vs-ssr.md)
- [How does the named slot pattern (passing React nodes as named props) optimize...](14-how-does-the-named-slot-pattern-passing-react-nodes-as.md) ✅
- [why dom manipulation excpensive.md](10-why-dom-manipulation-excpensive.md) ✅
- [Difference Between Bundler and Transpiler.md](code-splitting-and-lazy/13-difference-between-bundler-and-transpiler.md) ✅
- [class component vs function component in performance build.md](code-splitting-and-lazy/27-class-component-vs-function-component-in-performance-build.md) ✅
- [tree shaking vs code splitting.md](code-splitting-and-lazy/04-tree-shaking-vs-code-splitting.md)
- [How does React.memo work and what are the best practices for memoizing props?.md](memoization-and-compiler/01-how-does-react-memo-work-and-what-are-the-best-practices.md) ✅
- [Why does React.memo not work when you pass objects as props?.md](memoization-and-compiler/02-why-does-react-memo-not-work-when-you-pass-objects-as.md) ✅
- [memo vs callback.md](memoization-and-compiler/04-memo-vs-callback.md) ✅

### Step 3: Code Examples & Practical Patterns (95)

- [Compare the Named Slot pattern against Compound Components using React Contex...](23-compare-the-named-slot-pattern-against-compound.md) ✅
- [Compare the performance and mechanics of children props, render props, and JS...](22-compare-the-performance-and-mechanics-of-children-props.md) ✅
- [Explain how libraries like FastDOM work and how modern browsers optimize the ...](05-explain-how-libraries-like-fastdom-work-and-how-modern.md) ✅
- [FrontendPerformance.md](frontendperformance/README.md) ✅
- [How do you find and fix memory leaks and detached DOM nodes using Chrome DevT...](20-how-do-you-find-and-fix-memory-leaks-and-detached-dom.md) ✅
- [How do you handle optimistic locking and conflict resolution when editing dra...](15-how-do-you-handle-optimistic-locking-and-conflict.md) ✅
- [Is there any reason you would want to use translate instead of absolute posit...](04-is-there-any-reason-you-would-want-to-use-translate.md) ✅
- [Optimistic UI: Make Your App Feel Instant.md](12-optimistic-ui-make-your-app-feel-instant.md) ✅
- [OptimizedSearchList.md](08-optimizedsearchlist.md) ✅
- [capture-product-visible-on-viewport-when-user-stops-scrolling.md](11-capture-product-visible-on-viewport-when-user-stops.md) ✅
- [user types in search box and API gets call on every key press. How will you o...](06-user-types-in-search-box-and-api-gets-call-on-every-key.md) ✅
- [Caching.md](Caching/01-caching.md) ✅
- [How Code Splitting Works in React.md](Code%20Splitting/01-how-code-splitting-works-in-react.md) ✅
- [What Are Core Web Vitals.md](Core%20Web%20Vitals/01-what-are-core-web-vitals.md) ✅
- [Cumulative Layout Shift (CLS).md](Core%20Web%20Vitals/CLS/01-cumulative-layout-shift-cls.md) ✅
- [FID.md](Core%20Web%20Vitals/FID/01-fid.md) ✅
- [lcp.md](Core%20Web%20Vitals/LCP/01-lcp.md) ✅
- [TTFB Time to First Byte.md](Core%20Web%20Vitals/TTFB/01-ttfb-time-to-first-byte.md) ✅
- [How Intersection Observer Works for Lazy Loading.md](Intersection%20Observer/01-how-intersection-observer-works-for-lazy-loading.md) ✅
- [Prioritizing critical resources for page load.md](Prioritizing%20critical%20resources/Critical%20CSS/01-prioritizing-critical-resources-for-page-load.md) ✅
- [Resource prefetching.md](Resource%20prefetching/01-resource-prefetching.md) ✅
- [Code Splitting in React.md](code-splitting-and-lazy/23-code-splitting-in-react/README.md) ✅
- [Code Splitting.md](code-splitting-and-lazy/21-code-splitting.md) ✅
- [Compression and Minimizing React.md](code-splitting-and-lazy/17-compression-and-minimizing-react.md) ✅
- [How can you optimize a React application for better performance during deploy...](code-splitting-and-lazy/29-how-can-you-optimize-a-react-application-for-better/README.md) ✅
- [How do I configure vite.config.js for custom code splitting, chunking, and pr...](code-splitting-and-lazy/28-how-do-i-configure-vite-config-js-for-custom-code/README.md) ✅
- [How do you bundle your code?.md](code-splitting-and-lazy/22-how-do-you-bundle-your-code.md) ✅
- [Optimizing the build process for Reac.md](code-splitting-and-lazy/25-optimizing-the-build-process-for-reac.md) ✅
- [Reducing the size of JavaScript bundle.md](code-splitting-and-lazy/12-reducing-the-size-of-javascript-bundle.md) ✅
- [To debug a slow initial load dashboard with heavy bundles and multiple API re...](code-splitting-and-lazy/15-to-debug-a-slow-initial-load-dashboard-with-heavy-bundles.md) ✅
- [bundle size.md](code-splitting-and-lazy/19-bundle-size.md) ✅
- [code splitting in a React application?.md](code-splitting-and-lazy/11-code-splitting-in-a-react-application.md) ✅
- [differences between a development build and a production build in a React app...](code-splitting-and-lazy/24-differences-between-a-development-build-and-a-production.md) ✅
- [lazy loading in React.md](code-splitting-and-lazy/18-lazy-loading-in-react.md) ✅
- [lazy.md](code-splitting-and-lazy/07-lazy.md) ✅
- [lazyLoading.md](code-splitting-and-lazy/20-lazyloading.md) ✅
- [lazyloading in react router.md](code-splitting-and-lazy/08-lazyloading-in-react-router.md) ✅
- [optimazation build.md](code-splitting-and-lazy/16-optimazation-build.md) ✅
- [third party script.md](code-splitting-and-lazy/14-third-party-script.md) ✅
- [Adaptive loading.md](images-and-loading-ux/06-adaptive-loading.md) ✅
- _...and 55 more — browse all in [Track INDEX.md](../INDEX.md)_

### Step 5: Practice, Problems & Challenges (6)

- [How would you build a rate limiter or throttling logic for a button click?.md](16-how-would-you-build-a-rate-limiter-or-throttling-logic.md) ✅
- [implement Implement Critical CSS.md](Prioritizing%20critical%20resources/Critical%20CSS/02-implement-implement-critical-css.md) ✅
- [How do I build a performant, accessible Data Table component with TanStack Ta...](virtualization-and-lists/04-how-do-i-build-a-performant-accessible-data-table.md) ✅
- [How do you implement a dynamic height virtualized message list in React witho...](virtualization-and-lists/03-how-do-you-implement-a-dynamic-height-virtualized-message.md) ✅
- [Show me how to build a high-performance Infinite Scroll component in React us...](virtualization-and-lists/05-show-me-how-to-build-a-high-performance-infinite-scroll.md) ✅
- [Configure why-did-you-render in React TS - why-did-you-render in a React Type...](web-vitals-and-profiling/29-configure-why-did-you-render-in-react-ts-why-did-you.md) ✅
