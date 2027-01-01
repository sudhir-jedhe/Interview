# Jump Control Flow (`break`, `continue`, `return`) in an AST Interpreter

## 1. Mental Model
In a tree-walking JS interpreter, `break`, `continue`, and `return` cannot just stop a single helper function — they need to **unwind nested `if` / block statements** until caught by the enclosing loop or function!

## 2. Clean Signal Pattern (Completion Records)

```js
const BREAK = { type: "break" };
const CONTINUE = { type: "continue" };
const ret = (value) => ({ type: "return", value });

function execLoop(node, env) {
  while (evalExpr(node.test, env)) {
    const res = execBlock(node.body, env);
    if (res?.type === "break") break;
    if (res?.type === "continue") continue;
    if (res?.type === "return") return res; // propagate upward to function!
  }
  return null;
}

function execBlock(stmts, env) {
  for (const stmt of stmts) {
    const res = execStmt(stmt, env);
    if (res && (res.type === "break" || res.type === "continue" || res.type === "return")) {
      return res; // bubble completion record up immediately!
    }
  }
  return null;
}
```

## 3. Interview Tip
> **Answer:** Model control flow with explicit **Completion Record** objects (`{ type: "normal" | "break" | "continue" | "return", value }`) instead of throwing JS exceptions for normal loop control — it matches the ECMAScript spec and avoids mixing interpreter bugs with user control flow.
