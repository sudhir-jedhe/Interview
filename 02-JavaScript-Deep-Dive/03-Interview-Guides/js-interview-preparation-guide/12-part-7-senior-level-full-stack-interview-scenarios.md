# **Part 7 — Senior-level full-stack interview scenarios**

These questions connect JavaScript, React, HTML, and CSS in real applications.

## **1. React page becomes slow after loading 50,000 transactions. How do you investigate?**

<details><summary>Show Answer</summary>


1. Use React Profiler to identify unnecessary renders.
2. Use Chrome Performance to identify long tasks.
3. Avoid rendering all 50,000 rows.
4. Implement virtualization.
5. Move expensive filtering to a Worker or server.
6. Normalize data by ID.
7. Batch real-time updates.
8. Measure again.


</details>

## **2. API search results appear in the wrong order. What is the issue?**

This is a race condition.

```plaintext
Request A: "react"
Request B: "redux"

B completes first.
A completes later.

Old results overwrite new results.
```

Use `AbortController` or request identifiers to prevent stale responses from updating the UI.

## **3. A React component renders repeatedly. How do you debug it?**

- Check parent rendering.
- Check state updates.
- Check Context updates.
- Check unstable object and function props.
- Use React DevTools Profiler.
- Move state closer to its consumer.
- Apply memoization only when useful.

## **4. A user submits a payment twice. How do you prevent it?**

Frontend:

- Disable the submit button while the request is pending.
- Prevent repeated submissions in the same UI flow.
- Show clear transaction status.

Backend:

- Require an idempotency key.
- Enforce uniqueness or transaction constraints.
- Handle retries safely.
- Maintain audit records.

A disabled button alone is not sufficient protection.

## **5. A dashboard has many independent widgets. How do you architect it?**

- Feature-based folder structure.
- Independent widget components.
- Lazy loading.
- Suspense boundaries.
- Error Boundaries.
- Separate server state and client state.
- API caching.
- Shared design system.
- Monitoring and feature flags.

## **Complete guide checklist**

**Study progress**

7/7 sections covered

JavaScript coding problems

JavaScript fundamentals

Advanced JavaScript

React fundamentals and Hooks

HTML interview questions

CSS interview questions

Senior-level scenarios

**Important:** This is a recreated, consolidated study guide, not a verbatim reproduction of every line in the uploaded notes. The React, HTML, and CSS questions above are a structured interview set; additional source-specific questions and coding exercises can be expanded individually.

Q1. Is setTimeout() synchronous or asynchronous?

Answer:
setTimeout() itself executes synchronously because it registers the timer immediately, but the callback execution is asynchronous.

━━━━━━━━━━━━━━

Q2. Why does setTimeout(0) not execute immediately?

Answer:
Because zero means minimum delay, not instant execution. The callback waits until the Call Stack becomes empty.

━━━━━━━━━━━━━━

Q3. What actually manages setTimeout() execution?

Answer:
The browser (or runtime environment) manages timers, not the JavaScript engine.

━━━━━━━━━━━━━━

Q4. Does setTimeout() go directly into the Call Stack after delay completion?

Answer:
No. It first moves into the Task Queue and then waits for Event Loop approval.

━━━━━━━━━━━━━━

Q5. Why does UI freeze affect setTimeout() timing?

Answer:
Because JavaScript runs on a single thread. Long-running tasks block timer execution.

━━━━━━━━━━━━━━

Q6. Why can two timers with the same delay execute at different times?

Answer:
Execution depends on queue state, stack availability, rendering work, and blocking operations.

━━━━━━━━━━━━━━

Q7. What happens if setInterval() callback takes longer than its interval?

Answer:
New executions continue getting scheduled which may create overlapping behavior.

━━━━━━━━━━━━━━

Q8. Why is recursive setTimeout() often preferred over setInterval()?

Answer:
It guarantees the next execution starts only after the current one finishes.

━━━━━━━━━━━━━━

Q9. Does JavaScript execute timers during rendering?

