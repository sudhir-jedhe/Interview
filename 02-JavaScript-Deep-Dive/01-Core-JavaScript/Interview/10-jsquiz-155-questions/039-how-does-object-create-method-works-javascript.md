# Question 38. How does Object.create method works JavaScript?

## Question 38. How does Object.create method works JavaScript?

<details><summary><b>Answer</b></summary>

The ECMAScript 5 **Object.create()** method is the easiest way for one object to inherit from another, without invoking a constructor function.

**For instance:**

```javascript
var employee = {
  name: "Nishant",
  displayName: function () {
    console.log(this.name);
  },
};

var emp1 = Object.create(employee);
console.log(emp1.displayName()); // output "Nishant"
```

In the example above, we create a new object `emp1` that inherits from `employee`. In other words `emp1`'s prototype is set to `employee`. After this emp1 is able to access the same properties and method on employee until new properties or method with the same name are defined.

**For instance:** Defining `displayName()` method on `emp1` will not automatically override the employee `displayName`.

```javascript
emp1.displayName = function () {
  console.log("xyz-Anonymous");
};

employee.displayName(); //Nishant
emp1.displayName(); //xyz-Anonymous
```

In addition to this **`Object.create(`)** method also allows to specify a second argument which is an object containing additional properties and methods to add to the new object.

**For example**

```javascript
var emp1 = Object.create(employee, {
  name: {
    value: "John",
  },
});

emp1.displayName(); // "John"
employee.displayName(); // "Nishant"
```

In the example above, `emp1` is created with it's own value for name, so calling **displayName()** method will display `"John"` instead of `"Nishant"`.

Object created in this manner give you full control over newly created object. You are free to add, remove any properties and method you want.

</details>

