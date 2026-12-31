# Study Guide: 02-Hooks

> **Track:** [05-React-Deep-Dive](../README.md) · **Full Track Index:** [INDEX.md](../INDEX.md) · **Interview Hub:** [00-INTERVIEW-HUB.md](../../14-Interview-Preparation-and-Mastery/00-INTERVIEW-HUB.md)  
> **Notes:** `261` · **With code examples:** `252` (97%)

## Sub-Modules

- [Custom-Hooks](Custom-Hooks/) (`141` notes)
- [useContext](useContext/) (`1` notes)
- [useEffect-and-LayoutEffect](useEffect-and-LayoutEffect/README.md) (`39` notes)
- [useId](useId/) (`2` notes)
- [useMemo-and-useCallback](useMemo-and-useCallback/README.md) (`11` notes)
- [useReducer](useReducer/) (`3` notes)
- [useRef-and-ImperativeHandle](useRef-and-ImperativeHandle/README.md) (`5` notes)
- [useState](useState/README.md) (`8` notes)
- [useSyncExternalStore](useSyncExternalStore/README.md) (`6` notes)
- [useTransition-and-useDeferredValue](useTransition-and-useDeferredValue/README.md) (`9` notes)

## Recommended Sequential Study Order

Follow steps **1 → 5** so theory builds naturally into code, quizzes, and hands-on practice.

### Step 1: Fundamentals & Core Concepts (16)

