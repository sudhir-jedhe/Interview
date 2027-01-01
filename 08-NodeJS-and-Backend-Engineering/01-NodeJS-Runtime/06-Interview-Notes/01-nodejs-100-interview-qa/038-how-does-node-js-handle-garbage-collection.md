# How does Node.js handle garbage collection?

### 38. How does Node.js handle garbage collection?

Node.js relies on the V8 GC. Memory is divided into:

* **New Space (Young Generation):** Uses the **Scavenger** algorithm (Cheney’s copying algorithm) for fast, frequent reclamation of short-lived allocations.
* **Old Space (Old Generation):** Objects surviving multiple scavenge cycles are promoted to Old Space, managed by **Mark-Sweep** and **Mark-Compact** to avoid memory fragmentation.

---

