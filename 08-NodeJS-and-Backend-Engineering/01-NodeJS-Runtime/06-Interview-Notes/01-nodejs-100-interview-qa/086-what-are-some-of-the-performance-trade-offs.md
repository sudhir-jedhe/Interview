# What are some of the performance trade-offs of using async/await?

### 86. What are some of the performance trade-offs of using `async`/`await`?

`async`/`await` wraps return values in microtasks and builds generator-like state machine frames in the engine. While raw callbacks have slightly lower memory overhead, the readability, maintainability, and built-in error propagation of `async`/`await` outweigh this minor difference in almost all applications.

---

