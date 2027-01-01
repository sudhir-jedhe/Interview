# Explain the purpose of the JavaScript engine (V8) in Node.js

### 2. Explain the purpose of the JavaScript engine (V8) in Node.js

V8 is Google's high-performance C++ engine. It parses JavaScript, converts it to an Abstract Syntax Tree (AST), compiles it to bytecode via the **Ignition** interpreter, and optimizes hot execution paths into native assembly via the **TurboFan** compiler. Node.js leverages V8's speed and C++ bindings to execute non-browser server code at near-native speeds.

---

