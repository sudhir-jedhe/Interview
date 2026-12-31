# How Do You Handle Errors in JavaScript?

### 24. **How Do You Handle Errors in JavaScript?**

You handle errors using `try`, `catch`, and `finally`.

#### Example

```javascript
try {
  throw new Error('Something went wrong!');
} catch (error) {
  console.error(error.message); // 'Something went wrong!'
} finally {
  console.log('Finally block executed');
}
```

---

