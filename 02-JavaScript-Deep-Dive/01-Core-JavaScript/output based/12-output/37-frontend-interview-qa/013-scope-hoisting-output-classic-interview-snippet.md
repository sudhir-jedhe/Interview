# Scope & Hoisting Output (Classic Interview Snippet)

### 13. Scope & Hoisting Output (Classic Interview Snippet)

Given the canonical hoisting puzzle:

```javascript
var a = 1;
function b() {
  a = 10;
  return;
  function a() {}
}
b();
console.log(a);

```

**Console Output**: `1`

**Why?**
The local `function a() {}` inside `b` is hoisted to the top of `b`'s scope, creating a local variable identifier `a`. The line `a = 10` assigns `10` to that **local** variable `a`, leaving the outer global variable `a` completely unchanged at `1`.

---

