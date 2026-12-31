# Why can async functions create race conditions?

#### 33. Why can `async` functions create race conditions?

When multiple asynchronous requests are initiated concurrently, network latency and response times vary.

If shared state is mutated by whichever request finishes last, a slower earlier request might arrive *after* a faster new request, overwriting fresh data with stale data.

```javascript
let currentUserId = null;

async function loadUserProfile(userId) {
  currentUserId = userId;
  const data = await fetch(`/api/user/${userId}`).then(res => res.json());

  // RACE CONDITION: If loadUserProfile(1) completes AFTER loadUserProfile(2),
  // stale user data will overwrite the UI!
  if (currentUserId === userId) {
    console.log('Safe to render:', data);
  }
}

```

---

