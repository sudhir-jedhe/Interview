# Why does bind change function context?

## **15. Why does bind change function context?**

`bind()` creates a new function with a predetermined `this` value and optionally prefilled arguments.

```javascript
const user = {
  name: "React",
};

function greet() {
  console.log(this.name);
}

const boundGreet = greet.bind(user);

boundGreet(); // React
```

Unlike `call()` and `apply()`, `bind()` doesn't execute the function immediately.

It returns a new function.

