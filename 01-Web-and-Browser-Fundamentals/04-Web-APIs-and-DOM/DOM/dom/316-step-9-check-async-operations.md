# Step 9: Check Async Operations

I look for:

```javascript
fetch();
axios();
WebSockets();
EventSource();
```

Common issue:

```javascript
fetch(...)
```

Component unmounts.

```text
Request Completes
↓
Closure Executes
↓
Component Data Retained
```

Use:

```javascript
AbortController;
```

and cleanup logic. Enterprise examples explicitly cite cancelling requests and cleaning subscriptions to avoid memory leaks.

---

