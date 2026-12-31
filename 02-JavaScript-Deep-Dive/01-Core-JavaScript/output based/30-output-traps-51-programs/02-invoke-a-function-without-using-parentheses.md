# Invoke a Function Without Using Parentheses () (10.49.42 PM.png)

### 2. Invoke a Function Without Using Parentheses `()` (`10.49.42 PM.png`)

Here are **3 ways** to execute `obj.show` without using `()`:

```javascript
// Way 1: Tagged Template Literal
obj.show``;

// Way 2: 'new' Operator
new obj.show(); // or new obj.show

// Way 3: Getter Property
Object.defineProperty(obj, 'run', { get: obj.show });
obj.run;

```

---

