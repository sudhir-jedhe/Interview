# What would be the output of following code ?

### 5. What would be the output of following code ?

```javascript
var obj = {
  message: "Hello",
  innerMessage: function () {
    var self = this;
    (function () {
      console.log(self.message);
    })();
  },
};
console.log(obj.innerMessage());
```

1. Type Error
2. 'Hello'
3. undefined
4. ReferenceError: self.message is not defined

> **Answer:**

1. 'Hello'

