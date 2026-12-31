# JS Internals — 45 Why-Based Questions (with Code)

> Split from `01-js-internals-45-why-based-questions.md` into **91** individual program files (**SHA-256 verified, 0 bytes lost**).

| # | File | Program / Section | Size |
| :-: | :--- | :--- | ---: |
| 0 | [00-intro-preamble.md](00-intro-preamble.md) | Overview / Preamble | 402 B |
| 1 | [01-why-does-javascript-use-a-single-threaded-model.md](01-why-does-javascript-use-a-single-threaded-model.md) | 1. Why does JavaScript use a single-threaded model? | 883 B |
| 2 | [02-why-does-the-event-loop-exist.md](02-why-does-the-event-loop-exist.md) | 2. Why does the event loop exist? | 611 B |
| 3 | [03-why-do-microtasks-execute-before-macrotasks.md](03-why-do-microtasks-execute-before-macrotasks.md) | 3. Why do microtasks execute before macrotasks? | 665 B |
| 4 | [04-why-can-promise-chains-block-rendering.md](04-why-can-promise-chains-block-rendering.md) | 4. Why can Promise chains block rendering? | 856 B |
| 5 | [05-why-does-settimeout-not-guarantee-exact-timing.md](05-why-does-settimeout-not-guarantee-exact-timing.md) | 5. Why does setTimeout not guarantee exact timing? | 559 B |
| 6 | [06-why-can-long-running-tasks-freeze-the-ui.md](06-why-can-long-running-tasks-freeze-the-ui.md) | 6. Why can long-running tasks freeze the UI? | 620 B |
| 7 | [07-why-does-call-stack-overflow-happen.md](07-why-does-call-stack-overflow-happen.md) | 7. Why does call stack overflow happen? | 497 B |
| 8 | [08-why-are-closures-powerful-in-javascript.md](08-why-are-closures-powerful-in-javascript.md) | 8. Why are closures powerful in JavaScript? | 552 B |
| 9 | [09-why-can-stale-closures-create-bugs.md](09-why-can-stale-closures-create-bugs.md) | 9. Why can stale closures create bugs? | 851 B |
| 10 | [10-why-does-lexical-scope-matter.md](10-why-does-lexical-scope-matter.md) | 10. Why does lexical scope matter? | 510 B |
| 11 | [11-why-does-hoisting-happen.md](11-why-does-hoisting-happen.md) | 11. Why does hoisting happen? | 575 B |
| 12 | [12-why-are-variables-hoisted-differently-with-var-let.md](12-why-are-variables-hoisted-differently-with-var-let.md) | 12. Why are variables hoisted differently with var, let, and const? | 873 B |
| 13 | [13-why-does-temporal-dead-zone-exist.md](13-why-does-temporal-dead-zone-exist.md) | 13. Why does temporal dead zone exist? | 425 B |
| 14 | [14-why-does-this-behave-differently-in-arrow-functions.md](14-why-does-this-behave-differently-in-arrow-functions.md) | 14. Why does this behave differently in arrow functions? | 618 B |
| 15 | [15-why-does-bind-change-function-context.md](15-why-does-bind-change-function-context.md) | 15. Why does bind change function context? | 429 B |
| 16 | [16-why-do-functions-behave-like-objects-in-javascript.md](16-why-do-functions-behave-like-objects-in-javascript.md) | 16. Why do functions behave like objects in JavaScript? | 506 B |
| 17 | [17-why-does-prototype-inheritance-exist.md](17-why-does-prototype-inheritance-exist.md) | 17. Why does prototype inheritance exist? | 509 B |
| 18 | [18-why-is-x20-proto-x20-different-from-x20.md](18-why-is-x20-proto-x20-different-from-x20.md) | 18. Why is `__proto__` different from `prototype`? | 961 B |
| 19 | [19-why-do-arrays-perform-differently-from-objects.md](19-why-do-arrays-perform-differently-from-objects.md) | 19. Why do arrays perform differently from objects? | 639 B |
| 20 | [20-why-are-sparse-arrays-problematic.md](20-why-are-sparse-arrays-problematic.md) | 20. Why are sparse arrays problematic? | 710 B |
| 21 | [21-why-does-deep-cloning-become-difficult-in-javascript.md](21-why-does-deep-cloning-become-difficult-in-javascript.md) | 21. Why does deep cloning become difficult in JavaScript? | 552 B |
| 22 | [22-why-can-json-parse-json-stringify-fail-for.md](22-why-can-json-parse-json-stringify-fail-for.md) | 22. Why can JSON.parse(JSON.stringify()) fail for cloning? | 1.0 KB |
| 23 | [23-why-does-reference-equality-matter.md](23-why-does-reference-equality-matter.md) | 23. Why does reference equality matter? | 503 B |
| 24 | [24-why-does-mutation-create-hidden-bugs.md](24-why-does-mutation-create-hidden-bugs.md) | 24. Why does mutation create hidden bugs? | 576 B |
| 25 | [25-why-are-immutable-patterns-important-in-frontend-applicati.md](25-why-are-immutable-patterns-important-in-frontend-applicati.md) | 25. Why are immutable patterns important in frontend applications? | 703 B |
| 26 | [26-why-can-memory-leaks-happen-in-javascript.md](26-why-can-memory-leaks-happen-in-javascript.md) | 26. Why can memory leaks happen in JavaScript? | 422 B |
| 27 | [27-why-do-detached-dom-nodes-leak-memory.md](27-why-do-detached-dom-nodes-leak-memory.md) | 27. Why do detached DOM nodes leak memory? | 554 B |
| 28 | [28-why-can-timers-and-intervals-cause-leaks.md](28-why-can-timers-and-intervals-cause-leaks.md) | 28. Why can timers and intervals cause leaks? | 476 B |
| 29 | [29-why-does-garbage-collection-not-clean-everything-instantly.md](29-why-does-garbage-collection-not-clean-everything-instantly.md) | 29. Why does garbage collection not clean everything instantly? | 762 B |
| 30 | [30-why-does-debounce-improve-performance.md](30-why-does-debounce-improve-performance.md) | 30. Why does debounce improve performance? | 583 B |
| 31 | [31-why-is-throttle-useful-for-heavy-events.md](31-why-is-throttle-useful-for-heavy-events.md) | 31. Why is throttle useful for heavy events? | 1.0 KB |
| 32 | [32-why-does-async-await-still-use-promises-internally.md](32-why-does-async-await-still-use-promises-internally.md) | 32. Why does async/await still use Promises internally? | 511 B |
| 33 | [33-why-can-async-functions-create-race-conditions.md](33-why-can-async-functions-create-race-conditions.md) | 33. Why can async functions create race conditions? | 875 B |
| 34 | [34-why-does-promise-all-fail-fast.md](34-why-does-promise-all-fail-fast.md) | 34. Why does Promise.all fail fast? | 443 B |
| 35 | [35-why-does-promise-allsettled-behave-differently.md](35-why-does-promise-allsettled-behave-differently.md) | 35. Why does Promise.allSettled behave differently? | 665 B |
| 36 | [36-why-are-generators-useful.md](36-why-are-generators-useful.md) | 36. Why are generators useful? | 624 B |
| 37 | [37-why-does-optional-chaining-improve-reliability.md](37-why-does-optional-chaining-improve-reliability.md) | 37. Why does optional chaining improve reliability? | 472 B |
| 38 | [38-why-can-destructuring-create-undefined-errors.md](38-why-can-destructuring-create-undefined-errors.md) | 38. Why can destructuring create undefined errors? | 491 B |
| 39 | [39-why-do-floating-point-precision-issues-happen.md](39-why-do-floating-point-precision-issues-happen.md) | 39. Why do floating-point precision issues happen? | 584 B |
| 40 | [40-why-is-nan-not-equal-to-itself.md](40-why-is-nan-not-equal-to-itself.md) | 40. Why is NaN not equal to itself? | 364 B |
| 41 | [41-why-does-behave-differently-from.md](41-why-does-behave-differently-from.md) | 41. Why does == behave differently from ===? | 525 B |
| 42 | [42-why-are-type-coercion-bugs-common-in-javascript.md](42-why-are-type-coercion-bugs-common-in-javascript.md) | 42. Why are type coercion bugs common in JavaScript? | 550 B |
| 43 | [43-why-does-object-freeze-not-create-deep-immutability.md](43-why-does-object-freeze-not-create-deep-immutability.md) | 43. Why does Object.freeze not create deep immutability? | 575 B |
| 44 | [44-why-can-recursion-become-dangerous.md](44-why-can-recursion-become-dangerous.md) | 44. Why can recursion become dangerous? | 746 B |
| 45 | [45-why-do-synchronous-loops-block-rendering.md](45-why-do-synchronous-loops-block-rendering.md) | 45. Why do synchronous loops block rendering? | 3.7 KB |
| 46 | [46-why-does-a-component-re-render.md](46-why-does-a-component-re-render.md) | 1. Why does a component re-render? | 654 B |
| 47 | [47-why-do-state-updates-feel-asynchronous.md](47-why-do-state-updates-feel-asynchronous.md) | 2. Why do state updates feel asynchronous? | 659 B |
| 48 | [48-why-can-stale-closures-create-bugs.md](48-why-can-stale-closures-create-bugs.md) | 3. Why can stale closures create bugs? | 698 B |
| 49 | [49-why-does-react-batch-updates.md](49-why-does-react-batch-updates.md) | 4. Why does React batch updates? | 531 B |
| 50 | [50-why-are-keys-important-in-list-rendering.md](50-why-are-keys-important-in-list-rendering.md) | 5. Why are keys important in list rendering? | 443 B |
| 51 | [51-why-can-wrong-keys-break-reconciliation.md](51-why-can-wrong-keys-break-reconciliation.md) | 6. Why can wrong keys break reconciliation? | 738 B |
| 52 | [52-why-do-memory-leaks-happen.md](52-why-do-memory-leaks-happen.md) | 7. Why do memory leaks happen? | 545 B |
| 53 | [53-why-does-unnecessary-context-usage-hurt-performance.md](53-why-does-unnecessary-context-usage-hurt-performance.md) | 8. Why does unnecessary Context usage hurt performance? | 842 B |
| 54 | [54-why-does-rendering-large-lists-become-slow.md](54-why-does-rendering-large-lists-become-slow.md) | 9. Why does rendering large lists become slow? | 439 B |
| 55 | [55-why-does-virtualization-improve-performance.md](55-why-does-virtualization-improve-performance.md) | 10. Why does virtualization improve performance? | 631 B |
| 56 | [56-why-does-layout-thrashing-happen.md](56-why-does-layout-thrashing-happen.md) | 11. Why does layout thrashing happen? | 588 B |
| 57 | [57-why-are-repaint-and-reflow-expensive.md](57-why-are-repaint-and-reflow-expensive.md) | 12. Why are repaint and reflow expensive? | 628 B |
| 58 | [58-why-do-animations-lag.md](58-why-do-animations-lag.md) | 13. Why do animations lag? | 441 B |
| 59 | [59-why-is-transform-smoother-than-top-left.md](59-why-is-transform-smoother-than-top-left.md) | 14. Why is transform smoother than top/left? | 542 B |
| 60 | [60-why-does-requestanimationframe-improve-animations.md](60-why-does-requestanimationframe-improve-animations.md) | 15. Why does requestAnimationFrame improve animations? | 724 B |
| 61 | [61-why-do-microtasks-execute-before-macrotasks.md](61-why-do-microtasks-execute-before-macrotasks.md) | 16. Why do microtasks execute before macrotasks? | 492 B |
| 62 | [62-why-does-the-event-loop-matter-so-much.md](62-why-does-the-event-loop-matter-so-much.md) | 17. Why does the event loop matter so much? | 373 B |
| 63 | [63-why-can-long-javascript-tasks-freeze-the-ui.md](63-why-can-long-javascript-tasks-freeze-the-ui.md) | 18. Why can long JavaScript tasks freeze the UI? | 441 B |
| 64 | [64-why-does-hydration-fail-in-ssr-applications.md](64-why-does-hydration-fail-in-ssr-applications.md) | 19. Why does hydration fail in SSR applications? | 468 B |
| 65 | [65-why-do-hydration-mismatches-happen.md](65-why-do-hydration-mismatches-happen.md) | 20. Why do hydration mismatches happen? | 783 B |
| 66 | [66-why-does-code-splitting-improve-performance.md](66-why-does-code-splitting-improve-performance.md) | 21. Why does code splitting improve performance? | 427 B |
| 67 | [67-why-does-lazy-loading-reduce-bundle-size.md](67-why-does-lazy-loading-reduce-bundle-size.md) | 22. Why does lazy loading reduce bundle size? | 494 B |
| 68 | [68-why-can-useeffect-create-infinite-loops.md](68-why-can-useeffect-create-infinite-loops.md) | 23. Why can useEffect create infinite loops? | 627 B |
| 69 | [69-why-do-stale-dependencies-create-bugs.md](69-why-do-stale-dependencies-create-bugs.md) | 24. Why do stale dependencies create bugs? | 458 B |
| 70 | [70-why-can-async-requests-update-unmounted-components.md](70-why-can-async-requests-update-unmounted-components.md) | 25. Why can async requests update unmounted components? | 811 B |
| 71 | [71-why-do-race-conditions-happen.md](71-why-do-race-conditions-happen.md) | 26. Why do race conditions happen? | 503 B |
| 72 | [72-why-does-excessive-dom-depth-hurt-performance.md](72-why-does-excessive-dom-depth-hurt-performance.md) | 27. Why does excessive DOM depth hurt performance? | 556 B |
| 73 | [73-why-is-memoization-not-always-beneficial.md](73-why-is-memoization-not-always-beneficial.md) | 28. Why is memoization not always beneficial? | 468 B |
| 74 | [74-why-does-prop-drilling-become-problematic.md](74-why-does-prop-drilling-become-problematic.md) | 29. Why does prop drilling become problematic? | 567 B |
| 75 | [75-why-does-react-fiber-exist.md](75-why-does-react-fiber-exist.md) | 30. Why does React Fiber exist? | 378 B |
| 76 | [76-why-did-react-move-away-from-stack-reconciliation.md](76-why-did-react-move-away-from-stack-reconciliation.md) | 31. Why did React move away from stack reconciliation? | 414 B |
| 77 | [77-why-does-concurrent-rendering-improve-ux.md](77-why-does-concurrent-rendering-improve-ux.md) | 32. Why does concurrent rendering improve UX? | 808 B |
| 78 | [78-why-does-compositing-improve-animation-performance.md](78-why-does-compositing-improve-animation-performance.md) | 33. Why does compositing improve animation performance? | 481 B |
| 79 | [79-why-are-browser-rendering-pipelines-important.md](79-why-are-browser-rendering-pipelines-important.md) | 34. Why are browser rendering pipelines important? | 368 B |
| 80 | [80-why-can-unnecessary-re-renders-destroy-performance.md](80-why-can-unnecessary-re-renders-destroy-performance.md) | 35. Why can unnecessary re-renders destroy performance? | 677 B |
| 81 | [81-why-does-caching-improve-frontend-speed.md](81-why-does-caching-improve-frontend-speed.md) | 36. Why does caching improve frontend speed? | 512 B |
| 82 | [82-why-can-excessive-useeffect-usage-become-unpredictable.md](82-why-can-excessive-useeffect-usage-become-unpredictable.md) | 37. Why can excessive useEffect usage become unpredictable? | 550 B |
| 83 | [83-why-do-frontend-applications-slow-down-over-time.md](83-why-do-frontend-applications-slow-down-over-time.md) | 38. Why do frontend applications slow down over time? | 573 B |
| 84 | [84-why-should-profiling-happen-before-optimization.md](84-why-should-profiling-happen-before-optimization.md) | 39. Why should profiling happen before optimization? | 931 B |
| 85 | [85-why-do-browsers-optimize-scrolling-separately.md](85-why-do-browsers-optimize-scrolling-separately.md) | 40. Why do browsers optimize scrolling separately? | 527 B |
| 86 | [86-why-are-passive-event-listeners-important.md](86-why-are-passive-event-listeners-important.md) | 41. Why are passive event listeners important? | 616 B |
| 87 | [87-why-can-synchronous-code-block-rendering.md](87-why-can-synchronous-code-block-rendering.md) | 42. Why can synchronous code block rendering? | 507 B |
| 88 | [88-why-does-react-schedule-updates-differently.md](88-why-does-react-schedule-updates-differently.md) | 43. Why does React schedule updates differently? | 730 B |
| 89 | [89-why-can-context-updates-trigger-unnecessary-renders.md](89-why-can-context-updates-trigger-unnecessary-renders.md) | 44. Why can Context updates trigger unnecessary renders? | 641 B |
| 90 | [90-why-does-ssr-improve-seo.md](90-why-does-ssr-improve-seo.md) | 45. Why does SSR improve SEO? | 3.5 KB |
