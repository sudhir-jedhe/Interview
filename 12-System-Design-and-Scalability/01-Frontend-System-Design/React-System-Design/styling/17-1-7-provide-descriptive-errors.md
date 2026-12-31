# 1.7 Provide Descriptive Errors

Form errors must be:

✅ Text-based

✅ Not only visual

✅ Announced by screen readers

Example:

```jsx
<input id="email" aria-invalid={hasError} aria-describedby={"email-error"} />;

{
  hasError && (
    <p id="email-error" role="alert">
      Please enter a valid email
    </p>
  );
}
```

Now screen readers announce the error automatically.

---

