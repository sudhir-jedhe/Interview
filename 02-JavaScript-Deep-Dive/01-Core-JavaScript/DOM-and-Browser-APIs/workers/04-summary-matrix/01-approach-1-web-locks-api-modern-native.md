# Approach 1: Web Locks API (Modern Native Standard)

## Approach 1: Web Locks API (Modern Native Standard)

The **Web Locks API** (`navigator.locks`) is the cleanest, most reliable approach.

When a tab requests a lock with a callback that **never resolves** (a promise that stays pending), that tab holds leadership. If the leader tab closes or crashes, the browser automatically releases the lock, and the next waiting tab acquires it instantly.

```javascript
// leader-election-weblocks.js
class WebLockLeaderElector {
  constructor(lockName = 'app_leader_lock') {
    this.lockName = lockName;
    this.isLeader = false;
    this.onLeaderCallback = null;
  }

  /**
   * Start participating in the leader election.
   * @param {Function} onBecomeLeader - Function triggered when THIS tab becomes leader.
   */
  async start(onBecomeLeader) {
    if (!('locks' in navigator)) {
      console.warn('Web Locks API not supported. Falling back...');
      return;
    }

    this.onLeaderCallback = onBecomeLeader;

    // Request an exclusive lock. If another tab holds it, this promise waits in queue.
    navigator.locks.request(this.lockName, async (lock) => {
      // 1. This block runs ONLY when this tab gets the lock
      this.isLeader = true;
      console.log('👑 This tab has been elected as LEADER!');

      if (this.onLeaderCallback) {
        this.onLeaderCallback();
      }

      // 2. Keep the promise pending indefinitely so the browser holds the lock.
      // If the user closes this tab, the browser automatically releases the lock.
      await new Promise(() => {}); 
    });
  }
}

// ====================================================
// Usage Example
// ====================================================
const elector = new WebLockLeaderElector();

elector.start(() => {
  // Execute tasks reserved strictly for the Leader tab
  console.log('Starting single WebSocket connection...');
  connectWebSocket();
});

function connectWebSocket() {
  // Only the Leader tab opens a live WebSocket
  const socket = new WebSocket('wss://example.com/live-feed');
  
  // Optional: Use BroadcastChannel to stream received messages to follower tabs
  const channel = new BroadcastChannel('socket_data');
  socket.onmessage = (event) => {
    channel.postMessage(event.data);
  };
}

```

---

