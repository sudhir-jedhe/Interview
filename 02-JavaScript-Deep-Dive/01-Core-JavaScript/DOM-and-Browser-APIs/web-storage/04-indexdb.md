# IndexedDB Transaction Locking

Explain IndexedDB transaction locking and cross-tab database updates with code examples

When working with **IndexedDB**, understanding **transaction locking** and **cross-tab updates** is essential for maintaining data integrity and keeping your user interface synchronized when a user opens multiple tabs of your web application.

---

## 1. IndexedDB Transaction Locking

IndexedDB transactions prevent race conditions by locking specific **object stores** while reads or writes are happening.

### Locking Modes

1. **`readonly` (Shared Lock):**

* Multiple `readonly` transactions can access the same object store at the same time across tabs or callbacks.
* Does **not** block other `readonly` transactions.

1. **`readwrite` (Exclusive Lock):**

* Acquires an **exclusive lock** over the specified object stores.
* Blocks any other `readwrite` or `readonly` transactions on those object stores from starting until the current transaction completes (`oncomplete` or `onerror`).

1. **`versionchange` (Schema Lock):**

* Acquires a global exclusive lock on the **entire database**.
* Occurs only inside `onupgradeneeded` when creating/deleting object stores or indexes.
* Blocks all other connections to the database across all tabs.

---

### Transaction Scope & Locking Example

When creating a transaction, scope it to **only the specific stores** you need. Scope width directly impacts concurrency.

```javascript
// Helper to open IndexedDB
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("AppDatabase", 1);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("users")) db.createObjectStore("users", { keyPath: "id" });
      if (!db.objectStoreNames.contains("posts")) db.createObjectStore("posts", { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Example: Transaction Scope and Locking Behavior
async function demonstrateLocking() {
  const db = await openDB();

  // ❌ BAD PRACTICE: Broad scope locks BOTH "users" and "posts" stores exclusively,
  // blocking other operations on "posts" unnecessarily.
  // const txBad = db.transaction(["users", "posts"], "readwrite");

  // ✅ GOOD PRACTICE: Narrow scope locks ONLY the "users" store.
  const tx = db.transaction("users", "readwrite");
  const store = tx.objectStore("users");

  // Read-Modify-Write inside the SAME transaction scope
  const getReq = store.get(101);

  getReq.onsuccess = () => {
    const user = getReq.result || { id: 101, balance: 100 };
    user.balance += 50;

    // Mutate record
    store.put(user);
  };

  tx.oncomplete = () => {
    console.log("Transaction committed successfully. Exclusive lock released!");
  };

  tx.onerror = (e) => {
    console.error("Transaction aborted and auto-rolled back:", e.target.error);
  };
}

```

> **Crucial Rule for Transactions:** IndexedDB transactions **auto-commit** as soon as control returns to the JavaScript event loop and there are no pending requests against the transaction. Never perform an asynchronous operation like `await fetch()` or `setTimeout()` *inside* an active IndexedDB transaction, or the transaction will automatically abort with an error.

---

## 2. Managing Version Locks Across Multiple Tabs (`versionchange`)

A common bug occurs when **Tab A** opens a new version of the site requiring a database schema upgrade while **Tab B** is still open with an older database connection active.

IndexedDB handles this using the **`onversionchange`** and **`onblocked`** events.

```text
┌─────────────────┐       Open DB v2 (Requires Schema Change) ┌──────────────────┐
│ Tab A           │ ─────────────────────────────────────────► │ IndexedDB Engine │
└─────────────────┘                                            └────────┬─────────┘
                                                                        │
                                   Triggers 'versionchange' Event       │
                                ◄───────────────────────────────────────┤
                                                                        │
┌─────────────────┐       (Tab B must close connection)                │
│ Tab B (Open DB) │ ────────────────────────────────────────────────────┘
└─────────────────┘

```

### Complete Cross-Tab Upgrade Handler

```javascript
// Function to connect to IndexedDB with robust cross-tab lifecycle management
function connectWithVersionHandling(targetVersion) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("AppDatabase", targetVersion);

    // 1. Triggered when this tab requests a database schema upgrade
    request.onupgradeneeded = (event) => {
      console.log("Upgrading database schema...");
      const db = event.target.result;
      if (!db.objectStoreNames.contains("settings")) {
        db.createObjectStore("settings", { keyPath: "key" });
      }
    };

    // 2. Triggered if OTHER tabs refuse to close their connection, blocking this upgrade
    request.onblocked = () => {
      alert("Please close other open tabs of this app to update to the latest version!");
    };

    request.onsuccess = (event) => {
      const db = event.target.result;

      // 3. Listen for OTHER tabs attempting to perform a schema upgrade
      db.onversionchange = () => {
        // Close connection immediately so the other tab isn't blocked from upgrading
        db.close();
        alert("A new version of this app was loaded in another tab. Reloading page...");
        window.location.reload();
      };

      resolve(db);
    };

    request.onerror = () => reject(request.error);
  });
}

```

---

## 3. Real-Time Cross-Tab UI Synchronization

