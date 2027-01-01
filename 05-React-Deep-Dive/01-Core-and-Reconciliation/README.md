# Study Guide: 01-Core-and-Reconciliation

> **Track:** [05-React-Deep-Dive](../README.md) · **Full Track Index:** [INDEX.md](../INDEX.md) · **Interview Hub:** [00-INTERVIEW-HUB.md](../../14-Interview-Preparation-and-Mastery/00-INTERVIEW-HUB.md)  
> **Notes:** `212` · **With code examples:** `194` (92%)

## Sub-Modules

- [Output-Based](Output-Based/README.md) (`32` notes)
- [React-Reconciliation](React-Reconciliation/) (`1` notes)
- [Rendering-Patterns](Rendering-Patterns/) (`1` notes)
- [assets](assets/) (`0` notes)
- [events-and-syntheticevent](events-and-syntheticevent/README.md) (`5` notes)
- [fiber-and-reconciliation](fiber-and-reconciliation/README.md) (`51` notes)
- [jsx-props-and-basics](jsx-props-and-basics/README.md) (`30` notes)
- [lifecycle-and-strict-mode](lifecycle-and-strict-mode/README.md) (`24` notes)
- [re-rendering-and-batching](re-rendering-and-batching/README.md) (`51` notes)
- [suspense-and-concurrent](suspense-and-concurrent/README.md) (`10` notes)

## Recommended Sequential Study Order

Follow steps **1 → 5** so theory builds naturally into code, quizzes, and hands-on practice.

### Step 1: Fundamentals & Core Concepts (49)

- [Client-Side Rendering (CSR) in ReactJS.md](02-client-side-rendering-csr-in-reactjs.md)
- [How do I use the React DevTools Profiler to find unnecessary renders?.md](01-how-do-i-use-the-react-devtools-profiler-to-find.md)
- [What is React Fiber?.md](fiber-and-reconciliation/40-what-is-react-fiber.md)
- [What is reconciliation?.md](fiber-and-reconciliation/01-what-is-reconciliation.md)
- [What is the Virtual DOM.md](fiber-and-reconciliation/03-what-is-the-virtual-dom.md) ✅
- [What is the purpose of the key prop in React?.md](fiber-and-reconciliation/04-what-is-the-purpose-of-the-key-prop-in-react.md) ✅
- [What is the significance of the React Fiber architecture?.md](fiber-and-reconciliation/25-what-is-the-significance-of-the-react-fiber-architecture.md)
- [what is virtual Dom.md](fiber-and-reconciliation/02-what-is-virtual-dom.md)
- [2. ReactDOM.md](jsx-props-and-basics/28-reactdom.md) ✅
- [Conditional rendering in React.md](jsx-props-and-basics/27-conditional-rendering-in-react/README.md) ✅
- [Explain why props changing is technically a symptom, not a trigger.md](jsx-props-and-basics/21-explain-why-props-changing-is-technically-a-symptom-not-a.md) ✅
- [Fragment.md](jsx-props-and-basics/05-fragment.md) ✅
- [How Jsx works?.md](jsx-props-and-basics/23-how-jsx-works.md) ✅
- [How the children-as-props pattern avoids re-renders without React.memo.md](jsx-props-and-basics/30-how-the-children-as-props-pattern-avoids-re-renders.md) ✅
- [How would you profile and eliminate unnecessary renders in a large React appl...](jsx-props-and-basics/14-how-would-you-profile-and-eliminate-unnecessary-renders.md) ✅
- [Jsx Rules.md](jsx-props-and-basics/20-jsx-rules.md) ✅
- [Jsx__dup1.md](jsx-props-and-basics/24-jsx-react-with-jsx-an-explanation.md) ✅
- [React JSX.md](jsx-props-and-basics/13-react-jsx.md) ✅
- [React.Fragment.md](jsx-props-and-basics/16-react-fragment.md) ✅
- [Valid JSX Expressions.md](jsx-props-and-basics/12-valid-jsx-expressions.md) ✅
- [VirtualDomTreeJsx.md](jsx-props-and-basics/22-virtualdomtreejsx.md) ✅
- [What are stateless components.md](jsx-props-and-basics/03-what-are-stateless-components.md) ✅
- [What is JSX in React?.md](jsx-props-and-basics/04-what-is-jsx-in-react.md) ✅
- [What is JSX? How does it work?.md](jsx-props-and-basics/02-what-is-jsx-how-does-it-work.md) ✅
- [What is mean by rendering in react.md](jsx-props-and-basics/01-what-is-mean-by-rendering-in-react.md) ✅
- [Why do we need to create a copy of the state when updating it in React.md](jsx-props-and-basics/29-why-do-we-need-to-create-a-copy-of-the-state-when.md) ✅
- [Why does your component re-render even when state value is the same?.md](jsx-props-and-basics/10-why-does-your-component-re-render-even-when-state-value.md) ✅
- [Why should we wrap our JSX code in a div in React component.md](jsx-props-and-basics/11-why-should-we-wrap-our-jsx-code-in-a-div-in-react.md) ✅
- [class in react.md](jsx-props-and-basics/25-class-in-react.md) ✅
- [difference between shallow mutation of nested object properties vs. direct re...](jsx-props-and-basics/08-difference-between-shallow-mutation-of-nested-object.md) ✅
- [element vs Component.md](jsx-props-and-basics/07-element-vs-component.md) ✅
- [hydrateRoot.md](jsx-props-and-basics/15-hydrateroot.md) ✅
- [import export.md](jsx-props-and-basics/09-import-export.md) ✅
- [jsx.md](jsx-props-and-basics/17-jsx.md) ✅
- [passing props.md](jsx-props-and-basics/06-passing-props.md) ✅
- [props vs state.md](jsx-props-and-basics/18-props-vs-state.md) ✅
- [stateless and stateful components.md](jsx-props-and-basics/19-stateless-and-stateful-components.md) ✅
- [tracer.md](jsx-props-and-basics/26-tracer.md) ✅
- [1. What is a React Component.md](lifecycle-and-strict-mode/04-what-is-a-react-component.md) ✅
- [What is React strict mode and what are its benefits?.md](lifecycle-and-strict-mode/02-what-is-react-strict-mode-and-what-are-its-benefits.md) ✅
- _...and 9 more — browse all in [Track INDEX.md](../INDEX.md)_

