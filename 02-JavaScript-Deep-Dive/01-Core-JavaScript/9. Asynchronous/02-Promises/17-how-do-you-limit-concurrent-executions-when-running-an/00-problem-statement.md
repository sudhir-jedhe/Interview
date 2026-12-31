# Problem Statement

By default, passing an array of promises to `Promise.all` executes all operations simultaneously. To throttle execution to a maximum concurrency limit $L$, you must pass **task-generating functions** (thunks: `() => Promise`) rather than pre-instantiated promises, and process them through a pool or queue.

---

