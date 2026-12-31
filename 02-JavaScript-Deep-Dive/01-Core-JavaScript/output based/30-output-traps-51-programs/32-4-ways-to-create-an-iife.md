# 4 Ways to Create an IIFE (10.51.43 PM.png)

### 3. 4 Ways to Create an IIFE (`10.51.43 PM.png`)

```javascript
// Way 1: Standard Parentheses wrapper
(function () { console.log('IIFE 1'); })();

// Way 2: Crockford's form
(function () { console.log('IIFE 2'); }());

// Way 3: Unary Plus / Exclamation operator
!function () { console.log('IIFE 3'); }();
+function () { console.log('IIFE 4'); }();

// Way 4: Arrow function IIFE
(() => { console.log('IIFE 5'); })();

```

---

