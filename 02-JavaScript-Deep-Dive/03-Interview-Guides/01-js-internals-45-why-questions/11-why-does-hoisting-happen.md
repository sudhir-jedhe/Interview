# Why does hoisting happen?

## **11. Why does hoisting happen?**

JavaScript creates execution environments before executing code.

During environment creation, declarations are registered.

```javascript
console.log(name);

var name = "React";
```

Output:

```plaintext
undefined
```

Conceptually:

```javascript
var name;

console.log(name);

name = "React";
```

Function declarations are also available before their textual position:

```javascript
sayHello();

function sayHello() {
  console.log("Hello");
}
```

This is a result of declaration instantiation, not literal source-code movement.

