# **4. What is WASI, and why is it being introduced?**

<details><summary>Show Answer</summary>


WASI stands for **WebAssembly System Interface**.

It is a standard interface that allows WebAssembly (Wasm) applications to interact with operating-system capabilities such as files, environment variables and other system resources through defined interfaces.

WebAssembly is a portable binary instruction format that allows code compiled from languages such as C, C++ and Rust to execute in compatible runtimes.

WASI helps provide a standardized way for WebAssembly applications to access system resources.


</details>

### **Why was WASI introduced?**

Consider a situation where we have a module written in Rust and our main application is written in Node.js.

Traditionally, integrating native code across different environments can require platform-specific compilation and dependencies.

With WebAssembly and WASI, we can aim to run compiled modules across compatible environments using standardized interfaces.

### **Architecture**

[GitHub - davidglassborow/fsharp-wasm: A brief introduction to WebAssembly in .NET and F# · GitHub](https://images.openai.com/static-rsc-4/EZBSNT4TS0kTSA_MXOtjxITdQSGNX9rF-RtA5oV-kqIHqQJAz0dcCQDMPwgA9bm08ArvakOeb3wSTYT1NEgqwRJsQ6HJjllK9joCpeBo6J0uZ_R80H-Z_JzE5wba2ddewmIBMPgj0PNiZzHdImBHR9p9kaFcXzXQkh-OApg-M4E?purpose=inline)

[github.com](https://github.com/davidglassborow/fsharp-wasm?utm_source=chatgpt.com)

### **Benefits of WASI**

1. **Portability:** WebAssembly modules can run in different compatible environments.
2. **Language interoperability:** Code written in languages such as C, C++ and Rust can be compiled to WebAssembly.
3. **Controlled access:** The host runtime controls which capabilities are exposed to the module.
4. **Isolation:** WebAssembly provides a sandbox-oriented execution model, although actual security depends on runtime configuration and exposed capabilities.
5. **Reusability:** A compiled module can potentially be reused across different applications.

### **Example: Using WASI in Node.js**

Node.js provides the `node:wasi` module.

A simplified example:

```javascript
const { WASI } = require("node:wasi");
const fs = require("node:fs/promises");

async function runWasm() {
  const wasi = new WASI({
    version: "preview1",
    args: [],
    env: {},
    preopens: {
      "/local": "./data"
    }
  });

  const wasmBuffer = await fs.readFile(
    "./application.wasm"
  );

  const wasmModule = await WebAssembly.compile(
    wasmBuffer
  );

  const instance = await WebAssembly.instantiate(
    wasmModule,
    wasi.getImportObject()
  );

  wasi.start(instance);
}

runWasm().catch(console.error);
```

This example assumes that `application.wasm` is a compatible WASI command module compiled for the WASI Preview 1 interface.

### **Real-world example**

Suppose a financial application needs to perform a computationally expensive calculation.

We could:

1. Write the calculation module in Rust.
2. Compile it to WebAssembly.
3. Run the module from a compatible runtime.
4. Pass input and output between Node.js and WebAssembly.

This can be useful when a portable module or reuse of existing native-language code is important.

### **Important Node.js limitation**

The Node.js `node:wasi` API is currently marked **Experimental** in the official documentation. Its filesystem configuration should not be treated as a complete security sandbox for running untrusted code. 

[image](https://www.google.com/s2/favicons?domain=https://nodejs.org\&sz=32)

Node.js v26.11.1 Documentation

Official documentation: [Node.js WASI documentation](https://nodejs.org/api/wasi.html?utm_source=chatgpt.com).

**Senior-level interview answer:**

WASI stands for WebAssembly System Interface. It provides a standardized way for WebAssembly modules to interact with operating-system resources through host-controlled interfaces. It improves portability and language interoperability. In Node.js, WASI can be used to execute compatible WebAssembly modules, although I would carefully evaluate its experimental status and security limitations before using it in production.

