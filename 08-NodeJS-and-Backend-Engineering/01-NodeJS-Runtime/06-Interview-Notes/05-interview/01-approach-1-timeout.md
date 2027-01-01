# Approach 1: Timeout

### **Approach 1: Timeout**

Never wait indefinitely for another service.

```javascript
async function callNotificationService(payload) {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 3000);

  try {
    const response = await fetch("http://notification-service/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}
```

If Notification Service does not respond within three seconds, the request is aborted.

Note: Aborting the HTTP request does not guarantee that the downstream service stopped processing it.

