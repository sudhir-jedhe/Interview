# Dynamically Calling a Function by Variable Name (4.08.58 AM.png)

### 3. Dynamically Calling a Function by Variable Name (`4.08.58 AM.png`)

To execute `show()` dynamically using the string `const functionName = 'show'`:

```javascript
// In Browser / Global Scope:
window[functionName]();

// Or using globalThis (environment-agnostic):
globalThis[functionName]();

```

---

