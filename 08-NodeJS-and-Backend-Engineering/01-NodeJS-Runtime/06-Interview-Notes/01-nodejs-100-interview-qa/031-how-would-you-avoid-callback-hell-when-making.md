# How would you avoid callback hell when making several asynchronous function calls?

### 31. How would you avoid callback hell when making several asynchronous function calls?

Callback hell can be avoided using:

1. **Promises and chaining.**
2. **`async`/`await` syntax.**
3. **Modular decomposition:** extracting inline anonymous callbacks into standalone named functions.

```javascript
// Clean async/await pattern
async function syncUserProfile(userId) {
  try {
    const user = await db.findUser(userId);
    const permissions = await auth.getPermissions(user.role);
    const preferences = await cache.getPreferences(userId);
    return { user, permissions, preferences };
  } catch (error) {
    logger.error('Failed to sync profile', { error });
    throw error;
  }
}

```

---