IndexedDB does **not** natively emit events when data inside a table changes. If **Tab A** inserts a record into IndexedDB, **Tab B** won't know about it automatically.

To sync IndexedDB mutations across tabs, combine IndexedDB with the **`BroadcastChannel` API**.

```javascript
// db-sync.js - Cross-Tab IndexedDB Synchronizer
const syncChannel = new BroadcastChannel("idb_sync_channel");

class SyncedDB {
  constructor() {
    this.db = null;
  }

  async init() {
    this.db = await openDB();

    // Listen for mutations performed by other tabs
    syncChannel.onmessage = (event) => {
      const { type, storeName, key } = event.data;
      console.log(`[Cross-Tab Sync] Event ${type} on store "${storeName}" at key:`, key);

      // Trigger UI update in this tab
      this.onExternalChange(storeName, key);
    };
  }

  // Mutate data and notify other tabs
  async updateUserBalance(userId, newBalance) {
    const tx = this.db.transaction("users", "readwrite");
    const store = tx.objectStore("users");

    await store.put({ id: userId, balance: newBalance });

    tx.oncomplete = () => {
      // Broadcast mutation event to all OTHER tabs
      syncChannel.postMessage({
        type: "MUTATION_PUT",
        storeName: "users",
        key: userId,
        timestamp: Date.now()
      });
    };
  }

  // Handle external updates arriving from BroadcastChannel
  async onExternalChange(storeName, key) {
    if (storeName === "users") {
      const tx = this.db.transaction("users", "readonly");
      const user = await tx.objectStore("users").get(key);
      
      // Re-render local UI with fresh database value
      console.log("Updating local UI with newly synced user data:", user);
    }
  }
}

// Usage in Page
const appDB = new SyncedDB();
appDB.init();

```

---

## Summary Matrix

| Problem                     | IndexedDB Mechanism          | Best Solution / Pattern                                                                           |
| --------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------- |
| **Simultaneous Writes**     | `readwrite` transaction lock | Use narrow object store scopes; perform read-modify-write inside the same transaction scope.      |
| **Blocked Schema Upgrades** | `versionchange` lock         | Listen for `db.onversionchange` in all active tabs and invoke `db.close()`.                       |
| **Cross-Tab Data Stale UI** | *No native support*          | Emit mutation messages via `BroadcastChannel` to notify other open tabs to re-query the database. |

Explain how to manage IndexedDB inside a SharedWorker with code examples

Managing IndexedDB inside a **SharedWorker** centralizes all client-side database reads, writes, and schema migrations into a single, multi-tab thread.

Instead of having 5 open browser tabs spawning 5 separate IndexedDB connections—which leads to `versionchange` locks, schema upgrade blocks, and race conditions—all tabs delegate database interactions to the SharedWorker through a unified `MessagePort` architecture.

---

## 1. Architectural Overview

```text
┌─────────────────┐       MessagePort.postMessage({ type: 'ADD_USER' })
│ Tab 1 (Client)  │ ──────────────────────────────────────────┐
└─────────────────┘                                           │
                                                              ▼
┌─────────────────┐       MessagePort.postMessage(...)    ┌────────────────────────┐
│ Tab 2 (Client)  │ ─────────────────────────────────► │ SharedWorker           │
└─────────────────┘                                   │  - Single IDB Connection│
                                                      │  - Handles Locks/State │
┌─────────────────┐       MessagePort.postMessage(...)    └───────────┬────────────┘
│ Tab 3 (Client)  │ ──────────────────────────────────────────┘           │
└─────────────────┘                                                       │
                                                                          ▼
                                                              ┌────────────────────────┐
                                                              │ IndexedDB Engine       │
                                                              └────────────────────────┘

```

---

## 2. Step 1: The SharedWorker Script (`db-worker.js`)

The SharedWorker opens a **single** persistent connection to IndexedDB, listens for incoming messages from connected tabs, executes database operations safely, and broadcasts mutations back to all tabs.

