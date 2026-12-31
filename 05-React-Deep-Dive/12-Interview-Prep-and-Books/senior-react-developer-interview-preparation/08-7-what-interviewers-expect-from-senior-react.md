# **7. What Interviewers Expect from Senior React Developers**

| Competency         | What demonstrates senior-level ability                |
| ------------------ | ----------------------------------------------------- |
| React fundamentals | Understand rendering, reconciliation, hooks and state |
| Architecture       | Organize features and reusable components             |
| Performance        | Profile before optimizing                             |
| API integration    | Handle errors, cancellation and stale responses       |
| Testing            | Unit, integration and end-to-end testing              |
| Accessibility      | Keyboard and screen-reader support                    |
| Collaboration      | Work effectively across frontend/backend/QA           |
| Ownership          | Deliver and support features in production            |
| Decision-making    | Explain trade-offs and alternatives                   |

## **8. Senior React Interview: Quick Revision Questions**

Try these additional questions to test whether you can apply the concepts in real projects.

**Practice questions**

8/8 revealed

**1. A component renders 20 times when a user types in a search box. How do you investigate?**

Use React Profiler to identify the rendering path, inspect state ownership and prop changes, check context subscriptions, and determine whether the renders are actually expensive.

Hide answer

**2. React.memo is applied, but the child still re-renders. Why?**

A prop may have a new object, array or function reference; another prop may have changed; or the child may have its own state or context update.

Hide answer

**3. A page has a 2 MB initial JavaScript bundle. What do you do?**

Analyze the production bundle, identify large dependencies, introduce route-level splitting, lazy-load expensive features, remove duplicate dependencies and measure compressed transfer size.

Hide answer

**4. A user changes routes while an API request is running. How do you avoid stale UI updates?**

Cancel requests with AbortController or use a query library that manages cancellation and query identity. Ensure old responses cannot overwrite newer state.

Hide answer

**5. A reusable component has 35 props. What does this indicate?**

It may have too many responsibilities. Split it into smaller components, use composition and slots, and keep domain-specific behavior in feature components.

Hide answer

**6. Backend APIs are delayed, but frontend delivery must continue. What do you do?**

Agree on a contract, create realistic mocks, implement against that contract and validate against the actual backend when available.

Hide answer

**7. A dashboard looks correct on desktop but breaks on mobile. How do you debug it?**

Inspect overflowing elements, fixed widths, grid constraints, breakpoints, image sizing and text wrapping. Test at the width where the layout first fails.

Hide answer

**8. A code review blocks a release because of disagreement. What do you do?**

Clarify the risk, compare solutions against requirements, gather evidence, involve the appropriate technical owner and document the decision.

Hide answer

## **9. A strong answer structure for senior interviews**

For most scenario-based questions, follow this five-step structure:

1. **Understand:** Clarify the business requirement and constraints.
2. **Investigate:** Identify the root cause using evidence.
3. **Design:** Explain the solution and alternatives.
4. **Implement:** Describe the technical approach and edge cases.
5. **Measure:** Explain how you validate the result.

For example, when asked how you optimize a slow React dashboard, don't immediately say `useMemo`, `useCallback` and `React.memo`.

Say:

"I first reproduce the issue and profile the application. I identify whether the bottleneck is JavaScript execution, unnecessary rendering, large DOM trees, network latency or expensive calculations. Then I choose the appropriate optimization, measure before and after, and validate that the change doesn't introduce regressions."

That demonstrates engineering judgment—not just knowledge of React hooks.