### Step 2: Deep Dive, Comparisons & Internals (77)

- [How does React reconciliation decide what to update?.md](React-Reconciliation/01-how-does-react-reconciliation-decide-what-to-update.md) ✅
- [React Synthetic Events Vs Browser HTML Events.md](events-and-syntheticevent/03-react-synthetic-events-vs-browser-html-events.md) ✅
- [React SyntheticEvent and event delegation 17-18 - React Fiber Execution.md](events-and-syntheticevent/05-react-syntheticevent-and-event-delegation-17-18-react.md) ✅
- [Actual DOM vs Virtual DOM vs Shadow DOM.md](fiber-and-reconciliation/19-actual-dom-vs-virtual-dom-vs-shadow-dom.md) ✅
- [Anatomy of React's Render Phase.md](fiber-and-reconciliation/12-anatomy-of-react-s-render-phase.md) ✅
- [Explain React Fiber architecture and how it enables concurrent rendering?.md](fiber-and-reconciliation/50-explain-react-fiber-architecture-and-how-it-enables.md) ✅
- [Explain React's O(n) heuristic diffing algorithm for keys and arrays in Fiber.md](fiber-and-reconciliation/28-explain-react-s-o-n-heuristic-diffing-algorithm-for-keys.md) ✅
- [Explain how React Fiber bailouts work with React.memo and bailoutOnAlreadyFin...](fiber-and-reconciliation/36-explain-how-react-fiber-bailouts-work-with-react-memo-and.md) ✅
- [Explain how React Fiber uses double-buffering (current vs workInProgress tree...](fiber-and-reconciliation/48-explain-how-react-fiber-uses-double-buffering-current-vs.md) ✅
- [Explain how React Fiber's Lane model prioritizes updates like user input over...](fiber-and-reconciliation/44-explain-how-react-fiber-s-lane-model-prioritizes-updates.md) ✅
- [Explain how React reconciliation decides whether to reuse or recreate compone...](fiber-and-reconciliation/23-explain-how-react-reconciliation-decides-whether-to-reuse.md) ✅
- [Explain how React uses Lanes and the Scheduler package to prioritize updates.md](fiber-and-reconciliation/16-explain-how-react-uses-lanes-and-the-scheduler-package-to.md) ✅
- [Explain how React uses Time Slicing, shouldYield, and the Scheduler package t...](fiber-and-reconciliation/11-explain-how-react-uses-time-slicing-shouldyield-and-the.md) ✅
- [Explain how React walks the Fiber tree using depth-first traversal, beginWork...](fiber-and-reconciliation/38-explain-how-react-walks-the-fiber-tree-using-depth-first.md) ✅
- [Explain how subtreeFlags work alongside flags in Fiber nodes to optimize comm...](fiber-and-reconciliation/37-explain-how-subtreeflags-work-alongside-flags-in-fiber.md) ✅
- [Explain the React Fiber Architecture, Fiber Node structure, and how the WorkL...](fiber-and-reconciliation/47-explain-the-react-fiber-architecture-fiber-node-structure.md) ✅
- [Explain the React reconciliation diffing algorithm and the heuristic assumpti...](fiber-and-reconciliation/07-explain-the-react-reconciliation-diffing-algorithm-and.md)
- [Explain the internal structure and key properties of a React Fiber node (tag,...](fiber-and-reconciliation/39-explain-the-internal-structure-and-key-properties-of-a.md) ✅
- [How React Actually Renders: From JSX to Pixels on the Screen.md](fiber-and-reconciliation/18-how-react-actually-renders-from-jsx-to-pixels-on-the.md) ✅
- [How React Context triggers updates down the Fiber tree.md](fiber-and-reconciliation/35-how-react-context-triggers-updates-down-the-fiber-tree.md) ✅
- [How React Fiber Works.md](fiber-and-reconciliation/26-how-react-fiber-works.md)
- [How React Reconciliation Works.md](fiber-and-reconciliation/14-how-react-reconciliation-works.md) ✅
- [How React Tracks Work: The flags Bitmask on Fiber Nodes.md](fiber-and-reconciliation/34-how-react-tracks-work-the-flags-bitmask-on-fiber-nodes.md) ✅
- [How React's Diffing Algorithm Works Internally.md](fiber-and-reconciliation/24-how-react-s-diffing-algorithm-works-internally.md)
- [How do 32-bit integer bitmasks in React Fiber Lanes represent priorities and ...](fiber-and-reconciliation/29-how-do-32-bit-integer-bitmasks-in-react-fiber-lanes.md) ✅
- [How does React Fiber maintain deterministic state when skipping low-priority ...](fiber-and-reconciliation/41-how-does-react-fiber-maintain-deterministic-state-when.md) ✅
- [How does React Fiber reconcile React Element trees and commit them to the rea...](fiber-and-reconciliation/42-how-does-react-fiber-reconcile-react-element-trees-and.md) ✅
- [How does the React Scheduler coordinate with Fiber Lanes and use MessageChann...](fiber-and-reconciliation/45-how-does-the-react-scheduler-coordinate-with-fiber-lanes.md) ✅
- [How reconciliation decides what to re-render.md](fiber-and-reconciliation/22-how-reconciliation-decides-what-to-re-render.md) ✅
- [React Fiber Architecture.md](fiber-and-reconciliation/43-react-fiber-architecture.md)
- [React Fiber Architecture: The Core Engine.md](fiber-and-reconciliation/27-react-fiber-architecture-the-core-engine.md) ✅
- [React Fiber Core Architecture: End-to-End Reference Manual.md](fiber-and-reconciliation/49-react-fiber-core-architecture-end-to-end-reference-manual.md) ✅
- [React Fiber Traversal: Depth-First Search & Fiber Architecture.md](fiber-and-reconciliation/30-react-fiber-traversal-depth-first-search-fiber.md) ✅
- [React Fiber Traversal: Depth-First Search & Reconciliation Rules.md](fiber-and-reconciliation/32-react-fiber-traversal-depth-first-search-reconciliation.md) ✅
- [React Fiber Work Tags Architecture.md](fiber-and-reconciliation/46-react-fiber-work-tags-architecture.md) ✅
- [React advantage and disadvatage.md](fiber-and-reconciliation/15-react-advantage-and-disadvatage.md)
- [Reconciliation.md](fiber-and-reconciliation/17-reconciliation.md) ✅
- [Time Slicing in React Fiber.md](fiber-and-reconciliation/31-time-slicing-in-react-fiber.md) ✅
- [Virtual DOM in React.md](fiber-and-reconciliation/13-virtual-dom-in-react.md) ✅
- [VirtualDom.md](fiber-and-reconciliation/21-virtualdom.md) ✅
- _...and 37 more — browse all in [Track INDEX.md](../INDEX.md)_

### Step 3: Code Examples & Practical Patterns (52)

- [Browser rendering from HTML → paint — where are bottlenecks?.md](06-browser-rendering-from-html-paint-where-are-bottlenecks.md) ✅
- [CSS Rendering & Compositing:.md](07-css-rendering-compositing.md) ✅
- [Explain CSS containment (contain: layout, size, paint, content) and how it op...](03-explain-css-containment-contain-layout-size-paint-content.md) ✅
- [What Happens When You Turn JavaScript Off.md](04-what-happens-when-you-turn-javascript-off.md) ✅
- [web page rendering.md](05-web-page-rendering.md) ✅
- [5 rendering patterns for websites How they work benefits and limitation.md](Rendering-Patterns/01-rendering-patterns-for-websites-how-they-work-benefits.md) ✅
- [React SyntheticEvent and event delegation 17-18 - 18.md](events-and-syntheticevent/02-react-syntheticevent-and-event-delegation-17-18-18.md) ✅
- [Synthetic events.md](events-and-syntheticevent/04-synthetic-events.md) ✅
- [synthetic events in React.md](events-and-syntheticevent/01-synthetic-events-in-react.md) ✅
- [50 components share one context. It updates. What re-renders and why?.md](re-rendering-and-batching/26-components-share-one-context-it-updates-what-re-renders.md) ✅
- [A parent component update and all child component re-render. How can you prev...](re-rendering-and-batching/36-a-parent-component-update-and-all-child-component-re.md) ✅
- [Concurrent Rendering in React.md](re-rendering-and-batching/44-concurrent-rendering-in-react.md) ✅
- [Explain React's render phase and commit phase in detail?.md](re-rendering-and-batching/37-explain-react-s-render-phase-and-commit-phase-in-detail.md) ✅
- [Explain how lifting content up via the children prop avoids unnecessary re-re...](re-rendering-and-batching/17-explain-how-lifting-content-up-via-the-children-prop.md) ✅
- [Explain the Commit Phase sub-phases in detail: Before Mutation, Mutation, Lay...](re-rendering-and-batching/31-explain-the-commit-phase-sub-phases-in-detail-before.md) ✅
- [Explain the HTML Speculation Rules API and how it enables instant prerenderin...](re-rendering-and-batching/13-explain-the-html-speculation-rules-api-and-how-it-enables.md) ✅
- [Explain what happen when the use state setter function is called in react.md](re-rendering-and-batching/21-explain-what-happen-when-the-use-state-setter-function-is.md) ✅
- [Explain what happens when setState is called in React?.md](re-rendering-and-batching/09-explain-what-happens-when-setstate-is-called-in-react.md) ✅
- [How React Actually Re-renders.md](re-rendering-and-batching/40-how-react-actually-re-renders.md) ✅
- [How do you split React Context to prevent unnecessary re-renders across the w...](re-rendering-and-batching/28-how-do-you-split-react-context-to-prevent-unnecessary-re.md) ✅
- [How do you use React Developer Tools Profiler and why-did-you-render to catch...](re-rendering-and-batching/23-how-do-you-use-react-developer-tools-profiler-and-why-did.md) ✅
- [How passing components as children prevents re-renders.md](re-rendering-and-batching/27-how-passing-components-as-children-prevents-re-renders.md) ✅
- [How to avoid re-rendering in react.md](re-rendering-and-batching/30-how-to-avoid-re-rendering-in-react.md) ✅
- [If a parent component is re-rendering unnecessarily.md](re-rendering-and-batching/16-if-a-parent-component-is-re-rendering-unnecessarily.md) ✅
- [React Rendering Pipeline.md](re-rendering-and-batching/34-react-rendering-pipeline.md) ✅
- [React Rendering.md](re-rendering-and-batching/14-react-rendering.md) ✅
- [React's Before Mutation Phase: Capturing Pre-Update DOM State.md](re-rendering-and-batching/29-react-s-before-mutation-phase-capturing-pre-update-dom.md) ✅
- [React's Commit Phase: From WorkInProgress to Real DOM.md](re-rendering-and-batching/32-react-s-commit-phase-from-workinprogress-to-real-dom.md) ✅
- [React.memo does NOT stop every re-render?.md](re-rendering-and-batching/42-react-memo-does-not-stop-every-re-render.md) ✅
- [Show code examples of JavaScript layout thrashing and how to fix them using r...](re-rendering-and-batching/46-show-code-examples-of-javascript-layout-thrashing-and-how/README.md) ✅
- [Show how to prevent unnecessary re-renders in React Context using the separat...](re-rendering-and-batching/47-show-how-to-prevent-unnecessary-re-renders-in-react.md) ✅
- [Show how to use the Chrome DevTools Speculative Loads panel to inspect and de...](re-rendering-and-batching/12-show-how-to-use-the-chrome-devtools-speculative-loads.md) ✅
- [The component is re-rendering every time state changes. How do you and define...](re-rendering-and-batching/19-the-component-is-re-rendering-every-time-state-changes.md) ✅
- [What are all the triggers and reasons that cause a React component to re-rend...](re-rendering-and-batching/03-what-are-all-the-triggers-and-reasons-that-cause-a-react.md) ✅
- [What are the best patterns to prevent unnecessary re-renders when using React...](re-rendering-and-batching/48-what-are-the-best-patterns-to-prevent-unnecessary-re.md) ✅
- [What are the best techniques to prevent unnecessary consumer re-renders insid...](re-rendering-and-batching/05-what-are-the-best-techniques-to-prevent-unnecessary.md) ✅
- [What does re-rendering mean in React?.md](re-rendering-and-batching/38-what-does-re-rendering-mean-in-react/README.md) ✅
- [What happens when you update state during render?.md](re-rendering-and-batching/07-what-happens-when-you-update-state-during-render.md) ✅
- [batching.md](re-rendering-and-batching/35-batching.md) ✅
- [callback function in setState.md](re-rendering-and-batching/45-callback-function-in-setstate/README.md) ✅
- _...and 12 more — browse all in [Track INDEX.md](../INDEX.md)_

### Step 4: Output Traps & Quizzes (32)

- [1.1. React re-render 1.md](Output-Based/31-react-re-render-1.md) ✅
- [1.md](Output-Based/02-code-snippet.md) ✅
- [10. useLayoutEffect().md](Output-Based/21-uselayouteffect.md) ✅
- [11. callback props.md](Output-Based/06-callback-props.md) ✅
- [12. useEffect.md](Output-Based/04-useeffect.md) ✅
- [13. useRef.md](Output-Based/05-useref.md) ✅
- [14. async event handler.md](Output-Based/19-async-event-handler.md) ✅
- [15. memo 2.md](Output-Based/17-memo-2.md) ✅
- [16. event callback.md](Output-Based/07-event-callback.md) ✅
- [17-react-context-output.md](Output-Based/32-react-context-output.md) ✅
- [17. flushSync().md](Output-Based/10-flushsync.md) ✅
- [19. lazy initial state.md](Output-Based/01-lazy-initial-state.md) ✅
- [2.md](Output-Based/22-2.md) ✅
- [20. Error Boundary.md](Output-Based/16-error-boundary.md) ✅
- [21. useEffect() II.md](Output-Based/15-useeffect-ii.md) ✅
- [22. useState().md](Output-Based/20-usestate.md) ✅
- [23. Suspense 3.md](Output-Based/27-suspense-3.md) ✅
- [24. useEffect() timing.md](Output-Based/18-useeffect-timing.md) ✅
- [25. all kinds of effects.md](Output-Based/24-all-kinds-of-effects.md) ✅
- [26. useEffect() III.md](Output-Based/12-useeffect-iii.md) ✅
- [27. useEffect() timing II.md](Output-Based/11-useeffect-timing-ii.md) ✅
- [28. useEffect() timing III.md](Output-Based/28-useeffect-timing-iii.md) ✅
- [29. useEffect() timing IV.md](Output-Based/30-useeffect-timing-iv.md) ✅
- [3. React re-render 3.md](Output-Based/29-react-re-render-3.md) ✅
- [30. Error Boundary Once More.md](Output-Based/26-error-boundary-once-more.md) ✅
- [31. useRef II.md](Output-Based/08-useref-ii.md) ✅
- [4. React re-render 4.md](Output-Based/13-react-re-render-4.md) ✅
- [5. Automatic batching 1.md](Output-Based/03-automatic-batching-1.md) ✅
- [6. React re-render 5 - context.md](Output-Based/09-react-re-render-5-context.md) ✅
- [7. Suspense 1.md](Output-Based/14-suspense-1.md) ✅
- [8. Suspense 2.md](Output-Based/23-suspense-2.md) ✅
- [9. React re-render 6 - Context.md](Output-Based/25-react-re-render-6-context.md) ✅

### Step 5: Practice, Problems & Challenges (2)

- [A slow React application is not necessarily a React rendering problem.md](re-rendering-and-batching/50-a-slow-react-application-is-not-necessarily-a-react.md) ✅
- [How do you implement the roving tabindex pattern for keyboard navigation in R...](re-rendering-and-batching/49-how-do-you-implement-the-roving-tabindex-pattern-for.md) ✅