```javascript
// db-worker.js

// Track all active tab ports for broadcasting
const connectedPorts = new Set();
let db = null;

// Initialize IndexedDB connection inside the SharedWorker
function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("AppSharedDB", 1);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains("users")) {
        db.createObjectStore("users", { keyPath: "id" });
      }
    };

    request.onsuccess = (event) => {
      db = event.target.result;
      console.log("[SharedWorker] IndexedDB connected successfully.");
      resolve(db);
    };

    request.onerror = (event) => {
      console.error("[SharedWorker] IndexedDB error:", event.target.error);
      reject(event.target.error);
    };
  });
}

// Start database connection
const dbPromise = initDB();

// Handle tab connections
self.onconnect = (event) => {
  const port = event.ports[0];
  connectedPorts.add(port);
  port.start();

  port.onmessage = async (event) => {
    const { id, action, payload } = event.data;

    // Ensure DB is initialized before processing requests
    await dbPromise;

    try {
      let result;

      switch (action) {
        case "GET_ALL_USERS":
          result = await getAllUsers();
          port.postMessage({ id, success: true, result });
          break;

        case "ADD_USER":
          result = await addUser(payload);
          port.postMessage({ id, success: true, result });

          // Broadcast change to ALL other open tabs
          broadcastEvent("USER_ADDED", result, port);
          break;

        default:
          port.postMessage({ id, success: false, error: "Unknown action" });
      }
    } catch (error) {
      port.postMessage({ id, success: false, error: error.message });
    }
  };

  // Clean up disconnected ports
  port.onmessageerror = () => connectedPorts.delete(port);
};

// ====================================================
// IndexedDB Helper Operations
// ====================================================

function getAllUsers() {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("users", "readonly");
    const store = tx.objectStore("users");
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function addUser(user) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("users", "readwrite");
    const store = tx.objectStore("users");
    const request = store.put(user);

    request.onsuccess = () => resolve(user);
    request.onerror = () => reject(request.error);
  });
}

// Broadcast updates to all connected tabs except sender (optional)
function broadcastEvent(type, payload, senderPort) {
  const message = { type, payload, isBroadcast: true };
  connectedPorts.forEach((p) => {
    if (p !== senderPort) {
      p.postMessage(message);
    }
  });
}

```

---

## 3. Step 2: The Main Thread Client (`db-client.js`)

Tabs interact with the SharedWorker using a promise-based RPC (Remote Procedure Call) wrapper. Each request attaches a unique request ID so responses can be matched cleanly.

```javascript
// db-client.js
class SharedDBClient {
  constructor() {
    this.worker = new SharedWorker("db-worker.js");
    this.port = this.worker.port;
    this.pendingRequests = new Map();
    this.requestId = 0;

    this.init();
  }

  init() {
    this.port.start();

    // Listen for responses and broadcast events from SharedWorker
    this.port.onmessage = (event) => {
      const { id, success, result, error, isBroadcast, type, payload } = event.data;

      // Handle real-time broadcast updates from other tabs
      if (isBroadcast) {
        console.log(`[Tab UI Sync] Received broadcast event "${type}":`, payload);
        this.onBroadcastReceived(type, payload);
        return;
      }

      // Resolve pending RPC request Promise
      if (this.pendingRequests.has(id)) {
        const { resolve, reject } = this.pendingRequests.get(id);
        this.pendingRequests.delete(id);

        if (success) {
          resolve(result);
        } else {
          reject(new Error(error));
        }
      }
    };
  }

  // Generic request dispatcher returning a Promise
  sendRequest(action, payload = null) {
    return new Promise((resolve, reject) => {
      const id = ++this.requestId;
      this.pendingRequests.set(id, { resolve, reject });

      this.port.postMessage({ id, action, payload });
    });
  }

  // API Methods
  getAllUsers() {
    return this.sendRequest("GET_ALL_USERS");
  }

  addUser(user) {
    return this.sendRequest("ADD_USER", user);
  }

  // Hook for UI updates when another tab modifies the DB
  onBroadcastReceived(type, payload) {
    if (type === "USER_ADDED") {
      const userList = document.querySelector("#user-list");
      if (userList) {
        const li = document.createElement("li");
        li.textContent = `${payload.name} (ID: ${payload.id})`;
        userList.appendChild(li);
      }
    }
  }
}

// ====================================================
// Usage inside Web Page
// ====================================================
const dbClient = new SharedDBClient();

// Add user on button click
document.querySelector("#addBtn").addEventListener("click", async () => {
  const newUser = { id: Date.now(), name: "Alice" };
  await dbClient.addUser(newUser);
  console.log("User saved via SharedWorker!");
});

// Fetch all users on load
window.addEventListener("DOMContentLoaded", async () => {
  const users = await dbClient.getAllUsers();
  console.log("Loaded users:", users);
});

```

---

## 4. Key Advantages of This Pattern

1. **Eliminates `versionchange` Lock Conflicts:** Because only one thread holds a database connection, opening 50 tabs won't trigger database lock contention or `onblocked` errors during schema migrations.
2. **Built-in Cross-Tab Broadcasting:** When Tab 1 writes data, the SharedWorker automatically pushes the change notification to Tabs 2, 3, and 4 over open `MessagePort` channels.
3. **Connection Pooling:** Cuts down memory and CPU overhead by maintaining a single database instance instead of spawning multiple connections across tabs.

---

## Summary Comparison

| Metric               | Tab-Direct IndexedDB                      | SharedWorker IndexedDB                           |
| -------------------- | ----------------------------------------- | ------------------------------------------------ |
| **Connection Count** | $1$ connection per open tab               | Exactly $1$ connection total                     |
| **Locking Overhead** | Multi-tab transaction & schema locks      | Serialized inside a single thread                |
| **Cross-Tab Sync**   | Requires manual `BroadcastChannel` wiring | Handled naturally via SharedWorker message ports |
| **Browser Support**  | All modern browsers                       | Chromium, Firefox, Safari (v16+)                 |

Explain how to manage a single WebSocket connection and IndexedDB inside a SharedWorker with code examples

