# Object Literal Comparison by Reference (4.25.06 AM.png)

### 1. Object Literal Comparison by Reference (`4.25.06 AM.png`)

```javascript
function checkAge(data) {
  if (data === { age: 18 }) {
    console.log("You are an adult!");
  } else if (data == { age: 18 }) {
    console.log("You are still an adult.");
  } else {
    console.log(`Hmm.. No Age`);
  }
}

checkAge({ age: 18 });

```

* **Explanation:** Objects in JavaScript are compared by memory reference, never by structural equality. The argument `{ age: 18 }` and the inline object literal `{ age: 18 }` reside at different memory addresses. Both `===` and `==` evaluate to `false`.
* **Output:** `"Hmm.. No Age"`

---

