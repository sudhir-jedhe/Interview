# 4. Timer Leaks

Timers continue running after components disappear.

Example:

```javascript
setInterval(() => {
  fetchData();
}, 1000);
```

If not cleared:

```text
Interval
↓
Callback
↓
Closure
↓
Referenced Objects
```

stay alive forever.

Intervals and timers are a well-known memory leak source when not cleaned up. [6](https://dev.to/muhammadaqib86/javascript-memory-leaks-the-silent-killers-and-how-to-fix-them-ik2)[9](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/Masterclass%203/React/Animesh%20Shrivastav_00002884_AI_Inteview_Evaluation.pdf?web=1)[8](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Ankita%20Malviya_00003253.pdf?web=1)

---

## Leaking Example

```javascript
function start() {
  setInterval(() => {
    console.log("running");
  }, 1000);
}
```

No cleanup.

Memory grows over time.

---

## Fix

```javascript
const id =
 setInterval(...);

clearInterval(id);
```

---

## React Example

Bad:

```jsx
useEffect(() => {
  setInterval(refresh, 1000);
}, []);
```

---

Good:

```jsx
useEffect(() => {
  const id = setInterval(refresh, 1000);

  return () => clearInterval(id);
}, []);
```

Enterprise interview examples explicitly identify uncleared `setInterval` calls as a root cause of memory leaks. [8](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Ankita%20Malviya_00003253.pdf?web=1)[9](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/Masterclass%203/React/Animesh%20Shrivastav_00002884_AI_Inteview_Evaluation.pdf?web=1)

---

