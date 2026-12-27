# Track 05: Modern React Deep Dive & Architecture

Welcome to **Track 05** of the Fullstack & Frontend Engineering Curriculum. This track is a comprehensive journey through React's internal architecture, rendering lifecycle, modern Hooks ecosystem, component design patterns, and performance optimization techniques.

---

## 🎯 Learning Objectives

By completing this track, you will master:

1. **React Mental Model & Fiber Internals**: Reconciliation, Virtual DOM vs. Real DOM, Fiber node architecture, work loops, and concurrent rendering.
2. **Modern Hooks Ecosystem**: Built-in hooks (`useState`, `useEffect`, `useLayoutEffect`, `useRef`, `useCallback`, `useMemo`, `useTransition`, `useDeferredValue`, `useId`, `useSyncExternalStore`) and custom hook engineering.
3. **Component Design Patterns**: Compound components, render props, controlled vs. uncontrolled components, HOCs, and the Slot pattern with Radix UI.
4. **Performance Optimization**: Re-render diagnosis, memoization traps, React Compiler mechanics, virtualization, and code-splitting.
5. **Production Application Architecture**: End-to-end admin dashboards (`spiro-admin`), form handling, optimistic updates, and error boundaries.

---

## 📚 Curriculum & Modules

### Module 1: Core React Mental Model & Reconciliation

- [How Reconciliation Decides What to Re-render](<How reconciliation decides what to re-render.md>) — Deep dive into the diffing algorithm.
- [What Does Re-rendering Mean in React?](<What does re-rendering mean in React?.md>) — Symptoms vs. triggers of renders.
- [Passing Components as Children Prevents Re-renders](<How passing components as children prevents re-renders.md>) — Compositional optimization.
- [Key Prop Mechanics & Purposeful State Resetting](<How does key work when resetting component state on purpose?.md>) — Element keys and identity.
- [Pure Components & Render Lifecycle Rules](<Pure components and render lifecycle rules.md>) — Purity constraints and side-effect hygiene.

### Module 2: Hooks Deep Dive & Custom Hook Engineering

- [Custom Hooks Hub](Hooks/) — Production-ready custom hook implementations (`useCounter`, `useLocalStorage`, `useDebounce`, etc.).
- [useRef vs. Callback Refs](<Explain Callback Refs vs useRef, how Callback Refs trigger on mount/>) — DOM access vs. mutable instance variables.
- [useEffect vs. useLayoutEffect](<. What is the difference between useEffect and useLayoutEffect in React?.md>) — Timing, paint blocking, and layout measurement.
- [useEffectEvent Pattern](<How useEffectEvent separates non-reactive logic from effects.md>) — Separating reactive values from effect callbacks.
- [Dependency Array Mechanics](<What does the dependency array of useEffect affect?.md>) — Closures, stale state, and dependency pitfalls.

### Module 3: Advanced Component Patterns & UI Challenges

- [Interactive UI Challenges](challenges/) — Coding practical UI widgets and interview problems.
- [Radix UI Slot Pattern](<How do I implement the Slot pattern in React using Radix UI Slot (@radix-ui/>) — Polymorphic component design.
- [Multi-Step Wizards & Forms](<Handling multi-step wizards with React 19 form actions.md>) — Multi-step validation, branch steps, and React 19 actions.
- [Presentational vs. Container Pattern](<presentational vs container component pattern in React.md>) — Clean component separation.
- [Error Boundaries](<What’s your approach to error boundaries and handling unexpected errors in React?.md>) — Catching rendering errors and resilient fallbacks.

### Module 4: Performance Profiling & Optimization

- [Measuring & Identifying Performance Bottlenecks](<1. How do you measure and identify performance bottlenecks?.md>) — Profiler API, DevTools flamegraphs, and render counts.
- [5 React Mistakes I Still See in Production Code](<5 React Mistakes I Still See in Production Code.md>) — Critical antipatterns to avoid in production.
- [Loading States Are Product Communication](<Loading States Are Product Communication.md>) — UX-first design of skeletons, spinners, and optimistic UI.
- [Image Optimization & Lazy Loading](<1.Image Optimisation Matters.md>) — Responsive images, lazy loading, and Core Web Vitals.

### Module 5: Interview Programs & Books

- [React Interview Mastery Program](<react-interview-mastery 3/>) — Structured senior engineer interview curriculum.
- [The ReactJS Masterbook](<The ReactJS Masterbook (1).pdf>) — Comprehensive guide covering concepts and interview scenarios.
- [Complete React Internal Guide](<complete-react-internal-guide (1).pdf>) — Deep dive into React's inner source code and Fiber architecture.
- [ReactJS Interview Blueprint](<ReactJS Interview Blueprint-Edition 1.1 (1).pdf>) — Fast-track interview revision blueprint.

### Module 6: Production Application

- [Spiro Admin Dashboard](spiro-admin/) — Full-featured, production-grade admin dashboard codebase.

---

[← Return to Master Course Syllabus](../README.md)