Answer:
No. Rendering and JavaScript execution compete for the main thread.

━━━━━━━━━━━━━━

Q10. Why do inactive browser tabs slow timers?

Answer:
Browsers throttle background tasks to reduce CPU and battery usage.

━━━━━━━━━━━━━━

Q11. What is timer drift?

Answer:
Timer drift happens when actual execution gradually moves away from intended timing.

━━━━━━━━━━━━━━

Q12. Can setTimeout() create memory leaks?

Answer:
Yes. Closures inside timer callbacks may keep unnecessary objects alive.

━━━━━━━━━━━━━━

Q13. Why should timers be cleaned in React?

Answer:
To avoid updating unmounted components and leaking memory.

━━━━━━━━━━━━━━

Q14. Does Promise execute before setTimeout()?

Answer:
Usually yes. Microtasks execute before macrotasks.

━━━━━━━━━━━━━━

Q15. Why can nested setTimeout() become slower?

Answer:
Browsers apply minimum delay rules for deeply nested timers.

━━━━━━━━━━━━━━

Q16. Why is requestAnimationFrame() preferred for animations?

Answer:
Because it aligns execution with browser rendering cycles.
Q1. What is a Closure in JavaScript?
Answer:
A closure is created when a function remembers variables from its outer scope even after the outer function has finished execution.

━━━━━━━━━━━━━━

Q2. If the outer function is already executed, how does the inner function still access variables?
Answer:
JavaScript keeps those variables in memory as long as another function still references them.

━━━━━━━━━━━━━━

Q3. Do Closures store values or references?
Answer:
Closures generally keep references to variables, which means updated values can still be accessed.

━━━━━━━━━━━━━━

Q4. Are Closures created only when returning a function?
Answer:
No. Closures occur whenever a function accesses variables from an outer scope.

━━━━━━━━━━━━━━

Q5. Why are Closures used in real applications?
Answer:
They help in data hiding, maintaining state, event handling, caching, and reusable logic.

━━━━━━━━━━━━━━

Q6. Can Closures create memory leaks?
Answer:
Yes. Unnecessary references may prevent memory cleanup.

━━━━━━━━━━━━━━

Q7. Does every nested function automatically become a Closure?
Answer:
No. The inner function must access variables from the outer scope.

━━━━━━━━━━━━━━

Q8. What is the difference between Scope and Closure?
Answer:
Scope defines where variables are accessible. Closure defines what variables a function remembers.

━━━━━━━━━━━━━━

Q9. What is a stale Closure?
Answer:
A stale closure happens when a function uses old values instead of updated values.

━━━━━━━━━━━━━━

Q10. Why are Closures important in React?
Answer:
React relies heavily on closures to preserve values across renders.

━━━━━━━━━━━━━━

Q11. Can a Closure access variables from multiple outer scopes?
Answer:
Yes. It can access variables through the scope chain.

━━━━━━━━━━━━━━

Q12. Are Closures created during function creation or execution?
Answer:
Closures are created during function creation.

━━━━━━━━━━━━━━

Q13. Can Closures access variables declared later?
Answer:
Yes, if they exist in the accessible scope when execution happens.

━━━━━━━━━━━━━━

Q14. Why are Closures useful for encapsulation?
Answer:
They allow private data while exposing controlled access.

━━━━━━━━━━━━━━

Q15. Can Closures improve performance?
Answer:
Yes. They help with caching and reducing repeated calculations.

━━━━━━━━━━━━━━

Q16. Can Closures negatively impact performance?
Answer:
Yes. Holding unnecessary memory can increase resource usage.

━━━━━━━━━━━━━━

Q17. How do Closures work with asynchronous operations?
Answer:
Closures allow callbacks to remember surrounding data.

━━━━━━━━━━━━━━

Q18. Why are Closures used in debouncing and throttling?
Answer:
They preserve values across multiple executions.

━━━━━━━━━━━━━━

Q19. Can Closures modify outer variables?
Answer:
Yes. Closures can both read and update outer variables.
