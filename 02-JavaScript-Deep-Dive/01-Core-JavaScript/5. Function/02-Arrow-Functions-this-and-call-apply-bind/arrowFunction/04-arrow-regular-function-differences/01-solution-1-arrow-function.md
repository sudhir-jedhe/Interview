# Solution 1: Arrow function

### **Solution 1: Arrow function**

```javascript
const user = {
  name: "Sudhir",

  greet: function () {
    setTimeout(() => {
      console.log(this.name);
    }, 1000);
  }
};

user.greet();
```

Output:

```plaintext
Sudhir
```

The arrow function inherits `this` from `greet()`.

