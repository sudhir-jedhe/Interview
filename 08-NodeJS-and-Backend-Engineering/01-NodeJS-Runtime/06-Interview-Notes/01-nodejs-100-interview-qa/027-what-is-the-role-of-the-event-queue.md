# What is the role of the event queue in the event loop?

### 27. What is the role of the event queue in the event loop?

The event queue (callback queue) holds callbacks from completed asynchronous operations (I/O, timers, closed sockets). When the JavaScript call stack empties, the event loop takes callbacks from the front of the queue and pushes them onto the call stack for execution.

---

