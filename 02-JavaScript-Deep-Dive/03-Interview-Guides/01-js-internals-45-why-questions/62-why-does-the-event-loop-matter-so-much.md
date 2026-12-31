# Why does the event loop matter so much?

## **17. Why does the event loop matter so much?**

JavaScript needs to coordinate synchronous code and asynchronous operations.

The event loop allows the runtime to process:

- User input.
- Timer callbacks.
- Promise continuations.
- Network callbacks.
- Rendering opportunities.

Without it, applications would need to block while waiting for asynchronous operations.

