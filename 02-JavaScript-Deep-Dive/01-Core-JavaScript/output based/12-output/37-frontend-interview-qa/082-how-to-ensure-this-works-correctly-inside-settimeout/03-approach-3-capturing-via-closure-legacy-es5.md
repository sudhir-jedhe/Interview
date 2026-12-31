# Approach 3: Capturing via Closure (Legacy ES5)

#### Approach 3: Capturing via Closure (Legacy ES5)

```javascript
var self = this;
setTimeout(function() {
  self.seconds++;
}, 1000);

```

---