Combining a **SharedWorker**, a **single WebSocket connection**, and **IndexedDB** creates a centralized background hub for multi-tab web applications.

Instead of every open tab establishing its own WebSocket connection and maintaining duplicate database reads/writes, the SharedWorker handles:

1. **Single WebSocket Management:** Maintains one persistent real-time socket connection regardless of how many tabs the user opens.
2. **Centralized Data Storage:** Persists incoming real-time socket payloads directly into **IndexedDB** without multi-tab locking conflicts or race conditions.
3. **Cross-Tab State Broadcasting:** Distributes live socket events and database updates to all connected tabs over `MessagePort` instances.

---

## Architecture Flow

```text
┌──────────────┐      MessagePort.postMessage({ type: 'SEND_SOCKET' })
│ Tab A        │ ─────────────────────────────────────────────┐
└──────────────┘                                              │
                                                              ▼
┌──────────────┐      MessagePort.postMessage(...)     ┌─────────────────────────────┐
│ Tab B        │ ────────────────────────────────────► │ SharedWorker                │
└──────────────┘                                       │  - Single WebSocket         │
                                                       │  - Single IDB Connection    │
┌──────────────┐      MessagePort.postMessage(...)     └──────┬──────────────┬───────┘
│ Tab C        │ ─────────────────────────────────────────────┘      │       │
└──────────────┘                                                     │       │
                                                      Incoming WS    │       │ Writes DB
                                                      Messages       │       │ Requests
                                                                     ▼       ▼
                                                          ┌──────────────┐ ┌───────────┐
                                                          │ WebSocket    │ │ IndexedDB │
                                                          │ Server       │ │ Engine    │
                                                          └──────────────┘ └───────────┘

```

---

## 1. Step 1: The SharedWorker Script (`shared-hub.js`)

The SharedWorker opens a single connection to IndexedDB, initializes a WebSocket instance, handles reconnects automatically, and routes incoming/outgoing messages across active tab ports.

```javascript
// shared-hub.js (SharedWorker)

const connectedPorts = new Set();
let db = null;
let socket = null;
let reconnectTimer = null;

// ====================================================
// 1. INDEXEDDB INITIALIZATION & HELPERS
// ====================================================
function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("AppHubDB", 1);

    request.onupgradeneeded = (e) => {
      const database = e.target.result;
      if (!database.objectStoreNames.contains("messages")) {
        database.createObjectStore("messages", { keyPath: "id" });
      }
    };

    request.onsuccess = (e) => {
      db = e.target.result;
      console.log("[SharedWorker] IndexedDB initialized.");
      resolve(db);
    };

    request.onerror = (e) => reject(e.target.error);
  });
}

function saveMessageToDB(message) {
  return new Promise((resolve, reject) => {
    if (!db) return reject(new Error("Database not ready"));
    const tx = db.transaction("messages", "readwrite");
    const store = tx.objectStore("messages");
    const req = store.put(message);

    req.onsuccess = () => resolve(message);
    req.onerror = () => reject(req.error);
  });
}

function getAllMessagesFromDB() {
  return new Promise((resolve, reject) => {
    if (!db) return reject(new Error("Database not ready"));
    const tx = db.transaction("messages", "readonly");
    const store = tx.objectStore("messages");
    const req = store.getAll();

    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// ====================================================
// 2. WEBSOCKET MANAGEMENT
// ====================================================
function initWebSocket() {
  if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
    return;
  }

  console.log("[SharedWorker] Connecting to WebSocket...");
  socket = new WebSocket("wss://echo.websocket.events"); // Public echo socket for testing

  socket.onopen = () => {
    console.log("[SharedWorker] WebSocket connection established.");
    broadcastToAllTabs({ type: "SOCKET_STATUS", status: "CONNECTED" });
  };

  socket.onmessage = async (event) => {
    console.log("[SharedWorker] Received WebSocket message:", event.data);

    const messageData = {
      id: Date.now() + Math.random().toString(36).substr(2, 4),
      text: event.data,
      timestamp: Date.now(),
    };

    try {
      // Step A: Persist payload directly into IndexedDB
      await saveMessageToDB(messageData);

      // Step B: Broadcast payload and update notification to all tabs
      broadcastToAllTabs({
        type: "NEW_MESSAGE",
        payload: messageData,
      });
    } catch (err) {
      console.error("[SharedWorker] Failed to persist socket message:", err);
    }
  };

  socket.onclose = () => {
    console.warn("[SharedWorker] WebSocket disconnected. Retrying in 3 seconds...");
    broadcastToAllTabs({ type: "SOCKET_STATUS", status: "DISCONNECTED" });

    // Auto-reconnect after delay
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(initWebSocket, 3000);
  };

  socket.onerror = (err) => {
    console.error("[SharedWorker] WebSocket error:", err);
  };
}

function broadcastToAllTabs(message) {
  connectedPorts.forEach((port) => port.postMessage(message));
}

// ====================================================
// 3. TAB PORT COMMUNICATION & RPC HANDLER
// ====================================================
const dbPromise = initDB();

self.onconnect = (event) => {
  const port = event.ports[0];
  connectedPorts.add(port);
  port.start();

  // Initialize socket when at least one tab opens
  initWebSocket();

  port.onmessage = async (event) => {
    const { id, action, payload } = event.data;
    await dbPromise;

    try {
      switch (action) {
        case "GET_HISTORY": {
          const messages = await getAllMessagesFromDB();
          port.postMessage({ id, success: true, result: messages });
          break;
        }

        case "SEND_WEBSOCKET_MESSAGE": {
          if (socket && socket.readyState === WebSocket.OPEN) {
            socket.send(payload.text);
            port.postMessage({ id, success: true });
          } else {
            port.postMessage({ id, success: false, error: "WebSocket is not connected" });
          }
          break;
        }

        default:
          port.postMessage({ id, success: false, error: "Unknown action" });
      }
    } catch (error) {
      port.postMessage({ id, success: false, error: error.message });
    }
  };

  // Clean up port reference when tab closes
  port.onmessageerror = () => connectedPorts.delete(port);
};

```

