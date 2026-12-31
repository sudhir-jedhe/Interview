# Why does JavaScript use a single-threaded model?

#### 1. Why does JavaScript use a single-threaded model?

JavaScript was originally designed in 1995 to run inside the web browser to add lightweight interactivity to pages. A single-threaded model was chosen to **avoid complex synchronization problems** inherent in multi-threaded environments, such as race conditions, deadlocks, and thread-safe lock management when manipulating the shared DOM (Document Object Model).

If two parallel threads modified the same DOM node at the same time (e.g., one thread deleting an element while another updates its style), rendering state would become unpredictable.

```javascript
// Single-threaded execution ensures DOM mutations are deterministic.
// If multi-threaded without locks, these two lines could collide:
document.body.appendChild(element); // Thread A
document.body.removeChild(element); // Thread B

```

---

