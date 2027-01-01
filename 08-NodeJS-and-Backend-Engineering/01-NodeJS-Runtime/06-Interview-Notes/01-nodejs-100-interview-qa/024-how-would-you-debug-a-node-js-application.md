# How would you debug a Node.js application?

### 24. How would you debug a Node.js application?

1. **VS Code Debugger:** Set breakpoints visually using `.vscode/launch.json`.
2. **Node Inspector Flag:** Launch with `node --inspect server.js` or `node --inspect-brk server.js` and attach Chrome DevTools via `chrome://inspect`.

```json
// .vscode/launch.json example
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Program",
      "program": "${workspaceFolder}/server.js"
    }
  ]
}

```

---

