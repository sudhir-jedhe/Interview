# Approach 2: Explicit Binding via .bind()

#### Approach 2: Explicit Binding via `.bind()`

```javascript
setTimeout(function() {
  this.seconds++;
}.bind(this), 1000);

```

