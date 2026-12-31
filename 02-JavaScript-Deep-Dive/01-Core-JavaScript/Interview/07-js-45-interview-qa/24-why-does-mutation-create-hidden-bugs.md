# Why does mutation create hidden bugs?

#### 24. Why does mutation create hidden bugs?

Directly mutating objects or arrays modifies shared memory references in place. If multiple parts of an application share the same object reference, changing it in one component silently updates it everywhere else, creating unpredictable side effects and race conditions.

```javascript
const state = { user: { name: 'Kriyansh', status: 'Active' } };

function updateStatus(userObj) {
  userObj.status = 'Inactive'; // Mutates shared state directly!
}

updateStatus(state.user);
console.log(state.user.status); // "Inactive" (State was altered unexpectedly!)

```

---

