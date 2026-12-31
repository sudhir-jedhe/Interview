# Implement BroadcastChannel

### 272. Implement `BroadcastChannel`

Enables simple publish-subscribe communication across distinct contexts using the Web Storage event model or event bus abstraction.

```javascript
class MyBroadcastChannel {
  static channels = new Map();

  constructor(channelName) {
    this.name = channelName;
    this.onmessage = null;
    this.closed = false;

    if (!MyBroadcastChannel.channels.has(channelName)) {
      MyBroadcastChannel.channels.set(channelName, new Set());
    }
    MyBroadcastChannel.channels.get(channelName).add(this);
  }

  postMessage(message) {
    if (this.closed) {
      throw new DOMException('BroadcastChannel is closed', 'InvalidStateError');
    }

    const listeners = MyBroadcastChannel.channels.get(this.name);
    if (!listeners) return;

    // Dispatch asynchronously to all other instances in the channel
    queueMicrotask(() => {
      for (const target of listeners) {
        if (target !== this && !target.closed && typeof target.onmessage === 'function') {
          target.onmessage(new MessageEvent('message', { data: message }));
        }
      }
    });
  }

  close() {
    if (this.closed) return;
    this.closed = true;

    const listeners = MyBroadcastChannel.channels.get(this.name);
    if (listeners) {
      listeners.delete(this);
      if (listeners.size === 0) {
        MyBroadcastChannel.channels.delete(this.name);
      }
    }
  }
}

```

---

