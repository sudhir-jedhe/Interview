# Difference between debounce vs throttle with coding

## **6. Difference between debounce vs throttle with coding**

| Feature         | Debounce         | Throttle                  |
| --------------- | ---------------- | ------------------------- |
| Execution       | After inactivity | At most once per interval |
| Common use      | Search           | Scroll                    |
| Frequent events | Resets timer     | Limits execution          |
| Final event     | Usually executes | Depends on implementation |

Example:

```javascript
const search = debounce((value) => console.log("Search", value), 500);

const scroll = throttle(() => console.log("Scroll"), 500);
```

**Interview explanation:**

Debouncing waits until events stop occurring for a specified duration. Throttling limits how frequently a function can execute during continuous activity.

**Optimization:** For visual scroll updates, consider `requestAnimationFrame`. For API requests, debounce may be appropriate. For payment submissions, use an in-flight lock and server-side idempotency rather than debounce or throttle.

