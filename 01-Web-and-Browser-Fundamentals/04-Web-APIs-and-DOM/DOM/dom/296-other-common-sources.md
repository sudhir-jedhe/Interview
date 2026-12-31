# Other Common Sources

## Pending API Requests

```javascript
fetch(...)
```

Component unmounts:

```text
Request Continues
↓
State Update Fires Later
```

Use:

```javascript
AbortController;
```

to cancel stale requests. [9](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/Masterclass%203/React/Animesh%20Shrivastav_00002884_AI_Inteview_Evaluation.pdf?web=1)[8](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Ankita%20Malviya_00003253.pdf?web=1)

---

## WebSocket Leaks

Bad:

```javascript
socket = new WebSocket(...)
```

Never closed.

---

Good:

```javascript
socket.close();
```

when component unmounts.

---

