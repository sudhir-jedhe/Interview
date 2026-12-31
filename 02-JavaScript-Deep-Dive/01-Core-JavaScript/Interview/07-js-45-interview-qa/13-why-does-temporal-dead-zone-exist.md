# Why does temporal dead zone exist?

#### 13. Why does temporal dead zone exist?

The **Temporal Dead Zone (TDZ)** is the time span between entering a block scope and the point where a `let` or `const` variable is declared and initialized.

TDZ exists to **catch access errors early**, prevent usage of variables before initialization, and ensure that `const` variables are never read in an uninitialized state before being assigned their immutable binding.

```javascript
{
  // TDZ for 'value' begins here
  // console.log(value); // Uncaught ReferenceError
  
  let value = 42; // TDZ ends here
  console.log(value); // 42
}

```

---

### Objects, Functions & Prototypes

