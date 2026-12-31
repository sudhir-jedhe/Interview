# What would be the output of following code ?

### 1. What would be the output of following code ?

```javascript
function Person(name, age) {
  this.name = name || "John";
  this.age = age || 24;
  this.displayName = function () {
    console.log(this.name);
  };
}

Person.name = "John";
Person.displayName = function () {
  console.log(this.name);
};

var person1 = new Person("John");
person1.displayName();
Person.displayName();
```

1. John Person
2. John John
3. John undefined
4. John John

> **Answer:**

1. John Person

## Scopes

