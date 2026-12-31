# **Final Senior React Revision Table**

| Scenario                     | Main concept               | Recommended solution               |
| ---------------------------- | -------------------------- | ---------------------------------- |
| Repeated renders             | Rendering behavior         | React Profiler                     |
| Out-of-order requests        | Race conditions            | AbortController / request ID       |
| Large Context                | State architecture         | Split Context / selectors          |
| Independent widgets          | Fault isolation            | Error Boundaries / Suspense        |
| Large bundle                 | Bundle optimization        | Visualizer / lazy loading          |
| Duplicate submissions        | Idempotency                | UI lock + backend key              |
| 50K records                  | Large dataset handling     | Server pagination + virtualization |
| StrictMode differences       | Effect lifecycle           | Correct cleanup                    |
| Different React versions     | Microfrontend architecture | Shared singleton or isolation      |
| Interactive Server Component | RSC boundary               | Client Component                   |