---

## 2. Step 2: Main Thread Tab Client (`hub-client.js`)

Each open tab connects to `shared-hub.js`. It exposes a Promise-based request-response pattern for querying IndexedDB or sending socket messages, and registers a listener for live broadcast updates pushed from the SharedWorker.

```javascript
// hub-client.js
class SharedHubClient {
  constructor() {
    this.worker = new SharedWorker("shared-hub.js");
    this.port = this.worker.port;
    this.pendingRequests = new Map();
    this.requestId = 0;
    this.listeners = new Map();

    this.init();
  }

  init() {
    this.port.start();

    this.port.onmessage = (event) => {
      const data = event.data;

      // Check if message is a broadcast from the worker
      if (data.type) {
        this.emit(data.type, data.payload || data.status);
        return;
      }

      // Handle RPC Request/Response promises
      const { id, success, result, error } = data;
      if (this.pendingRequests.has(id)) {
        const { resolve, reject } = this.pendingRequests.get(id);
        this.pendingRequests.delete(id);

        if (success) {
          resolve(result);
        } else {
          reject(new Error(error));
        }
      }
    };
  }

  // Event Emitter for broadcasts
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  emit(event, payload) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach((cb) => cb(payload));
    }
  }

  // Dispatch message to SharedWorker
  sendRequest(action, payload = null) {
    return new Promise((resolve, reject) => {
      const id = ++this.requestId;
      this.pendingRequests.set(id, { resolve, reject });
      this.port.postMessage({ id, action, payload });
    });
  }

  // API Methods
  getHistory() {
    return this.sendRequest("GET_HISTORY");
  }

  sendMessageOverSocket(text) {
    return this.sendRequest("SEND_WEBSOCKET_MESSAGE", { text });
  }
}

```

---

## 3. Step 3: Integrating into Web Application UI

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>SharedWorker Hub Demo</title>
</head>
<body>
  <h1>Multi-Tab WebSocket & IndexedDB Hub</h1>
  <p>Status: <strong id="status">Connecting...</strong></p>

  <input type="text" id="msgInput" placeholder="Type a message..." />
  <button id="sendBtn">Send Message</button>

  <h3>Message History (Persisted in IndexedDB):</h3>
  <ul id="messageList"></ul>

  <script src="hub-client.js"></script>
  <script>
    const hub = new SharedHubClient();

    const statusEl = document.getElementById("status");
    const listEl = document.getElementById("messageList");
    const inputEl = document.getElementById("msgInput");
    const sendBtn = document.getElementById("sendBtn");

    // 1. Listen for real-time WebSocket connection status updates
    hub.on("SOCKET_STATUS", (status) => {
      statusEl.textContent = status;
      statusEl.style.color = status === "CONNECTED" ? "green" : "red";
    });

    // 2. Listen for real-time incoming messages pushed to all open tabs
    hub.on("NEW_MESSAGE", (msg) => {
      appendMessageToUI(msg);
    });

    // 3. Load persisted history from IndexedDB on page load
    window.addEventListener("DOMContentLoaded", async () => {
      try {
        const history = await hub.getHistory();
        history.forEach(appendMessageToUI);
      } catch (err) {
        console.error("Failed to load history:", err);
      }
    });

    // 4. Send message over WebSocket via SharedWorker
    sendBtn.addEventListener("click", async () => {
      const text = inputEl.value.trim();
      if (!text) return;

      try {
        await hub.sendMessageOverSocket(text);
        inputEl.value = "";
      } catch (err) {
        alert("Failed to send: " + err.message);
      }
    });

    function appendMessageToUI(msg) {
      const li = document.createElement("li");
      li.textContent = `[${new Date(msg.timestamp).toLocaleTimeString()}] ${msg.text}`;
      listEl.appendChild(li);
    }
  </script>
</body>
</html>

