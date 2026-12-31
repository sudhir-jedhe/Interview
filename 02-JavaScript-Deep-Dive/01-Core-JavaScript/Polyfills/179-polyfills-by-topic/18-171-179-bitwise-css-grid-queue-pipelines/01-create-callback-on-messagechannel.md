# Create Callback on MessageChannel

**171. Create Callback on MessageChannel**

```javascript
function sendTokenMessage(port, message) {
  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = (e) => resolve(e.data);
    port.postMessage(message, [port2]);
  });
}
```

