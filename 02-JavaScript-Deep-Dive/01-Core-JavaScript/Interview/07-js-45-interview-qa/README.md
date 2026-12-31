# 45 JavaScript Interview Questions & Answers

> Split from `07-interview11.md` into **46** focused files (**SHA-256 verified, 0 bytes lost**).  
> Back to parent folder: [../README.md](../README.md)

| # | File | Topic / Question | Size |
| :-: | :--- | :--- | ---: |
| 0 | [00-intro-preamble.md](00-intro-preamble.md) | Introduction & Table of Contents | 205 B |
| 1 | [01-why-does-javascript-use-a-single-threaded-model.md](01-why-does-javascript-use-a-single-threaded-model.md) | 1. Why does JavaScript use a single-threaded model? | 866 B |
| 2 | [02-why-does-the-event-loop-exist.md](02-why-does-the-event-loop-exist.md) | 2. Why does the event loop exist? | 2.2 KB |
| 3 | [03-why-do-microtasks-execute-before-macrotasks.md](03-why-do-microtasks-execute-before-macrotasks.md) | 3. Why do microtasks execute before macrotasks? | 822 B |
| 4 | [04-why-can-promise-chains-block-rendering.md](04-why-can-promise-chains-block-rendering.md) | 4. Why can Promise chains block rendering? | 727 B |
| 5 | [05-why-does-settimeout-not-guarantee-exact-timing.md](05-why-does-settimeout-not-guarantee-exact-timing.md) | 5. Why does `setTimeout` not guarantee exact timing? | 704 B |
| 6 | [06-why-can-long-running-tasks-freeze-the-ui.md](06-why-can-long-running-tasks-freeze-the-ui.md) | 6. Why can long-running tasks freeze the UI? | 748 B |
| 7 | [07-why-does-call-stack-overflow-happen.md](07-why-does-call-stack-overflow-happen.md) | 7. Why does call stack overflow happen? | 734 B |
| 8 | [08-why-are-closures-powerful-in-javascript.md](08-why-are-closures-powerful-in-javascript.md) | 8. Why are closures powerful in JavaScript? | 888 B |
| 9 | [09-why-can-stale-closures-create-bugs.md](09-why-can-stale-closures-create-bugs.md) | 9. Why can stale closures create bugs? | 728 B |
| 10 | [10-why-does-lexical-scope-matter.md](10-why-does-lexical-scope-matter.md) | 10. Why does lexical scope matter? | 693 B |
| 11 | [11-why-does-hoisting-happen.md](11-why-does-hoisting-happen.md) | 11. Why does hoisting happen? | 658 B |
| 12 | [12-why-are-variables-hoisted-differently-with-var-let.md](12-why-are-variables-hoisted-differently-with-var-let.md) | 12. Why are variables hoisted differently with `var`, `let`, and `const`? | 675 B |
| 13 | [13-why-does-temporal-dead-zone-exist.md](13-why-does-temporal-dead-zone-exist.md) | 13. Why does temporal dead zone exist? | 639 B |
| 14 | [14-why-does-this-behave-differently-in-arrow-functions.md](14-why-does-this-behave-differently-in-arrow-functions.md) | 14. Why does `this` behave differently in arrow functions? | 1005 B |
| 15 | [15-why-does-bind-change-function-context.md](15-why-does-bind-change-function-context.md) | 15. Why does `bind` change function context? | 593 B |
| 16 | [16-why-do-functions-behave-like-objects-in-javascript.md](16-why-do-functions-behave-like-objects-in-javascript.md) | 16. Why do functions behave like objects in JavaScript? | 709 B |
| 17 | [17-why-does-prototype-inheritance-exist.md](17-why-does-prototype-inheritance-exist.md) | 17. Why does prototype inheritance exist? | 705 B |
| 18 | [18-why-is-proto-different-from-prototype.md](18-why-is-proto-different-from-prototype.md) | 18. Why is `__proto__` different from `prototype`? | 634 B |
| 19 | [19-why-do-arrays-perform-differently-from-objects.md](19-why-do-arrays-perform-differently-from-objects.md) | 19. Why do arrays perform differently from objects? | 655 B |
| 20 | [20-why-are-sparse-arrays-problematic.md](20-why-are-sparse-arrays-problematic.md) | 20. Why are sparse arrays problematic? | 646 B |
| 21 | [21-why-does-deep-cloning-become-difficult-in-javascript.md](21-why-does-deep-cloning-become-difficult-in-javascript.md) | 21. Why does deep cloning become difficult in JavaScript? | 895 B |
| 22 | [22-why-can-json-parse-json-stringify-fail-for.md](22-why-can-json-parse-json-stringify-fail-for.md) | 22. Why can `JSON.parse(JSON.stringify())` fail for cloning? | 648 B |
| 23 | [23-why-does-reference-equality-matter.md](23-why-does-reference-equality-matter.md) | 23. Why does reference equality matter? | 646 B |
| 24 | [24-why-does-mutation-create-hidden-bugs.md](24-why-does-mutation-create-hidden-bugs.md) | 24. Why does mutation create hidden bugs? | 618 B |
| 25 | [25-why-are-immutable-patterns-important-in-frontend-application.md](25-why-are-immutable-patterns-important-in-frontend-application.md) | 25. Why are immutable patterns important in frontend applications? | 706 B |
| 26 | [26-why-can-memory-leaks-happen-in-javascript.md](26-why-can-memory-leaks-happen-in-javascript.md) | 26. Why can memory leaks happen in JavaScript? | 619 B |
| 27 | [27-why-do-detached-dom-nodes-leak-memory.md](27-why-do-detached-dom-nodes-leak-memory.md) | 27. Why do detached DOM nodes leak memory? | 746 B |
| 28 | [28-why-can-timers-and-intervals-cause-leaks.md](28-why-can-timers-and-intervals-cause-leaks.md) | 28. Why can timers and intervals cause leaks? | 624 B |
| 29 | [29-why-does-garbage-collection-not-clean-everything-instantly.md](29-why-does-garbage-collection-not-clean-everything-instantly.md) | 29. Why does garbage collection not clean everything instantly? | 1.2 KB |
| 30 | [30-why-does-debounce-improve-performance.md](30-why-does-debounce-improve-performance.md) | 30. Why does debounce improve performance? | 687 B |
| 31 | [31-why-is-throttle-useful-for-heavy-events.md](31-why-is-throttle-useful-for-heavy-events.md) | 31. Why is throttle useful for heavy events? | 725 B |
| 32 | [32-why-does-async-await-still-use-promises-internally.md](32-why-does-async-await-still-use-promises-internally.md) | 32. Why does `async/await` still use Promises internally? | 588 B |
| 33 | [33-why-can-async-functions-create-race-conditions.md](33-why-can-async-functions-create-race-conditions.md) | 33. Why can `async` functions create race conditions? | 738 B |
| 34 | [34-why-does-promise-all-fail-fast.md](34-why-does-promise-all-fail-fast.md) | 34. Why does `Promise.all` fail fast? | 662 B |
| 35 | [35-why-does-promise-allsettled-behave-differently.md](35-why-does-promise-allsettled-behave-differently.md) | 35. Why does `Promise.allSettled` behave differently? | 627 B |
| 36 | [36-why-are-generators-useful.md](36-why-are-generators-useful.md) | 36. Why are generators useful? | 565 B |
| 37 | [37-why-does-optional-chaining-improve-reliability.md](37-why-does-optional-chaining-improve-reliability.md) | 37. Why does optional chaining improve reliability? | 478 B |
| 38 | [38-why-can-destructuring-create-undefined-errors.md](38-why-can-destructuring-create-undefined-errors.md) | 38. Why can destructuring create undefined errors? | 578 B |
| 39 | [39-why-do-floating-point-precision-issues-happen.md](39-why-do-floating-point-precision-issues-happen.md) | 39. Why do floating-point precision issues happen? | 626 B |
| 40 | [40-why-is-nan-not-equal-to-itself.md](40-why-is-nan-not-equal-to-itself.md) | 40. Why is `NaN` not equal to itself? | 524 B |
| 41 | [41-why-does-behave-differently-from.md](41-why-does-behave-differently-from.md) | 41. Why does `==` behave differently from `===`? | 539 B |
| 42 | [42-why-are-type-coercion-bugs-common-in-javascript.md](42-why-are-type-coercion-bugs-common-in-javascript.md) | 42. Why are type coercion bugs common in JavaScript? | 496 B |
| 43 | [43-why-does-object-freeze-not-create-deep-immutability.md](43-why-does-object-freeze-not-create-deep-immutability.md) | 43. Why does `Object.freeze` not create deep immutability? | 546 B |
| 44 | [44-why-can-recursion-become-dangerous.md](44-why-can-recursion-become-dangerous.md) | 44. Why can recursion become dangerous? | 615 B |
| 45 | [45-why-do-synchronous-loops-block-rendering.md](45-why-do-synchronous-loops-block-rendering.md) | 45. Why do synchronous loops block rendering? | 6.6 KB |