```

---

## Summary Advantages

| Problem                  | Standard Tab Approach                                                                   | SharedWorker Architecture                                                         |
| ------------------------ | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **WebSocket Overhead**   | Opening $N$ tabs creates $N$ separate socket connections.                               | Maintains **exactly 1** socket connection across all tabs.                        |
| **Database Concurrency** | Tabs contend for IndexedDB transaction locks and trigger `onblocked` schema locks.      | All database reads/writes are serialized inside a **single thread**.              |
| **Real-time Sync**       | Requires manual `BroadcastChannel` or `localStorage` event wiring to update other tabs. | Worker pushes socket events and database payloads directly to all open tab ports. |

Explain the idb library wrapper for IndexedDB with async/await code examples

The native IndexedDB API relies heavily on legacy event listeners (`request.onsuccess`, `request.onerror`, `request.onupgradeneeded`) and callback chains, which makes handling transactions verbose and error-prone.

The **`idb` library** (created by Jake Archibald / Google) is a lightweight wrapper that transforms native IndexedDB into clean **Promise-based API** compatible with `async/await`.

---

## 1. Native IndexedDB vs. `idb` Library

| Task                       | Native IndexedDB                   | `idb` Library Wrapper                                        |
| -------------------------- | ---------------------------------- | ------------------------------------------------------------ |
| **Database Opening**       | Event-driven (`request.onsuccess`) | `await openDB(name, version, upgradeCallback)`               |
| **Error Handling**         | `request.onerror` callbacks        | Standard JavaScript `try...catch` blocks                     |
| **Transaction Completion** | `tx.oncomplete` callback           | `await tx.done`                                              |
| **Simple Reads/Writes**    | Manual transaction setup required  | Direct shortcut methods (`await db.get()`, `await db.put()`) |

---

## 2. Installation & Setup

```bash
npm install idb

```

You can import it in ES modules or bundlers:

```javascript
import { openDB } from 'idb';

```

---

## 3. Creating & Upgrading a Database (`openDB`)

The `openDB` function replaces native `indexedDB.open()`. The third parameter is an `upgrade` callback where you define object stores and indexes.

```javascript
import { openDB } from 'idb';

async function initDB() {
  const db = await openDB('AppDatabase', 1, {
    upgrade(db, oldVersion, newVersion, transaction) {
      console.log(`Upgrading database from v${oldVersion} to v${newVersion}`);

      // Create an object store with auto-incrementing key
      if (!db.objectStoreNames.contains('users')) {
        const userStore = db.createObjectStore('users', {
          keyPath: 'id',
          autoIncrement: true,
        });

        // Create secondary index for searching by email
        userStore.createIndex('by-email', 'email', { unique: true });
      }
    },
  });

  return db;
}

```

---

## 4. Basic CRUD Operations (Shortcut Methods)

For simple single-record reads, writes, and deletes, `idb` provides convenient shortcut methods directly on the `db` instance without requiring explicit transaction boilerplate.

```javascript
async function performCRUD() {
  const db = await initDB();

  // 1. CREATE / UPDATE (db.put or db.add)
  const userId = await db.put('users', {
    name: 'Alice Smith',
    email: 'alice@example.com',
    role: 'Admin',
  });
  console.log('Saved user with key:', userId);

  // 2. READ (db.get)
  const user = await db.get('users', userId);
  console.log('Fetched user:', user);

  // 3. READ ALL (db.getAll)
  const allUsers = await db.getAll('users');
  console.log('All users count:', allUsers.length);

  // 4. DELETE (db.delete)
  await db.delete('users', userId);
  console.log('User deleted successfully.');
}

```

---

## 5. Explicit Transactions (`await tx.done`)

When performing multiple dependent reads and writes, wrap them in an explicit transaction. Use **`await tx.done`** to ensure the entire transaction commits safely to disk.

```javascript
async function transferCredits(senderId, recipientId, amount) {
  const db = await initDB();

  // Open a readwrite transaction across the 'users' store
  const tx = db.transaction('users', 'readwrite');
  const store = tx.objectStore('users');

  try {
    // Perform multiple operations within the same transaction scope
    const sender = await store.get(senderId);
    const recipient = await store.get(recipientId);

    if (!sender || sender.credits < amount) {
      throw new Error('Insufficient credits or invalid sender.');
    }

    sender.credits -= amount;
    recipient.credits += amount;

    await store.put(sender);
    await store.put(recipient);

    // Guarantee transaction completes successfully
    await tx.done;
    console.log('Credit transfer committed to disk!');
  } catch (error) {
    console.error('Transaction failed and automatically rolled back:', error.message);
  }
}

```

---

## 6. Querying Data via Indexes (`getFromIndex` / `getAllFromIndex`)

Secondary indexes allow querying records by properties other than the primary key.

```javascript
async function findUserByEmail(email) {
  const db = await initDB();

  // Fetch record using the 'by-email' index created during schema setup
  const user = await db.getFromIndex('users', 'by-email', email);

  if (user) {
    console.log(`Found user ${user.name} with email ${email}`);
  } else {
    console.log('No user found with that email.');
  }
  return user;
}

