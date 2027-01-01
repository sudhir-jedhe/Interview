# JavaScript Proxy: A Detailed Explanation and Practical Use Cases

### **JavaScript Proxy: A Detailed Explanation and Practical Use Cases**

The **Proxy** in JavaScript is an object that wraps another object (the target), intercepting and customizing the operations performed on the target object. It provides a mechanism to define how certain fundamental operations (like property access, modification, and deletion) are handled. This is useful when you want to add custom behavior, such as validation, logging, or any other logic, around object operations.

The **Proxy** design pattern works similarly to the Proxy pattern in software engineering, where an intermediary object controls access to another object. In the case of JavaScript, this pattern allows us to intercept operations like reading, writing, and deleting properties, as well as method invocations.

### **Syntax of Proxy**

A Proxy is created using the `Proxy` constructor, which takes two arguments:

- **Target**: The original object that the proxy will wrap around.
- **Handler**: An object that defines the traps, or methods, which intercept operations on the target object.

```javascript
const proxy = new Proxy(target, handler);
```

#### Example

```javascript
const person = {
  name: "Prashant",
  age: 28,
  gender: "male"
};

const handler = {
  get(target, prop) {
    console.log(`Accessing the property: ${prop}`);
    return prop in target ? target[prop] : undefined;
  },
  set(target, prop, value) {
    console.log(`Setting the property: ${prop} to ${value}`);
    target[prop] = value;
    return true; // Required to indicate that the set operation was successful
  }
};

const proxiedPerson = new Proxy(person, handler);

console.log(proxiedPerson.name); // Logs: Accessing the property: name -> "Prashant"
proxiedPerson.age = 30; // Logs: Setting the property: age to 30
```

### **Common Proxy Traps**

1. **get(target, prop, receiver)** - Intercepts property access (`target[prop]`).
2. **set(target, prop, value, receiver)** - Intercepts property assignments (`target[prop] = value`).
3. **has(target, prop)** - Intercepts the `in` operator (`prop in target`).
4. **apply(target, thisArg, argumentsList)** - Intercepts function calls (`target(...args)`).
5. **construct(target, args, newTarget)** - Intercepts `new` keyword (`new target(...args)`).
6. **deleteProperty(target, prop)** - Intercepts `delete` operator (`delete target[prop]`).
7. **getOwnPropertyDescriptor(target, prop)** - Intercepts `Object.getOwnPropertyDescriptor`.
8. **ownKeys(target)** - Intercepts `Object.getOwnPropertyNames` and `Object.getOwnPropertySymbols`.
9. **getPrototypeOf(target)** - Intercepts `Object.getPrototypeOf`.
10. **setPrototypeOf(target, prototype)** - Intercepts `Object.setPrototypeOf`.
11. **isExtensible(target)** - Intercepts `Object.isExtensible`.
12. **preventExtensions(target)** - Intercepts `Object.preventExtensions`.

### **Basic Examples of Proxy Usage**

#### **Intercepting Property Access (get trap)**

```javascript
const person = { name: 'John', age: 30 };
const handler = {
  get(target, prop) {
    if (prop in target) {
      return target[prop];
    } else {
      return `Property ${prop} not found`;
    }
  }
};

const proxy = new Proxy(person, handler);

console.log(proxy.name); // "John"
console.log(proxy.age); // 30
console.log(proxy.address); // "Property address not found"
```

#### **Intercepting Property Assignment (set trap)**

```javascript
const person = { name: 'John', age: 30 };
const handler = {
  set(target, prop, value) {
    if (prop === 'age' && (value < 18 || value > 120)) {
      console.log("Age must be between 18 and 120.");
      return false; // Deny the assignment
    }
    target[prop] = value;
    return true; // Successfully set the property
  }
};

const proxy = new Proxy(person, handler);

proxy.age = 25; // Successfully sets the age
console.log(proxy.age); // 25

proxy.age = 15; // Logs: Age must be between 18 and 120.
console.log(proxy.age); // 25 (Age was not updated)
```

### **Chaining Method Calls with Proxy**

In some cases, you might want to chain methods together. This is possible using proxies by returning the proxy object itself.

#### **Example: Chaining Style Methods**

```javascript
const styles = {};
const handler = {
  get(target, prop) {
    return (value) => {
      if (value !== undefined) {
        target[prop] = value;
        return new Proxy(target, handler); // Return the proxy to continue chaining
      }
      return target[prop]; // Return the current value if no argument is passed
    };
  }
};

const proxiedStyles = new Proxy(styles, handler);

proxiedStyles.color('#101010').background('#fefefe').margin('4px 8px');

console.log(proxiedStyles.color()); // '#101010'
console.log(proxiedStyles.background()); // '#fefefe'
console.log(proxiedStyles.margin()); // '4px 8px'
```

### **Using Proxy for Validation and Constraints**

One common use of proxies is to enforce constraints or validations on the properties of an object.

#### **Example: Validating Age Property**

```javascript
const person = {
  name: "Prashant",
  age: 28,
  gender: "male",
};

const handler = {
  set(obj, prop, value) {
    if (prop === "age" && (value < 18 || value > 50)) {
      console.log("Age should be between 18 and 50");
      return false; // Reject the assignment
    } else {
      obj[prop] = value;
      return true;
    }
  },
  get(obj, prop) {
    if (prop === "gender") {
      console.log("Gender is a write-only property and cannot be accessed.");
    } else {
      return obj[prop];
    }
  }
};

const proxiedPerson = new Proxy(person, handler);

console.log(proxiedPerson.gender); // "Gender is a write-only property and cannot be accessed."
proxiedPerson.age = 16; // Logs: "Age should be between 18 and 50"
console.log(proxiedPerson.age); // 28
```

### **Using `Reflect` with Proxy**

The `Reflect` API is an inbuilt JavaScript object that allows you to perform fundamental operations on objects (such as `get`, `set`, etc.) in a standardized way. It is often used with proxies to avoid code repetition, providing a more concise way to delegate default behavior.

#### **Example: Using Reflect with Proxy**

```javascript
const person = {
  name: "Prashant",
  age: 28,
  gender: "male"
};

const proxiedPerson = new Proxy(person, {
  get(obj, prop) {
    if (prop === "gender") {
      console.log("Gender is a write-only property and cannot be accessed.");
      return undefined;
    }
    return Reflect.get(obj, prop);
  },
  set(obj, prop, value) {
    if (prop === "age") {
      if (value < 18 || value > 50) {
        console.log("Age should be between 18 and 50");
        return false; // Deny the assignment
      }
      return Reflect.set(obj, prop, value);
    }
    return Reflect.set(obj, prop, value);
  }
});

console.log(proxiedPerson.gender); // "Gender is a write-only property and cannot be accessed."
proxiedPerson.age = 17; // Logs: "Age should be between 18 and 50"
console.log(proxiedPerson.age); // 28
```

### **Conclusion**

The **Proxy** object in JavaScript is a powerful feature introduced in ES6 that enables you to intercept and customize fundamental operations on objects. Whether you're using it for validation, logging, method chaining, or dynamic property handling, proxies provide a flexible and efficient way to extend the behavior of objects.

- **Common use cases**: Input validation, logging changes, method chaining, and object extensions.
- **Best practices**: Use proxies for things that need interception or special handling. Be mindful that proxies can add overhead and complexity, so use them wisely.

By combining proxies with **Reflect**, you can simplify your code and ensure that you only intercept operations when needed, while still preserving the default behavior.
