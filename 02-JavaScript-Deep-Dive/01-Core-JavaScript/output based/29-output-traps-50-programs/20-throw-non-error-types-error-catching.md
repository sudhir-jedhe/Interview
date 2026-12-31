# throw Non-Error Types & Error Catching (4.23.50 AM.png)

### 1. `throw` Non-Error Types & Error Catching (`4.23.50 AM.png`)

```javascript
function getMessage() {
  throw 'Hello world!';
}

function sayHello() {
  try {
    const data = getMessage();
    console.log('worked!', data);
  } catch (e) {
    console.log('an error:', e);
  }
}

sayHello();

```

* **Explanation:** In JavaScript, any expression can be thrown (including primitive strings). When `getMessage()` throws `'Hello world!'`, execution jumps immediately to the `catch (e)` block where `e` receives `'Hello world!'`.
* **Output:** `'an error: Hello world!'`

---

