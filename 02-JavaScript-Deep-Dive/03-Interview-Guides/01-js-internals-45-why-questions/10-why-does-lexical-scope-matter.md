# Why does lexical scope matter?

## **10. Why does lexical scope matter?**

Lexical scope determines variable accessibility based on where code is written.

```javascript
const name = "Global";

function outer() {
  const name = "Outer";

  function inner() {
    console.log(name);
  }

  inner();
}

outer(); // Outer
```

JavaScript resolves variables by looking through the lexical scope chain.

It does not determine scope based on where the function is called.

This is important for closures, callbacks, modules, and React components.

