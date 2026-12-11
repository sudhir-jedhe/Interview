# Track 06: State Management & Data Flow Architecture

Welcome to **Track 06** of the Fullstack & Frontend Engineering Curriculum. This track delves into the philosophy and patterns of application state management: local state, lifted state, context, global client stores (Redux Toolkit, Zustand), and server state.

---

## 🎯 Learning Objectives

By completing this track, you will master:

1. **State Categorization**: Local UI state, Shared client state, Server cache state, and URL/router state.
2. **Redux Architecture**: Store, actions, reducers, pure state transitions, middleware, Redux Toolkit (RTK), and RTK Query.
3. **Lightweight State Stores (Zustand)**: Selector-based subscriptions, store slices, middleware, and avoiding unnecessary component re-renders.
4. **React Context & Performance Pitfalls**: Avoiding Context hell, splitting contexts, memoizing provider values, and external store sync.
5. **State Normalization**: Normalizing relational entities (`normalizr`), optimistic UI updates, and cache invalidation strategies.

---

## 📚 Curriculum & Modules

### Module 1: State Architectures & Trade-offs

- Categorizing application state: UI state vs. Server state vs. Global state
- When to use Context vs. Third-party stores vs. URL state
- Unidirectional data flow and immutable update patterns

### Module 2: Redux & Redux Toolkit (RTK)

- [Redux Core & Principles](Redux/) — Action creators, pure reducers, root state design, and immutability.
- [Redux Interview Mastery](Redux/redux-interview-mastery%202/) — Comprehensive senior interview questions, patterns, and scenarios on Redux.
- Middleware architecture: `redux-thunk`, custom middleware, and logging.

### Module 3: Modern Lightweight State with Zustand

- [Zustand Store Architecture](Zusland/) — Creating hook-based stores without provider wrappers.
- Fine-grained reactivity using state selectors.
- Persisting state and async actions in Zustand.

---

[← Return to Master Course Syllabus](../README.md)