```

---

## 7. Efficient Batch Iteration with Cursors (`openCursor`)

When working with large datasets, fetching all items into memory using `db.getAll()` can cause performance bottlenecks. Use cursors to process records iteratively.

```javascript
async function updateInactiveUsers() {
  const db = await initDB();
  const tx = db.transaction('users', 'readwrite');
  let cursor = await tx.objectStore('users').openCursor();

  while (cursor) {
    // Access current record via cursor.value
    if (cursor.value.lastActive < Date.now() - 30 * 24 * 60 * 60 * 1000) {
      const updatedUser = { ...cursor.value, status: 'Inactive' };
      
      // Update record in place using cursor.update()
      await cursor.update(updatedUser);
    }

    // Advance to next record
    cursor = await cursor.continue();
  }

  await tx.done;
  console.log('Finished updating inactive users.');
}

```

---

## Summary Matrix

| Operation                  | Native IndexedDB Syntax                   | `idb` Async/Await Syntax                        |
| -------------------------- | ----------------------------------------- | ----------------------------------------------- |
| **Open DB**                | `const req = indexedDB.open(name, v)`     | `const db = await openDB(name, v, { upgrade })` |
| **Get Item**               | `tx.objectStore('s').get(key).onsuccess`  | `const item = await db.get('s', key)`           |
| **Put Item**               | `tx.objectStore('s').put(item).onsuccess` | `await db.put('s', item)`                       |
| **Transaction Completion** | `tx.oncomplete = () => {}`                | `await tx.done`                                 |
| **Query Index**            | `store.index('idx').get(val).onsuccess`   | `await db.getFromIndex('s', 'idx', val)`        |

Explain how to build an offline-first sync engine using idb and Service Workers with code examples

Building an **offline-first sync engine** allows users to read, update, create, and delete data without an internet connection. All actions are instantly committed to local storage using the **`idb` library** (IndexedDB) and UI state updates immediately. When connectivity is restored, a **Service Worker** syncs pending local mutations to the remote server in the background.

---

## 1. Architecture Overview

```text
               ┌─────────────────────────────────────────────────┐
               │                Main Thread UI                   │
               └──────────────┬───────────────────▲──────────────┘
                              │                   │
                     1. Write │                   │ 5. Sync Complete /
                        Local │                   │    UI Re-render
                              ▼                   │
               ┌──────────────────────────────────┴──────────────┐
               │  Local Storage (IndexedDB via `idb`)             │
               │  - Entity Stores (e.g. 'posts')                 │
               │  - Outbox Mutation Store ('sync-outbox')        │
               └──────────────┬──────────────────────────────────┘
                              │
                              │ 2. Register Background Sync Tag
                              ▼
               ┌─────────────────────────────────────────────────┐
               │           Service Worker Background             │
               │  - Listens for 'sync' event                     │
               │  - Reads 'sync-outbox' from `idb`               │
               │  - Sends HTTP POST/PUT/DELETE to API            │
               └──────────────┬──────────────────────────────────┘
                              │
                              │ 3. Send HTTP Batch Request
                              ▼
               ┌─────────────────────────────────────────────────┐
               │                Remote REST API                  │
               └─────────────────────────────────────────────────┘

```

---

## 2. Step 1: Database Setup (`db.js`)

Define two primary object stores:

1. **Entity Store (`posts`):** Stores local application records (cached from server or created offline).
2. **Outbox Store (`sync-outbox`):** Tracks pending mutations (POST, PUT, DELETE) queued while offline.

```javascript
// db.js
import { openDB } from 'idb';

const DB_NAME = 'OfflineSyncApp';
const DB_VERSION = 1;

export async function initDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // 1. Data Store
      if (!db.objectStoreNames.contains('posts')) {
        db.createObjectStore('posts', { keyPath: 'id' });
      }

      // 2. Outbox Store for offline mutations
      if (!db.objectStoreNames.contains('sync-outbox')) {
        const outbox = db.createObjectStore('sync-outbox', {
          keyPath: 'id',
          autoIncrement: true,
        });
        outbox.createIndex('by-timestamp', 'timestamp');
      }
    },
  });
}

```

---

## 3. Step 2: Optimistic Local Writes & Queueing (`sync-manager.js`)

When a user creates or updates a record:

1. Generate a temporary client-side ID (e.g., `temp-1723000000000`).
2. Write the record directly to the `posts` store so the UI updates **instantly**.
3. Queue a mutation record into `sync-outbox`.
4. Register a Service Worker **Background Sync** event (`'sync-posts'`).

```javascript
// sync-manager.js
import { initDB } from './db.js';

export async function savePostOptimistically(postData) {
  const db = await initDB();

  // Create temporary record for immediate local rendering
  const tempId = postData.id || `temp-${Date.now()}`;
  const postRecord = { ...postData, id: tempId, syncStatus: 'pending' };

  // Use a transaction to update both stores atomically
  const tx = db.transaction(['posts', 'sync-outbox'], 'readwrite');
  
  // 1. Save to local data store
  await tx.objectStore('posts').put(postRecord);

  // 2. Save mutation payload to outbox queue
  await tx.objectStore('sync-outbox').put({
    tempId,
    endpoint: '/api/posts',
    method: postData.id && !postData.id.startsWith('temp') ? 'PUT' : 'POST',
    body: postData,
    timestamp: Date.now(),
  });

  await tx.done;

  // 3. Register Background Sync with Service Worker
  if ('serviceWorker' in navigator && 'SyncManager' in window) {
    const registration = await navigator.serviceWorker.ready;
    await registration.sync.register('sync-posts');
  } else {
    // Fallback: If Background Sync isn't supported, attempt sync immediately
    triggerManualSync();
  }

  return postRecord;
}

