# Arrow Functions and this in Object Literals (4.19.32 AM.png)

### 7. Arrow Functions and `this` in Object Literals (`4.19.32 AM.png`)

```javascript
const user = {
  email: "abc@domain.com",
  updateEmail: email => {
    this.email = email;
  }
};

user.updateEmail("latest@email.in");
console.log(user.email);

```

* **The Bug:** Arrow functions inherit `this` from the outer lexical scope (which is `window` / module scope, not `user`). `this.email = email` attaches `email` to the global object, leaving `user.email` unchanged.
* **Output:** `"abc@domain.com"`

---

