# Explain call(), apply(), and bind() with implementation

## **25. Explain call(), apply(), and bind() with implementation**

All three control the `this` value used when invoking a function.

| Method | Arguments            | Execution            |
| ------ | -------------------- | -------------------- |
| call   | Individual arguments | Immediately          |
| apply  | Array-like arguments | Immediately          |
| bind   | Individual arguments | Returns new function |

Example:

```javascript
function introduce(city, country) {
  return `${this.name} from ${city}, ${country}`;
}

const user = { name: "Alex" };

console.log(introduce.call(user, "Pune", "India"));

console.log(introduce.apply(user, ["Pune", "India"]));

const bound = introduce.bind(user, "Pune");

console.log(bound("India"));
```

Conceptual implementations:

```javascript
Function.prototype.myCall = function (context, ...args) {
  const target = context == null ? globalThis : Object(context);

  const key = Symbol("fn");
  target[key] = this;

  try {
    return target[key](...args);
  } finally {
    delete target[key];
  }
};

Function.prototype.myApply = function (context, args = []) {
  if (args == null) {
    args = [];
  }

  return this.myCall(context, ...Array.from(args));
};
```

These are educational approximations. Native behavior has special rules for strict mode, nullish receivers, primitive boxing and constructor calls.

