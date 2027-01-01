# Evaluating `RegExp` & `MemberExpression` Tokens in an AST Interpreter

## 1. `RegExp` Literal Evaluation
When the parser encounters `/pattern/flags`, store both raw `pattern` and `flags` on the AST node, then construct a native JS `RegExp` during evaluation:

```js
function evalRegExpLiteral(node) {
  return new RegExp(node.pattern, node.flags);
}
```

## 2. `MemberExpression` & Method Calls (`regex.test(str)`)
Preserve the **receiver (`this`) object** when calling a method on an evaluated member expression — otherwise `RegExp.prototype.test` loses its `this` binding and throws `TypeError`!

```js
function evalMemberExpression(node, env) {
  const object = evalExpr(node.object, env);
  const prop = node.computed ? evalExpr(node.property, env) : node.property.name;
  return { object, value: object[prop] };
}

function evalCallExpression(node, env) {
  const args = node.arguments.map((a) => evalExpr(a, env));
  if (node.callee.type === "MemberExpression") {
    const { object, value: fn } = evalMemberExpression(node.callee, env);
    if (typeof fn !== "function") throw new TypeError("Callee is not a function");
    return fn.apply(object, args); // preserves `this = regex`!
  }
  const fn = evalExpr(node.callee, env);
  return fn(...args);
}
```

## 3. Security Rule
Never blindly allow arbitrary property access like `obj["__proto__"]` or `obj["constructor"]` in a sandboxed AST interpreter — block prototype-chain escape keys explicitly!
