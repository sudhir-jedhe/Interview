# Write a custom bind() method

## **24. Write a custom bind() method**

```javascript
Function.prototype.myBind = function (context, ...args) {
  if (typeof this !== "function") {
    throw new TypeError("Target must be callable");
  }

  const originalFunction = this;

  function boundFunction(...nextArgs) {
    const isConstructor = this instanceof boundFunction;

    return originalFunction.apply(isConstructor ? this : context, [
      ...args,
      ...nextArgs,
    ]);
  }

  if (originalFunction.prototype) {
    boundFunction.prototype = Object.create(originalFunction.prototype);
  }

  return boundFunction;
};

function greet(city, country) {
  console.log(`${this.name} from ${city}, ${country}`);
}

const user = { name: "Alex" };

const boundGreet = greet.myBind(user, "Pune");

boundGreet("India");
```

Output:

```plaintext
Alex from Pune, India
```

This demonstrates partial application and constructor behavior, but it isn't a complete specification-compatible implementation of native `bind()`.

