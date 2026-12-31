# server components rsc

> **Parent Folder:** [../README.md](../README.md)  
> **30** study notes · **27** with code examples (90%)

## Study Sequence

| # | File | Code | Lines | Topic |
| :-: | :--- | :---: | ---: | :--- |
| 1 | [01-what-is-code-splitting-treeshaking-hydration-in-reac...](01-what-is-code-splitting-treeshaking-hydration-in-react.md) | ✅ | 94 | 1. What is Code Splitting in React? |
| 2 | [02-what-are-react-server-components.md](02-what-are-react-server-components.md) | ✅ | 245 | The Problem: The Re-render Tax |
| 3 | [03-react-server-components.md](03-react-server-components.md) | — | 12 | React Server Components |
| 4 | [04-how-to-use-client-and-server-components-in-react.md](04-how-to-use-client-and-server-components-in-react.md) | — | 34 | How to Use Client and Server Components in React |
| 5 | [05-use-client.md](05-use-client.md) | ✅ | 65 | 1. Reference & How It Works |
| 6 | [06-server-components.md](06-server-components.md) | ✅ | 84 | 1. Core Architecture & Execution Environments |
| 7 | [07-what-explain-now-what-react-hydration-is.md](07-what-explain-now-what-react-hydration-is.md) | ✅ | 93 | The Two-Step Lifecycle: SSR + Hydration |
| 8 | [08-how-do-react-server-components-reduce-client-side.md](08-how-do-react-server-components-reduce-client-side.md) | ✅ | 103 | 1. Zero-Bundle-Size Server Components |
| 9 | [09-coordinate-react-server-components-with-suspense.md](09-coordinate-react-server-components-with-suspense.md) | ✅ | 156 | End-to-End Coordination Flow |
| 10 | [10-explain-the-react-server-component-rsc-payload-forma...](10-explain-the-react-server-component-rsc-payload-format-and.md) | ✅ | 113 | 1. The Structure of the RSC Wire Format |
| 11 | [11-streaming-promises-from-server-components-using-use.md](11-streaming-promises-from-server-components-using-use.md) | ✅ | 165 | How the Architecture Works |
| 12 | [12-explain-how-react-server-components-rsc-further-opti...](12-explain-how-react-server-components-rsc-further-optimize.md) | ✅ | 133 | 1. The Core Problem with Traditional Client Components |
| 13 | [13-how-do-react-server-components-and-server-actions-pr...](13-how-do-react-server-components-and-server-actions-process.md) | ✅ | 129 | 1. Server-Side Processing: Independent Stateless Execution |
| 14 | [14-how-do-you-inspect-and-optimize-the-size-of-the-reac...](14-how-do-you-inspect-and-optimize-the-size-of-the-react.md) | ✅ | 154 | Step-by-Step Inspection in Chrome DevTools |
| 15 | [15-how-does-prop-serialization-work-across-the-rsc-boun...](15-how-does-prop-serialization-work-across-the-rsc-boundary.md) | ✅ | 150 | The React Flight Wire Protocol |
| 16 | [16-how-does-react-serialize-and-stream-props-across-ser...](16-how-does-react-serialize-and-stream-props-across-server.md) | ✅ | 141 | 1. The Serialization Protocol (React Flight) |
| 17 | [17-show-how-react-server-components-use-suspense-and-ht...](17-show-how-react-server-components-use-suspense-and-http.md) | ✅ | 178 | How HTTP Streaming Works under RSC |
| 18 | [18-explain-the-rsc-payload-serialization-format-and-how.md](18-explain-the-rsc-payload-serialization-format-and-how.md) | ✅ | 138 | 1. Why Not Just Send Raw HTML or Pure JSON? |
| 19 | [19-how-does-hydration-work-in-react-and-what-causes.md](19-how-does-hydration-work-in-react-and-what-causes.md) | ✅ | 186 | How Hydration Works (Step-by-Step) |
| 20 | [20-parallel-multi-promise-streaming-with-use-and-promis...](20-parallel-multi-promise-streaming-with-use-and-promise-all.md) | ✅ | 223 | Architecture & Data Flow |
| 21 | [21-explain-how-react-server-components-rsc-render-and-s...](21-explain-how-react-server-components-rsc-render-and-stream.md) | ✅ | 154 | 1. The Core Architecture: RSC vs. Traditional SSR |
| 22 | [22-explain-how-react-server-components-rsc-render-and-s...](22-explain-how-react-server-components-rsc-render-and-stream.md) | ✅ | 160 | 1. The Core Architecture: RSC vs. SSR |
| 23 | [23-explain-the-architectural-boundaries-and-serializati...](23-explain-the-architectural-boundaries-and-serialization.md) | ✅ | 178 | Architecture of Server vs. Client Component Boundaries |
| 24 | [24-what-s-the-difference-between-server-components-and.md](24-what-s-the-difference-between-server-components-and.md) | ✅ | 530 | 1. Server Components (The Default) |
| 25 | [25-react-hydration.md](25-react-hydration.md) | ✅ | 1,357 | 1. What is React Hydration? |
| 26 | [26-how-do-you-implement-a-pure-react-19-data-fetching.md](26-how-do-you-implement-a-pure-react-19-data-fetching.md) | ✅ | 202 | Pattern 1: Direct Async Data Fetching in Server Components (RSC) |
| 27 | [27-explain-react-server-components-rsc-and-streaming-ss...](27-explain-react-server-components-rsc-and-streaming-ssr.md) | ✅ | 100 | The Core Bottlenecks of Traditional SSR + Hydration |
| 28 | [28-explain-how-react-19-server-actions-work-under-the-h...](28-explain-how-react-19-server-actions-work-under-the-hood.md) | — | 2 | Explain how React 19 Server Actions work under the hood with Server Components and pr |
| 29 | [29-explain-the-internal-architecture-and-structure-of-t...](29-explain-the-internal-architecture-and-structure-of-the.md) | ✅ | 146 | 1. Anatomy of the RSC Payload Stream |
| 30 | [30-how-would-you-design-a-pure-react-19-micro-frontend.md](30-how-would-you-design-a-pure-react-19-micro-frontend.md) | ✅ | 215 | 1. High-Level Architecture |
