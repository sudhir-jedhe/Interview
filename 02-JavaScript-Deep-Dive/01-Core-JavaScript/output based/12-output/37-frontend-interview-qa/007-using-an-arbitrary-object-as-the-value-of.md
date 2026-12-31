# Using an arbitrary object as the value of this

### 7. Using an arbitrary object as the value of `this`

1. **`Function.prototype.call(thisArg, arg1, arg2, ...)`**: Invokes immediately with comma-separated arguments.
2. **`Function.prototype.apply(thisArg, [argsArray])`**: Invokes immediately with arguments passed as an array.
3. **`Function.prototype.bind(thisArg, arg1, ...)`**: Returns a new bound function locked permanently to that `this` context for future execution.

```javascript
const user = { name: "Alice" };

function greet(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

greet.call(user, "Hello", "!");          // "Hello, Alice!"
greet.apply(user, ["Hi", "."]);          // "Hi, Alice."
const boundGreet = greet.bind(user);
boundGreet("Hey", "??");                 // "Hey, Alice??"

```

---

