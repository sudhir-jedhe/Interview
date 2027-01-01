# How does the V8 engine optimize JavaScript code?

### 90. How does the V8 engine optimize JavaScript code?

1. **Ignition:** Compiles JS source code into bytecode.
2. **Sparkplug & Maglev:** Mid-tier compilers that quickly generate unoptimized machine code.
3. **TurboFan:** The optimizing compiler. It analyzes runtime type feedback and JIT-compiles frequently executed ("hot") bytecode into optimized native machine code. If type assumptions change later, TurboFan **deoptimizes** back to bytecode.

---

