# What is the Prototype Design Pattern in JavaScript?

## **What is the Prototype Design Pattern in JavaScript?**

The **Prototype Design Pattern** is a creational design pattern in which new objects are created by cloning an existing object (prototype) instead of creating them from scratch.

It is useful when multiple objects need similar properties and behavior.

### **1. Simple JavaScript example**

```javascript
const userPrototype = {
  greet() {
    console.log(`Hello, ${this.name}`);
  }
};

// Create objects using the existing prototype
const user1 = Object.create(userPrototype);
user1.name = "Sudhir";

const user2 = Object.create(userPrototype);
user2.name = "Rahul";

user1.greet(); // Hello, Sudhir
user2.greet(); // Hello, Rahul
```

**How does it work?**

1. `userPrototype` contains a reusable method.
2. `Object.create()` creates a new object whose prototype is `userPrototype`.
3. Both objects can access `greet()` through the prototype chain.
4. The method is shared rather than duplicated on each object.

### **2. Real-world example: Employee management system**

Imagine an application where you create thousands of employee objects.

Each employee has:

- Name
- Department
- Role
- A common method to display employee details.

```javascript
const employeePrototype = {
  displayDetails() {
    return `${this.name} works in ${this.department}`;
  }
};

function createEmployee(name, department) {
  const employee = Object.create(employeePrototype);

  employee.name = name;
  employee.department = department;

  return employee;
}

const emp1 = createEmployee("John", "IT");
const emp2 = createEmployee("David", "Finance");

console.log(emp1.displayDetails());
console.log(emp2.displayDetails());
```

Output:

```plaintext
John works in IT
David works in Finance
```

Both employee objects share the same `displayDetails()` method.

### **3. Prototype pattern using a class**

You can also implement the pattern using a JavaScript class and its prototype methods.

```javascript
class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  displayDetails() {
    return `${this.name} - ${this.department}`;
  }
}

const emp1 = new Employee("John", "IT");
const emp2 = new Employee("David", "Finance");

console.log(emp1.displayDetails());
console.log(emp2.displayDetails());

console.log(
  emp1.displayDetails === emp2.displayDetails
); // true
```

JavaScript stores class methods on `Employee.prototype`, so instances share those methods.

### **4. Prototype Pattern vs Factory Pattern**

| Feature   | Prototype Pattern                         | Factory Pattern                           |
| --------- | ----------------------------------------- | ----------------------------------------- |
| Main idea | Create objects from an existing prototype | Create objects through a factory function |
| Focus     | Reuse or clone existing object structure  | Encapsulate object creation               |
| Creation  | `Object.create()` or cloning              | Factory function or class                 |
| Use case  | Similar objects with shared behavior      | Different object types based on input     |

### **5. Advantages**

- Reduces duplication of shared methods.
- Supports object reuse.
- Can create objects dynamically.
- Useful when object initialization is expensive and cloning is appropriate.

**Important:** JavaScript's prototype inheritance is a language feature. The Prototype Design Pattern is a broader object-creation approach. They are related, but not exactly the same concept.

### **6. Interview-ready answer**

"The Prototype Design Pattern is a creational design pattern that creates new objects by reusing or cloning an existing object. In JavaScript, we can implement it using `Object.create()` or prototype-based inheritance. It helps share common properties and methods between objects and reduces unnecessary duplication."

### **Quick interview quiz**

**1. Which method directly creates an object with a specified prototype?**

Object.assign()

Object.create()

Object.freeze()

Incorrect

**2. Where are JavaScript class methods generally stored?**

On every instance

On the class prototype

In the constructor

Correct

**3. What is the main benefit of the Prototype Pattern?**

Sharing and reusing object structure/behavior

Making every property private

Avoiding all object creation

Incorrect

Submit answers

**Score: 1/3**
