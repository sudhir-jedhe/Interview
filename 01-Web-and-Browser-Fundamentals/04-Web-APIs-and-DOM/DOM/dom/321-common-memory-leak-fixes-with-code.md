# Common Memory Leak Fixes (With Code)

## 1. Event Listener Leaks

### ❌ Leak

```jsx
useEffect(() => {
  window.addEventListener("resize", handleResize);
}, []);
```

Problem:

```text
Component Unmounts
↓
Listener Still Registered
↓
Closure Still Alive
```

---

### ✅ Fix

```jsx
useEffect(() => {
  const handleResize = () => {
    console.log(window.innerWidth);
  };

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

Forgotten event listeners are one of the most common memory leak sources.

---

## 2. Timer Leaks

### ❌ Leak

```jsx
useEffect(() => {
  setInterval(() => {
    refreshData();
  }, 1000);
}, []);
```

---

### ✅ Fix

```jsx
useEffect(() => {
  const intervalId = setInterval(() => {
    refreshData();
  }, 1000);

  return () => {
    clearInterval(intervalId);
  };
}, []);
```

Uncleared timers are a common source of memory leaks in SPAs and React applications.

---

## 3. Fetch Request Leaks

### ❌ Leak

```jsx
useEffect(() => {
  fetch("/api/users")
    .then((r) => r.json())
    .then(setUsers);
}, []);
```

Component may unmount while request is running.

---

### ✅ Fix

```jsx
useEffect(() => {
  const controller = new AbortController();

  fetch("/api/users", {
    signal: controller.signal,
  })
    .then((r) => r.json())
    .then(setUsers);

  return () => {
    controller.abort();
  };
}, []);
```

Cancelling async operations is a commonly recommended strategy to avoid memory leaks.

---

## 4. WebSocket Leaks

### ❌ Leak

```javascript
const socket = new WebSocket(url);
```

Never closed.

---

### ✅ Fix

```jsx
useEffect(() => {
  const socket = new WebSocket(url);

  return () => {
    socket.close();
  };
}, []);
```

---

## 5. Detached DOM Nodes

### ❌ Leak

```javascript
let element = document.createElement("div");

document.body.appendChild(element);

document.body.removeChild(element);

// Still referenced
```

---

### ✅ Fix

```javascript
document.body.removeChild(element);

element = null;
```

Detached DOM nodes retained by JavaScript references are a classic memory leak pattern. [7](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ninad_madhav-PSL%20Format%202.pdf?web=1)

---

