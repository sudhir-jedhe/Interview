# **14. Interview practice – Test your understanding**

**Senior React knowledge check**

10/10 answered

**1. A parent updates its counter. A normal child with no props renders again. Why?**

The DOM always updates completely

Parent rendering normally evaluates its child subtree

Fiber forces all components to render

useEffect causes it

**Correct answer: Parent rendering normally evaluates its child subtree**

Parent-driven rendering normally evaluates descendants unless React can bail out.

**2. A component renders, but its DOM output is unchanged. What is correct?**

React must recreate the DOM

The render was invalid

Reconciliation may find no host changes to commit

The component was not rendered

**Correct answer: Reconciliation may find no host changes to commit**

A component render does not necessarily result in a DOM mutation.

**3. Which Fiber phase can React pause or restart in concurrent rendering?**

Commit phase

Render phase

DOM mutation phase

Browser paint phase

**Correct answer: Render phase**

React can yield, restart, or abandon render work. Commit is synchronous.

**4. A list is reordered and its items have local input state. What should be used as keys?**

Array indexes

Random values generated during rendering

Stable unique item IDs

The item names only, even if duplicated

**Correct**

Stable keys preserve logical item identity across insertions, deletions, and reordering.

**5. A React.memo component consumes a context whose value changes. What happens?**

It cannot render

It can render because its context dependency changed

React.memo removes the context dependency

It only renders after a parent update

**Correct answer: It can render because its context dependency changed**

React.memo does not prevent updates caused by consumed context.

**6. A parent creates a new object prop on every render. What happens to a memoized child?**

It always skips rendering

It may render because the object reference changed

It ignores all object props

It automatically deep-compares the object

**Correct**

Default React.memo uses shallow prop comparison with Object.is.

**7. What is the purpose of Fiber's alternate reference?**

To store browser DOM events

To connect corresponding Fibers in current and work-in-progress trees

To replace React keys

To memoize all functions

**Correct answer: To connect corresponding Fibers in current and work-in-progress trees**

The alternate links the corresponding Fiber in the other tree.

**8. What is the best way to avoid a visible tooltip position jump after measuring its dimensions?**

useEffect in every case

useLayoutEffect when synchronous pre-paint measurement is required

React.memo

useCallback

**Correct**

useLayoutEffect runs after DOM mutations but before paint.

**9. Which technique is most appropriate when a search input must stay responsive while rendering expensive filtered results?**

Only React.memo

useTransition or useDeferredValue, with computation optimization as needed

Only useCallback

Force synchronous rendering

**Correct**

Transitions and deferred values help prioritize urgent input updates over less urgent UI work.

**10. Does useMemo guarantee a value is stored permanently?**

Yes, until the browser closes

Yes, for the entire component lifetime without exception

No, it is a performance optimization and React may discard the cache

Only if the dependency array is empty

**Correct**

Memoization is not a correctness or permanent-storage guarantee.

