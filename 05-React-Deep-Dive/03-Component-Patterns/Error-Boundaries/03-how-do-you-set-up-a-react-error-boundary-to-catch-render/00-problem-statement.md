# Problem Statement

React Error Boundaries act as a "catch-all" safety net for your component tree. If a child component throws a JavaScript error during rendering, lifecycle methods, or constructors, the Error Boundary catches it, logs it, and displays a graceful fallback UI instead of leaving users with a blank white screen.

Currently, there are two ways to implement Error Boundaries: the **Native Class Component Method** and the **Modern Library Method (`react-error-boundary`)**.

---