- [ProgressBar.md](14-progressbar.md)
- [Rules of React.md](06-rules-of-react.md)
- [what is react hooks.md](01-what-is-react-hooks.md) ✅
- [when to use hooks.md](12-when-to-use-hooks.md)
- [how to create and use custom hooks in React?.md](Custom-Hooks/dom-and-browser/40-how-to-create-and-use-custom-hooks-in-react.md)
- [useLockedBody.md](Custom-Hooks/dom-and-browser/12-uselockedbody.md)
- [basic Hooks.md](Custom-Hooks/state-and-storage/01-basic-hooks.md) ✅
- [What is the difference between useEffect and useLayoutEffect in React?.md](useEffect-and-LayoutEffect/05-what-is-the-difference-between-useeffect-and.md) ✅
- [What is the difference between useLayoutEffect and useEffect in React regardi...](useEffect-and-LayoutEffect/04-what-is-the-difference-between-uselayouteffect-and.md) ✅
- [What is the purpose of React 18's useInsertionEffect and how does it differ f...](useEffect-and-LayoutEffect/03-what-is-the-purpose-of-react-18-s-useinsertioneffect-and.md) ✅
- [useEffectOnlyOnce.md](useEffect-and-LayoutEffect/06-useeffectonlyonce.md)
- [What is the useId hook in React and when should it be used?.md](useId/01-what-is-the-useid-hook-in-react-and-when-should-it-be-used.md) ✅
- [What is the useReducer hook in React and when should it be used?.md](useReducer/01-what-is-the-usereducer-hook-in-react-and-when-should-it.md) ✅
- [useReducer.md](useReducer/02-usereducer.md)
- [What is the useRef hook in React and when should it be used?.md](useRef-and-ImperativeHandle/01-what-is-the-useref-hook-in-react-and-when-should-it-be.md) ✅
- [ref.current.md](useRef-and-ImperativeHandle/02-ref-current.md)

### Step 2: Deep Dive, Comparisons & Internals (31)

- [Explain how Hooks are stored and traversed internally inside a Fiber node's m...](34-explain-how-hooks-are-stored-and-traversed-internally.md) ✅
- [Explain how React processes update queues and batches state updates internall...](33-explain-how-react-processes-update-queues-and-batches.md) ✅
- [How does React Fiber store and traverse hook state in its memoizedState linke...](32-how-does-react-fiber-store-and-traverse-hook-state-in-its.md) ✅
- [Why does React recommend against mutating state?.md](21-why-does-react-recommend-against-mutating-state.md) ✅
- [HOC vs Hooks vs Custom Hooks in React.md](Custom-Hooks/async-and-data/23-hoc-vs-hooks-vs-custom-hooks-in-react.md) ✅
- [How do I create a custom hook in React to encapsulate lifecycle behavior?.md](Custom-Hooks/async-and-data/20-how-do-i-create-a-custom-hook-in-react-to-encapsulate.md) ✅
- [Higher-Order Components (HOC) vs Custom Hooks.md](Custom-Hooks/state-and-storage/53-higher-order-components-hoc-vs-custom-hooks.md) ✅
- [Why React Hooks.md](Custom-Hooks/state-and-storage/38-why-react-hooks.md) ✅
- [useReducer vs useState.md](Custom-Hooks/useReducer/01-usereducer-vs-usestate.md) ✅
- [Compare key resetting vs useLayoutEffect for zero-flicker state sync Explain ...](useEffect-and-LayoutEffect/33-compare-key-resetting-vs-uselayouteffect-for-zero-flicker.md) ✅
- [Compare useEffect and useLayoutEffect execution timing and queues inside Fibe...](useEffect-and-LayoutEffect/39-compare-useeffect-and-uselayouteffect-execution-timing.md) ✅
- [How does useEffect work, and what common mistakes do developers make with it?.md](useEffect-and-LayoutEffect/24-how-does-useeffect-work-and-what-common-mistakes-do.md) ✅
- [Show a practical code example comparing useEffect vs useLayoutEffect to preve...](useEffect-and-LayoutEffect/35-show-a-practical-code-example-comparing-useeffect-vs.md) ✅
- [When is useLayoutEffect strictly required in React versus useEffect, and what...](useEffect-and-LayoutEffect/38-when-is-uselayouteffect-strictly-required-in-react-versus.md) ✅
- [Why Can't We Pass an Async Function Directly to useEffect.md](useEffect-and-LayoutEffect/12-why-can-t-we-pass-an-async-function-directly-to-useeffect.md) ✅
- [Why is useEffect(async () => {}, \[\]) not recommended?.md](<useEffect-and-LayoutEffect/Why is useEffect(async () => {}, []) not recommended?.md>)
- [Why ref.current is null During Render vs. Populated in useLayoutEffect.md](useEffect-and-LayoutEffect/13-why-ref-current-is-null-during-render-vs-populated-in.md) ✅
- [useEffect vs useLayoutEffect in React.md](useEffect-and-LayoutEffect/31-useeffect-vs-uselayouteffect-in-react.md) ✅
- [useState vs useEffect.md](useEffect-and-LayoutEffect/32-usestate-vs-useeffect.md) ✅
- [Can we use useCallback for Every memoize function why or why not?.md](useMemo-and-useCallback/07-can-we-use-usecallback-for-every-memoize-function-why-or.md) ✅
- [Show code examples of when useCallback actually prevents re-renders vs when i...](useMemo-and-useCallback/10-show-code-examples-of-when-usecallback-actually-prevents.md) ✅
- [When should you use useCallback vs useMemo?.md](useMemo-and-useCallback/01-when-should-you-use-usecallback-vs-usememo.md) ✅
- [useMemo vs useCallback in React.md](useMemo-and-useCallback/05-usememo-vs-usecallback-in-react.md) ✅
- [How does startTransition integrate with React 18 automatic batching? Compare ...](useReducer/03-how-does-starttransition-integrate-with-react-18.md) ✅
- [How does automatic batching work in React 18+? Compare useState functional up...](useState/03-how-does-automatic-batching-work-in-react-18+-compare.md) ✅
- [How does the circular update queue work in useState and useReducer during Fib...](useState/08-how-does-the-circular-update-queue-work-in-usestate-and.md) ✅
- [Single state object vs individual useState calls, what breaks in each?.md](useState/04-single-state-object-vs-individual-usestate-calls-what.md) ✅
- [useState vs useReducer.md](useState/06-usestate-vs-usereducer.md) ✅
- [why useState hook returns an array instead of object?.md](useState/02-why-usestate-hook-returns-an-array-instead-of-object.md) ✅
- [How does useSyncExternalStore prevent tearing in React 18?.md](useSyncExternalStore/01-how-does-usesyncexternalstore-prevent-tearing-in-react-18.md) ✅
- [How does scheduler.postTask compare to React 18's useTransition and startTran...](useTransition-and-useDeferredValue/03-how-does-scheduler-posttask-compare-to-react-18-s.md) ✅

### Step 3: Code Examples & Practical Patterns (207)

- [A button click should be increased count by one, but the count increases mult...](23-a-button-click-should-be-increased-count-by-one-but-the.md) ✅
- [Can we return setData inside a component?.md](03-can-we-return-setdata-inside-a-component.md) ✅
- [Functional Components with Hooks vs. Class Components.md](24-functional-components-with-hooks-vs-class-components.md) ✅
- [How can requestAnimationFrame be integrated into ResizeObserver hooks to prev...](08-how-can-requestanimationframe-be-integrated-into.md) ✅
- [How do you handle online or offline working of your app?.md](18-how-do-you-handle-online-or-offline-working-of-your-app.md) ✅
- [How do you handle scroll position correction when items above the current vie...](16-how-do-you-handle-scroll-position-correction-when-items.md) ✅
- [How would you handle long-running tasks or expensive computations in React ap...](10-how-would-you-handle-long-running-tasks-or-expensive.md) ✅
- [How would you reset a component state in React?.md](09-how-would-you-reset-a-component-state-in-react.md) ✅
- [Patient Records.md](19-patient-records.md) ✅
- [React Hook Form.md](26-react-hook-form.md) ✅
- [React Hooks.md](29-react-hooks.md) ✅
- [React hook form tutorial (with zod).md](20-react-hook-form-tutorial-with-zod.md) ✅
- [Referential Equality.md](17-referential-equality/README.md) ✅
- [Rules of Hooks.md](07-rules-of-hooks.md) ✅
- [Send Data from Child to Parent.md](11-send-data-from-child-to-parent.md) ✅
- [Stack and Queue UI implementation \| React Js.md](30-stack-and-queue-ui-implementation-react-js.md) ✅
- [State Decision.md](22-state-decision.md) ✅
- [TypingSpeed.md](13-typingspeed.md) ✅
- [What Are React Hooks.md](02-what-are-react-hooks.md) ✅
- [What changed in React 18 and 19.md](27-what-changed-in-react-18-and-19.md) ✅
- [cleanCode.md](28-cleancode/README.md) ✅
- [componentDidCatchInHooks.md](25-componentdidcatchinhooks/README.md) ✅
- [eslint-plugin-react-hooks.md](05-eslint-plugin-react-hooks.md) ✅
- [forceUpdateInHooks.md](04-forceupdateinhooks/README.md) ✅
- [memmoryLik.md](35-memorylik.md) ✅
- [storeValue.md](15-storevalue.md) ✅
- [Custom Hooks in React.md](Custom-Hooks/async-and-data/25-custom-hooks-in-react/README.md) ✅
- [Custom Hooks in React__dup1.md](Custom-Hooks/async-and-data/26-custom-hooks-in-react-alt1/README.md) ✅
- [What are custom hooks, and how would you design one for reusable logic?.md](Custom-Hooks/async-and-data/21-what-are-custom-hooks-and-how-would-you-design-one-for.md) ✅
- [custom hook for Context.md](Custom-Hooks/async-and-data/24-custom-hook-for-context.md) ✅
- [useActionState.md](Custom-Hooks/async-and-data/07-useactionstate.md) ✅
- [useAsync.md](Custom-Hooks/async-and-data/14-useasync.md) ✅
- [useAsyncAction.MD](Custom-Hooks/async-and-data/19-useasyncaction.md) ✅
- [useAsyncFn.md](Custom-Hooks/async-and-data/13-useasyncfn.md) ✅
- [useAsyncSelect.MD](Custom-Hooks/async-and-data/17-useasyncselect.md) ✅
- [useContinuousRetry.md](Custom-Hooks/async-and-data/08-usecontinuousretry.md) ✅
- [useDebaunceFetch.md](Custom-Hooks/async-and-data/18-usedebauncefetch.md) ✅
- [useDidUpdate.md](Custom-Hooks/async-and-data/05-usedidupdate.md) ✅
- [useEffecrOnce.md](Custom-Hooks/async-and-data/04-useeffecronce.md) ✅
- [useFetch.md](Custom-Hooks/async-and-data/15-usefetch.md) ✅
- _...and 167 more — browse all in [Track INDEX.md](../INDEX.md)_

### Step 4: Output Traps & Quizzes (1)

- [How do I build an accessible keyboard focus trap hook for React modals withou...](36-how-do-i-build-an-accessible-keyboard-focus-trap-hook-for.md) ✅

### Step 5: Practice, Problems & Challenges (6)

- [Show how to build a custom React hook for API caching and request deduplicati...](31-show-how-to-build-a-custom-react-hook-for-api-caching-and.md) ✅
- [How do you implement an infinite scroll and paginated data loader hook like u...](Custom-Hooks/async-and-data/22-how-do-you-implement-an-infinite-scroll-and-paginated.md) ✅
- [What is a custom hook and what problem does it solve?.md](Custom-Hooks/dom-and-browser/39-what-is-a-custom-hook-and-what-problem-does-it-solve.md) ✅
- [Implement a custom hook in React that debounces input value.md](Custom-Hooks/timing-and-performance/06-implement-a-custom-hook-in-react-that-debounces-input.md) ✅
- [How do you build a custom useSWR hook in React using useSyncExternalStore?.md](useSyncExternalStore/06-how-do-you-build-a-custom-useswr-hook-in-react-using.md) ✅
- [Show how to implement a selector-based React Context using useSyncExternalSto...](useSyncExternalStore/05-show-how-to-implement-a-selector-based-react-context.md) ✅
