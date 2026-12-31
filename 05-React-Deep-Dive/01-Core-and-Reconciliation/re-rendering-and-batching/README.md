# re rendering and batching

> **Parent Folder:** [../README.md](../README.md)  
> **51** study notes · **47** with code examples (92%)

## Study Sequence

| # | File | Code | Lines | Topic |
| :-: | :--- | :---: | ---: | :--- |
| 1 | [01-what-is-interruptible-rendering.md](01-what-is-interruptible-rendering.md) | — | 33 | The Problem: Synchronous Rendering |
| 2 | [02-what-is-re-rendering-how-to-avoid-it.md](02-what-is-re-rendering-how-to-avoid-it.md) | ✅ | 116 | What is Re-Rendering? |
| 3 | [03-what-are-all-the-triggers-and-reasons-that-cause-a-r...](03-what-are-all-the-triggers-and-reasons-that-cause-a-react.md) | ✅ | 69 | 1. State Updates (useState / useReducer) |
| 4 | [04-what-is-render-and-commit-phase.md](04-what-is-render-and-commit-phase.md) | ✅ | 85 | The 3-Step Screen Update Lifecycle |
| 5 | [05-what-are-the-best-techniques-to-prevent-unnecessary.md](05-what-are-the-best-techniques-to-prevent-unnecessary.md) | ✅ | 136 | What are the best techniques to prevent unnecessary consumer re-renders inside Compou |
| 6 | [06-why-do-we-use-the-spread-operator-instead-of-push-in...](06-why-do-we-use-the-spread-operator-instead-of-push-in-react.md) | ✅ | 53 | Why do we use the spread operator instead of push() in React? |
| 7 | [07-what-happens-when-you-update-state-during-render.md](07-what-happens-when-you-update-state-during-render.md) | ✅ | 59 | What happens when you update state during render? |
| 8 | [08-flushsync.md](08-flushsync.md) | ✅ | 133 | What is flushSync in React? |
| 9 | [09-explain-what-happens-when-setstate-is-called-in-reac...](09-explain-what-happens-when-setstate-is-called-in-react.md) | ✅ | 62 | 1. The Queue and Schedule Phase |
| 10 | [10-how-does-state-colocation-pushing-state-down-prevent.md](10-how-does-state-colocation-pushing-state-down-prevent.md) | ✅ | 103 | How does state colocation (pushing state down) prevent parent-driven re-renders witho |
| 11 | [11-how-do-you-use-the-react-devtools-profiler-to-detect...](11-how-do-you-use-the-react-devtools-profiler-to-detect-and.md) | — | 69 | How do you use the React DevTools Profiler to detect and debug unnecessary component  |
| 12 | [12-show-how-to-use-the-chrome-devtools-speculative-load...](12-show-how-to-use-the-chrome-devtools-speculative-loads.md) | ✅ | 70 | Step 1: Open the Speculative Loads Panel |
| 13 | [13-explain-the-html-speculation-rules-api-and-how-it-en...](13-explain-the-html-speculation-rules-api-and-how-it-enables.md) | ✅ | 87 | Core Concept: Prefetch vs. Prerender |
| 14 | [14-react-rendering.md](14-react-rendering.md) | ✅ | 80 | 1. Trigger Phase (State Update) |
| 15 | [15-usestae.md](15-usestae.md) | — | 49 | Junior / Entry-Level |
| 16 | [16-if-a-parent-component-is-re-rendering-unnecessarily.md](16-if-a-parent-component-is-re-rendering-unnecessarily.md) | ✅ | 145 | 1. Wrap Child Components with React.memo |
| 17 | [17-explain-how-lifting-content-up-via-the-children-prop.md](17-explain-how-lifting-content-up-via-the-children-prop.md) | ✅ | 96 | Explain how lifting content up via the children prop avoids unnecessary re-renders in |
| 18 | [18-why-react-memo-re-renders-on-context-changes.md](18-why-react-memo-re-renders-on-context-changes.md) | ✅ | 95 | Why React.memo Re-renders on Context Changes: lanes vs. childLanes |
| 19 | [19-the-component-is-re-rendering-every-time-state-chang...](19-the-component-is-re-rendering-every-time-state-changes.md) | ✅ | 100 | 1. Why Does a Component Re-Render on State Change? |
| 20 | [20-how-do-i-use-the-react-devtools-profiler-to-identify.md](20-how-do-i-use-the-react-devtools-profiler-to-identify.md) | — | 79 | Step 1: Enable "Record Why Each Component Rendered" |
| 21 | [21-explain-what-happen-when-the-use-state-setter-functi...](21-explain-what-happen-when-the-use-state-setter-function-is.md) | ✅ | 124 | Step-by-Step Lifecycle of a State Update |
| 22 | [22-how-does-concurrent-rendering-in-react-18-interact-w...](22-how-does-concurrent-rendering-in-react-18-interact-with.md) | ✅ | 93 | The Problem: Concurrent Rendering vs. Dynamic Style Injection |
| 23 | [23-how-do-you-use-react-developer-tools-profiler-and-wh...](23-how-do-you-use-react-developer-tools-profiler-and-why-did.md) | ✅ | 140 | Part 1: React Developer Tools Profiler |
| 24 | [24-what-will-happen-if-the-key-prop-is-missing-in-the-l...](24-what-will-happen-if-the-key-prop-is-missing-in-the-list.md) | ✅ | 190 | 1. Significant Performance Degradation |
| 25 | [25-how-does-react-queue-microtasks-for-discrete-events-...](25-how-does-react-queue-microtasks-for-discrete-events-and.md) | ✅ | 157 | Under the Hood: scheduleMicrotask & flushSyncCallbacks |
| 26 | [26-components-share-one-context-it-updates-what-re-rend...](26-components-share-one-context-it-updates-what-re-renders.md) | ✅ | 148 | Why Do All 50 Consumers Re-Render? |
| 27 | [27-how-passing-components-as-children-prevents-re-rende...](27-how-passing-components-as-children-prevents-re-renders.md) | ✅ | 194 | Passing components via the children prop (or other named props) prevents unnecessary  |
| 28 | [28-how-do-you-split-react-context-to-prevent-unnecessar...](28-how-do-you-split-react-context-to-prevent-unnecessary-re.md) | ✅ | 171 | Strategy 1: Separate State from Action Handlers (The Dual-Context Pattern) |
| 29 | [29-react-s-before-mutation-phase-capturing-pre-update-d...](29-react-s-before-mutation-phase-capturing-pre-update-dom.md) | ✅ | 171 | React's Before Mutation Phase: Capturing Pre-Update DOM State |
| 30 | [30-how-to-avoid-re-rendering-in-react.md](30-how-to-avoid-re-rendering-in-react.md) | ✅ | 256 | 1. Using React.memo() |
| 31 | [31-explain-the-commit-phase-sub-phases-in-detail-before.md](31-explain-the-commit-phase-sub-phases-in-detail-before.md) | ✅ | 114 | Once the Render Phase finishes calculating changes and building the WorkInProgress Fi |
| 32 | [32-react-s-commit-phase-from-workinprogress-to-real-dom.md](32-react-s-commit-phase-from-workinprogress-to-real-dom.md) | ✅ | 114 | React's Commit Phase: From WorkInProgress to Real DOM |
| 33 | [33-how-does-key-work-when-resetting-component-state-on.md](33-how-does-key-work-when-resetting-component-state-on/README.md) | ✅ | 273 | React binds component state to a specific Fiber node at a specific position in the tr |
| 34 | [34-react-rendering-pipeline.md](34-react-rendering-pipeline.md) | ✅ | 191 | The Complete React Rendering Pipeline |
| 35 | [35-batching.md](35-batching.md) | ✅ | 320 | React State Batching |
| 36 | [36-a-parent-component-update-and-all-child-component-re.md](36-a-parent-component-update-and-all-child-component-re.md) | ✅ | 440 | 1. Wrap the Child Component with React.memo |
| 37 | [37-explain-react-s-render-phase-and-commit-phase-in-det...](37-explain-react-s-render-phase-and-commit-phase-in-detail.md) | ✅ | 163 | Phase 1: The Render Phase |
| 38 | [38-what-does-re-rendering-mean-in-react.md](38-what-does-re-rendering-mean-in-react/README.md) | ✅ | 510 | What Triggers a Re-render? |
| 39 | [39-commitphase.md](39-commitphase.md) | ✅ | 444 | 𝗧𝗵𝗲 𝗥𝗲𝗻𝗱𝗲𝗿 𝗣𝗵𝗮𝘀𝗲 𝗱𝗲𝗰𝗶𝗱𝗲𝘀 𝘄𝗵𝗮𝘁 𝗻𝗲𝗲𝗱𝘀 𝘁𝗼 𝗰𝗵𝗮𝗻𝗴𝗲. 𝗧𝗵𝗲 𝗖𝗼𝗺𝗺𝗶𝘁 𝗣𝗵𝗮𝘀𝗲 𝗺𝗮𝗸𝗲𝘀 𝗶𝘁 𝗵𝗮𝗽𝗽𝗲𝗻. 𝗧𝗵𝗶𝘀 |
| 40 | [40-how-react-actually-re-renders.md](40-how-react-actually-re-renders.md) | ✅ | 877 | How React Actually Re-renders — Deep Dive for Senior React Developers |
| 41 | [41-why-keys-are-needed-in-react.md](41-why-keys-are-needed-in-react.md) | ✅ | 540 | Why keys Are Needed in React |
| 42 | [42-react-memo-does-not-stop-every-re-render.md](42-react-memo-does-not-stop-every-re-render.md) | ✅ | 563 | When React.memo SKIPS Re-renders |
| 43 | [43-why.md](43-why.md) | ✅ | 737 | React Core & State Mechanics |
| 44 | [44-concurrent-rendering-in-react.md](44-concurrent-rendering-in-react.md) | ✅ | 1,237 | Concurrent Rendering in React 18: |
| 45 | [45-callback-function-in-setstate.md](45-callback-function-in-setstate/README.md) | ✅ | 1,484 | Purpose of the callback function in setState() |
| 46 | [46-show-code-examples-of-javascript-layout-thrashing-an...](46-show-code-examples-of-javascript-layout-thrashing-and-how/README.md) | ✅ | 90 | The Anti-Pattern: Layout Thrashing |
| 47 | [47-show-how-to-prevent-unnecessary-re-renders-in-react.md](47-show-how-to-prevent-unnecessary-re-renders-in-react.md) | ✅ | 145 | Show how to prevent unnecessary re-renders in React Context using the separate State  |
| 48 | [48-what-are-the-best-patterns-to-prevent-unnecessary-re.md](48-what-are-the-best-patterns-to-prevent-unnecessary-re.md) | ✅ | 121 | What are the best patterns to prevent unnecessary re-renders when using React Context |
| 49 | [49-how-do-you-implement-the-roving-tabindex-pattern-for.md](49-how-do-you-implement-the-roving-tabindex-pattern-for.md) | ✅ | 214 | How do you implement the roving tabindex pattern for keyboard navigation in React com |
| 50 | [50-a-slow-react-application-is-not-necessarily-a-react.md](50-a-slow-react-application-is-not-necessarily-a-react.md) | ✅ | 269 | 1. Diagnose before optimizing |
| 51 | [51-how-does-react-18-automatic-batching-work-across-tim...](51-how-does-react-18-automatic-batching-work-across-timeouts.md) | ✅ | 111 | React 17 vs. React 18: What Changed? |
