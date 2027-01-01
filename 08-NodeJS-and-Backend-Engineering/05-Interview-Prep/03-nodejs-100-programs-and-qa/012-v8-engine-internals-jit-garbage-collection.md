# V8 Engine Internals: JIT & Garbage Collection

### 12. V8 Engine Internals: JIT & Garbage Collection

**Deep Dive:**
V8 compiles JavaScript directly to machine code rather than interpreting it line-by-line:

1. **Parser:** Generates an Abstract Syntax Tree (AST).
2. **Ignition (Interpreter):** Compiles AST into compact bytecode for fast startup.
3. **Sparkplug / Maglev / TurboFan (Optimizing Compilers):** As functions execute repeatedly ("hot" functions), V8 collects type feedback via **Inline Caches (ICs)** and compiles optimized machine code assuming stable object shapes (**Hidden Classes / Maps**). If an object's property types suddenly change, V8 triggers a **deoptimization (deopt)** back to Ignition.
4. **Orinoco (Garbage Collector):** Uses a generational hypothesis:

* **New Space (Scavenger):** Fast Cheney's semi-space copying algorithm for short-lived objects (like HTTP `req`/`res` objects).
* **Old Space (Mark-Sweep-Compact):** Concurrent incremental marking for long-lived objects.

```javascript
// v8-hidden-class-optimization.mjs
// Consistent property initialization order keeps V8 Hidden Classes (Shapes) stable
class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}

const p1 = new Point(10, 20);
const p2 = new Point(30, 40);
// Adding dynamic properties later (e.g., p1.z = 5) forces V8 to transition Shapes,
// slowing down property access on hot paths.

```

---

