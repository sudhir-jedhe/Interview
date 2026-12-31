# useEffect and LayoutEffect

> **Parent Folder:** [../README.md](../README.md)  
> **39** study notes · **37** with code examples (95%)

## Study Sequence

| # | File | Code | Lines | Topic |
| :-: | :--- | :---: | ---: | :--- |
| 1 | [01-what-are-sideeffect-when-does-useeffect-run.md](01-what-are-sideeffect-when-does-useeffect-run.md) | ✅ | 102 | 1. What is a Side Effect? |
| 2 | [02-what-are-the-best-practices-for-writing-cleanup-func...](02-what-are-the-best-practices-for-writing-cleanup-functions.md) | ✅ | 179 | 1. Match Every Setup with a Mirror Cleanup |
| 3 | [03-what-is-the-purpose-of-react-18-s-useinsertioneffect...](03-what-is-the-purpose-of-react-18-s-useinsertioneffect-and.md) | ✅ | 91 | The Complete React 18 Effect Timeline |
| 4 | [04-what-is-the-difference-between-uselayouteffect-and.md](04-what-is-the-difference-between-uselayouteffect-and.md) | ✅ | 77 | What is the difference between useLayoutEffect and useEffect in React regarding rende |
| 5 | [05-what-is-the-difference-between-useeffect-and.md](05-what-is-the-difference-between-useeffect-and.md) | ✅ | 392 | Key Differences at a Glance |
| 6 | [06-useeffectonlyonce.md](06-useeffectonlyonce.md) | — | 27 | useEffectOnlyOnce |
| 7 | [07-what-happens-if-you-forget-the-dependency-array-in.md](07-what-happens-if-you-forget-the-dependency-array-in.md) | ✅ | 30 | What happens if you forget the dependency array in useEffect? |
| 8 | [08-what-happens-when-calling-setstate-inside-useeffect.md](08-what-happens-when-calling-setstate-inside-useeffect.md) | ✅ | 97 | What-happens-when-calling-setState-inside-useEffect-without-deps |
| 9 | [09-why-is-useeffect-async-not-recommended.md](09-why-is-useeffect-async-not-recommended.md) | — | 46 | Why is useEffect(async () => {}, []) not recommended? |
| 10 | [10-useeffect.md](10-useeffect.md) | ✅ | 107 | 1. Basic Syntax |
| 11 | [11-how-do-closures-cause-stale-state-bugs-in-react-hook...](11-how-do-closures-cause-stale-state-bugs-in-react-hooks.md) | ✅ | 105 | How do closures cause stale state bugs in React hooks like useEffect, and how do you  |
| 12 | [12-why-can-t-we-pass-an-async-function-directly-to-usee...](12-why-can-t-we-pass-an-async-function-directly-to-useeffect.md) | ✅ | 95 | Why Can't We Pass an Async Function Directly to useEffect? |
| 13 | [13-why-ref-current-is-null-during-render-vs-populated-i...](13-why-ref-current-is-null-during-render-vs-populated-in.md) | ✅ | 81 | Why ref.current is null During Render vs. Populated in useLayoutEffect |
| 14 | [14-named-useeffect-functions.md](14-named-useeffect-functions.md) | ✅ | 99 | Named useEffect Functions: Clean Code & Debuggability |
| 15 | [15-useeffect-and-uselayouteffect.md](15-useeffect-and-uselayouteffect.md) | ✅ | 87 | Execution Timeline Comparison |
| 16 | [16-how-do-you-adjust-or-reset-state-during-rendering-wh...](16-how-do-you-adjust-or-reset-state-during-rendering-when.md) | ✅ | 107 | How do you adjust or reset state during rendering when props change in React without  |
| 17 | [17-useeffectevent.md](17-useeffectevent.md) | ✅ | 122 | 1. Reference |
| 18 | [18-react-s-layout-phase-ref-attachments-uselayouteffect.md](18-react-s-layout-phase-ref-attachments-uselayouteffect.md) | ✅ | 105 | React's Layout Phase: Ref Attachments & useLayoutEffect |
| 19 | [19-explain-what-useinsertioneffect-is-and-how-its-execu...](19-explain-what-useinsertioneffect-is-and-how-its-execution.md) | ✅ | 83 | The Problem It Solves: Style Invalidation & Forced Reflows |
| 20 | [20-how-do-you-detect-and-fix-layout-thrashing-caused-by.md](20-how-do-you-detect-and-fix-layout-thrashing-caused-by/README.md) | ✅ | 165 | 1. Detecting Layout Thrashing |
| 21 | [21-migrating-useref-callback-hacks-to-useeffectevent.md](21-migrating-useref-callback-hacks-to-useeffectevent.md) | ✅ | 172 | The Anatomy of the Legacy useRef Hack |
| 22 | [22-uselayouteffect.md](22-uselayouteffect.md) | ✅ | 110 | Between the DOM updating and the browser painting, there is a window which many React |
| 23 | [23-explain-the-layout-phase-in-detail-focusing-on-ref.md](23-explain-the-layout-phase-in-detail-focusing-on-ref.md) | ✅ | 134 | 1. Timing in the Rendering Pipeline |
| 24 | [24-how-does-useeffect-work-and-what-common-mistakes-do.md](24-how-does-useeffect-work-and-what-common-mistakes-do.md) | ✅ | 208 | How useEffect Works |
| 25 | [25-usecase-of-useeffect.md](25-usecase-of-useeffect.md) | ✅ | 281 | 1️⃣ Data Fetching |
| 26 | [26-explain-the-passive-effects-phase-in-detail-focusing...](26-explain-the-passive-effects-phase-in-detail-focusing-on.md) | ✅ | 158 | 1. Execution Pipeline & Browser Paint Intermission |
| 27 | [27-how-useeffectevent-separates-non-reactive-logic-from.md](27-how-useeffectevent-separates-non-reactive-logic-from.md) | ✅ | 230 | The Core Problem: Reactive vs. Non-Reactive Logic |
| 28 | [28-useeffect1.md](28-useeffect1.md) | ✅ | 261 | How It Works |
| 29 | [29-multiple-useeffects-in-a-same-component.md](29-multiple-useeffects-in-a-same-component.md) | ✅ | 523 | 1. Example: Multiple useEffects |
| 30 | [30-what-does-the-dependency-array-of-useeffect-affect.md](30-what-does-the-dependency-array-of-useeffect-affect.md) | ✅ | 473 | The Three Ways to Use the Dependency Array |
| 31 | [31-useeffect-vs-uselayouteffect-in-react.md](31-useeffect-vs-uselayouteffect-in-react.md) | ✅ | 637 | useEffect vs useLayoutEffect in React |
| 32 | [32-usestate-vs-useeffect.md](32-usestate-vs-useeffect.md) | ✅ | 907 | 1. Explain the use of useState hook in React |
| 33 | [33-compare-key-resetting-vs-uselayouteffect-for-zero-fl...](33-compare-key-resetting-vs-uselayouteffect-for-zero-flicker.md) | ✅ | 644 | Render Phase vs. Commit Phase in React Fiber |
| 34 | [34-how-can-we-fetch-api-data-without-using-useeffect-ho...](34-how-can-we-fetch-api-data-without-using-useeffect-hook.md) | ✅ | 1,061 | 1. Using use() hook (React 19) |
| 35 | [35-show-a-practical-code-example-comparing-useeffect-vs.md](35-show-a-practical-code-example-comparing-useeffect-vs.md) | ✅ | 98 | The Problem with useEffect (Causes Visual Flicker) |
| 36 | [36-show-how-to-create-a-custom-usemeasure-hook-using.md](36-show-how-to-create-a-custom-usemeasure-hook-using.md) | ✅ | 165 | Show how to create a custom useMeasure hook using useLayoutEffect and ResizeObserver  |
| 37 | [37-explain-the-differences-between-uselayouteffect-and.md](37-explain-the-differences-between-uselayouteffect-and.md) | ✅ | 150 | 1. Timing & Execution Differences |
| 38 | [38-when-is-uselayouteffect-strictly-required-in-react-v...](38-when-is-uselayouteffect-strictly-required-in-react-versus.md) | ✅ | 117 | The Execution Timeline |
| 39 | [39-compare-useeffect-and-uselayouteffect-execution-timi...](39-compare-useeffect-and-uselayouteffect-execution-timing.md) | ✅ | 601 | 1. The Internal Fiber Queue Structures |
