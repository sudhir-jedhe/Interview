# **7. Senior-Level React Interview Summary**

These are the distinctions I would make sure to remember:

| Interview topic      | Key distinction                                              |
| -------------------- | ------------------------------------------------------------ |
| `useEffect`          | Synchronize with external systems after commit               |
| `useLayoutEffect`    | Read or adjust layout before paint                           |
| `useCallback`        | Cache function identity                                      |
| `useMemo`            | Cache calculation result                                     |
| `React.memo`         | Skip eligible parent-driven renders when props are unchanged |
| Context              | Share values through a component tree                        |
| Redux Toolkit        | Manage complex shared client state                           |
| TanStack Query       | Manage server state and caching                              |
| `Promise.all`        | Wait for all successes; reject on a rejection                |
| `Promise.allSettled` | Collect every outcome                                        |
| `AbortController`    | Cancel supported ongoing requests                            |
| Error Boundary       | Catch descendant rendering errors                            |
| Server Components    | Render component logic on the server                         |
| `useActionState`     | Manage Action result state                                   |
| `useTransition`      | Mark updates as non-urgent                                   |
| `use()`              | Read supported resources during render                       |
| Concurrent rendering | Schedule rendering work more flexibly                        |

## **8. Practical Senior React Scenarios**

Here are ten additional questions worth practicing:

1. A component renders repeatedly even though its visible data hasn't changed. How do you investigate?
2. Two API requests finish out of order. How do you prevent stale data?
3. A Context provider contains 20 different values. How would you improve its design?
4. A dashboard has 15 independent widgets. How do you isolate loading and rendering failures?
5. A React application has a large initial bundle. How do you identify the biggest contributors?
6. A user submits a form twice because the first response is slow. How do you prevent duplicate business operations?
7. A page renders 50,000 records. What belongs on the server and what belongs in the browser?
8. A component's effect works in production but behaves differently in StrictMode. How do you investigate?
9. A microfrontend uses a different React version from the host. What problems might occur?
10. A React 19 Server Component needs an interactive dropdown. How would you divide the component boundary?

**My recommendation for interview preparation:** Practice explaining not just the solution, but also why you chose it, what alternatives you considered, and what trade-offs it introduces. That is what separates a senior React developer from someone who only knows the APIs.