```

---

## 4. Step 3: Background Sync Processing (`sw.js`)

In the Service Worker:

1. Listen for the **`sync`** event matching the tag `'sync-posts'`.
2. Retrieve pending mutations from `sync-outbox` ordered by timestamp.
3. Post mutations to the server API.
4. Replace temporary client IDs with official server IDs and clear processed outbox items.

```javascript
// sw.js (Service Worker)
import { openDB } from 'idb';

const DB_NAME = 'OfflineSyncApp';
const DB_VERSION = 1;

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-posts') {
    event.waitUntil(processOutboxQueue());
  }
});

async function processOutboxQueue() {
  const db = await openDB(DB_NAME, DB_VERSION);
  const tx = db.transaction('sync-outbox', 'readonly');
  const mutations = await tx.objectStore('sync-outbox').getAll();

  for (const mutation of mutations) {
    try {
      console.log(`[SW Sync] Processing mutation ID ${mutation.id}...`);

      const response = await fetch(mutation.endpoint, {
        method: mutation.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mutation.body),
      });

      if (response.ok) {
        const serverData = await response.json();

        // Atomic update: swap temp ID for real server ID & remove outbox entry
        const updateTx = db.transaction(['posts', 'sync-outbox'], 'readwrite');
        
        // Remove temporary record if server generated a new ID
        if (mutation.tempId !== serverData.id) {
          await updateTx.objectStore('posts').delete(mutation.tempId);
        }

        // Save server-confirmed record
        await updateTx.objectStore('posts').put({ ...serverData, syncStatus: 'synced' });

        // Delete processed outbox item
        await updateTx.objectStore('sync-outbox').delete(mutation.id);

        await updateTx.done;
        
        // Notify open tabs about sync completion
        notifyTabs({ type: 'SYNC_COMPLETE', id: serverData.id });
      } else if (response.status >= 400 && response.status < 500) {
        // Unrecoverable client error (e.g. 400 Bad Request): discard outbox item
        await db.delete('sync-outbox', mutation.id);
      }
    } catch (error) {
      console.error(`[SW Sync] Network error during sync. Will retry later:`, error);
      // Re-throw error so the browser schedules a retry with exponential backoff
      throw error;
    }
  }
}

function notifyTabs(message) {
  self.clients.matchAll({ type: 'window' }).then((clients) => {
    clients.forEach((client) => client.postMessage(message));
  });
}

```

---

## 5. Step 4: Connecting the UI (`app.js`)

Render content directly from IndexedDB on page load. Listen for network change events and Service Worker sync notifications to refresh the view seamlessly.

```javascript
// app.js
import { initDB } from './db.js';
import { savePostOptimistically } from './sync-manager.js';

// 1. Initial Page Load: Render directly from local IndexedDB
async function renderPosts() {
  const db = await initDB();
  const posts = await db.getAll('posts');

  const listEl = document.getElementById('posts-list');
  listEl.innerHTML = posts
    .map(
      (p) => `
    <li>
      <strong>${p.title}</strong> 
      ${p.syncStatus === 'pending' ? '<span class="badge">⏳ Pending Sync</span>' : ''}
    </li>`
    )
    .join('');
}

// 2. Handle Form Submission
document.getElementById('post-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const titleInput = document.getElementById('post-title');

  // Perform instant optimistic save
  await savePostOptimistically({ title: titleInput.value });
  titleInput.value = '';

  // Re-render immediately from local store
  await renderPosts();
});

// 3. Listen for sync completion messages from Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', (event) => {
    if (event.data.type === 'SYNC_COMPLETE') {
      console.log('Sync confirmed by server! Re-rendering UI...');
      renderPosts();
    }
  });
}

// Initial render
renderPosts();

```

---

## Key Design Patterns & Tradeoffs

| Challenge                 | Strategy                          | Solution                                                                                                                        |
| ------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Instant UI Updates**    | **Optimistic UI**                 | Write immediately to IndexedDB with a temporary client-generated key before network requests complete.                          |
| **Unreliable Networks**   | **Outbox Queue Pattern**          | Decouple UI saves from API calls by storing mutation payloads in a `sync-outbox` queue.                                         |
| **Conflict Resolution**   | **Server Wins / Last Write Wins** | Overwrite local temporary records with server-validated payloads once the network sync completes.                               |
| **Browser Compatibility** | **Sync Fallback**                 | Fall back to listening for `window.addEventListener('online')` on browsers lacking native `SyncManager` support (e.g., Safari). |
