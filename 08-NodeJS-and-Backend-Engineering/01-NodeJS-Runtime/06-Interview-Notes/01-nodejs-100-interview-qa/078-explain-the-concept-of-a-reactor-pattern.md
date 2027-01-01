# Explain the concept of a reactor pattern

### 78. Explain the concept of a reactor pattern

The Reactor pattern is an event-handling design pattern where service handlers demultiplex concurrent incoming requests. In Node.js, the **Event Demultiplexer** (handled by libuv via `epoll`/`kqueue`) monitors multiple I/O sources. When an I/O resource is ready, the Demultiplexer notifies the **Event Loop**, which dispatches the registered callback to the main thread.

---

