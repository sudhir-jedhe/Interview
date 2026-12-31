# Why do stale dependencies create bugs?

## **24. Why do stale dependencies create bugs?**

An effect or callback may continue using values captured from an earlier render if dependencies are missing.

```javascript
useEffect(() => {
  console.log(userId);
}, []); // Missing userId
```

If `userId` changes, the effect won't rerun.

Correct:

```javascript
useEffect(() => {
  console.log(userId);
}, [userId]);
```

The dependency array tells React when the synchronization needs to be repeated.

