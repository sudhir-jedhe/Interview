# **23. Server Components vs Client Components – where do they fit?**

Another important modern architecture topic.

| Server Components                                                       | Client Components                                  |
| ----------------------------------------------------------------------- | -------------------------------------------------- |
| Render in a server environment.                                         | Run in the browser for interactivity.              |
| Can access server-side data sources.                                    | Handle user interactions and browser APIs.         |
| Do not send their component implementation as normal client JavaScript. | Their JavaScript is included in the client bundle. |
| Cannot use client hooks like `useState` and `useEffect`.                | Can use React hooks and event handlers.            |

React recommends considering a framework for building a complete application, rather than assuming every React application needs to be built from scratch. 

[image](https://www.google.com/s2/favicons?domain=https://react.dev\&sz=32)

React+1

For a banking application:

- Public pages: SSR or SSG where appropriate.
- Authenticated interactive dashboard: client components for interactive workflows.
- Server-side rendering: useful when the application's framework and security model support it.
- Sensitive customer information: never accidentally expose server-only data through rendered output or client payloads.

**Important:** Server Components and Module Federation solve different architectural problems. They are not interchangeable, and combining them requires compatible framework and federation tooling.

