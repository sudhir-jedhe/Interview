# Why does temporal dead zone exist?

## **13. Why does temporal dead zone exist?**

The temporal dead zone (TDZ) prevents accessing a `let` or `const` variable before its declaration is evaluated.

```javascript
{
  console.log(value);

  let value = 100;
}
```

Result:

```plaintext
ReferenceError
```

Why useful?

- Prevents accidental access to uninitialized variables.
- Encourages predictable declaration order.
- Helps catch programming mistakes early.

