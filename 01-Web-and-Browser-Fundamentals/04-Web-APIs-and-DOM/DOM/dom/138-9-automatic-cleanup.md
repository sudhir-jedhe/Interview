# 9. Automatic Cleanup

Huge source of MFE bugs:

```javascript
window.addEventListener(...)
```

without cleanup.

Always:

```javascript
useEffect(() => {
  bus.subscribe(...);

  return () =>
    bus.unsubscribe(...);
}, []);
```

or equivalent lifecycle cleanup.

This concern is echoed in enterprise interview examples describing proper cleanup of custom event subscriptions when MFEs are unloaded. [4](<https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Girija%20Ghatge%2000003242%20(1).pdf?web=1>)

---

