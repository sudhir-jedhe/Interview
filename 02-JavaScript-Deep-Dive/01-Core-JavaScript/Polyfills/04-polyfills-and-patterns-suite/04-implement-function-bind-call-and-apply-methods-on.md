# Implement Function.bind(), call(), and apply() Methods on the Function Prototype

### 4. **Implement `Function.bind()`, `call()`, and `apply()` Methods on the Function Prototype**

#### `bind` Polyfill

```javascript
if (!Function.prototype.bind) {
  Function.prototype.bind = function(context, ...args) {
    return (...innerArgs) => this.apply(context, [...args, ...innerArgs]);
  };
}
```

#### `call` Polyfill

```javascript
if (!Function.prototype.call) {
  Function.prototype.call = function(context, ...args) {
    context = context || window;
    const uniqueFn = Symbol('fn');
    context[uniqueFn] = this;
    const result = context[uniqueFn](...args);
    delete context[uniqueFn];
    return result;
  };
}
```

#### `apply` Polyfill

```javascript
if (!Function.prototype.apply) {
  Function.prototype.apply = function(context, args) {
    context = context || window;
    const uniqueFn = Symbol('fn');
    context[uniqueFn] = this;
    const result = context[uniqueFn](...args);
    delete context[uniqueFn];
    return result;
  };
}
```

---

