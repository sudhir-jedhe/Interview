# Solution 1: Arrow function

### **Solution 1: Arrow function**

```js
const timer = {
  seconds: 0,

  start() {
    setInterval(() => {
      this.seconds++;
      console.log(this.seconds);
    }, 1000);
  }
};

timer.start();
```

The arrow function captures `this` from `start()`, where `this` refers to `timer`.

