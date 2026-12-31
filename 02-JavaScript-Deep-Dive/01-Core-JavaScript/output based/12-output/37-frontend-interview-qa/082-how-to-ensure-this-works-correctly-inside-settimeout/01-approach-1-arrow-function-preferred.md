# Approach 1: Arrow Function (Preferred)

#### Approach 1: Arrow Function (Preferred)

Arrow functions do not bind their own `this`; they capture `this` lexically from their enclosing scope:

```javascript
class Timer {
  constructor() {
    this.seconds = 0;
  }
  start() {
    setTimeout(() => {
      this.seconds++;
      console.log(this.seconds);
    }, 1000);
  }
}

```

