# **7. Senior-level coding practice**

Try these additional variations:

**Advanced HOF exercises**

6/6 hints viewed

**1. Implement memoize() with a maximum cache size of 100 entries.**

Hide hint

Use Map and evict the oldest entry when the limit is reached.

**2. Implement debounce() with leading and trailing options.**

Hide hint

Track the timer and whether the first call in a burst has executed.

**3. Implement throttle() with a cancel() and flush() method.**

Hide hint

Store pending arguments and expose methods on the returned function.

**4. Implement once() so that a failed function call can be retried.**

Hide hint

Set the called flag only after successful execution.

**5. Implement async memoization with a TTL of 5 seconds.**

Hide hint

Store the Promise and its expiration timestamp.

**6. Implement a debounce function that returns a Promise for the eventual callback result.**

Hide hint

Maintain pending callers and resolve or reject them when the scheduled execution finishes.

**Senior interview advice:** Don't just write the basic implementation. Explain closures, execution timing, `this` preservation, cancellation, memory management, async behavior, error handling, and edge cases. Those details distinguish a senior-level answer from a basic implementation.

