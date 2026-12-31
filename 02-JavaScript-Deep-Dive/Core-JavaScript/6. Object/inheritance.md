***inheritance.md***

### Object-Oriented Programming (OOP) - Classical vs Prototypal Inheritance

Object-Oriented Programming (OOP) allows us to model real-world entities and their behaviors as objects. Objects encapsulate properties (attributes) and methods (functions). These objects can be structured in hierarchies through **inheritance**, where an object can inherit properties and methods from another object. There are two main paradigms of inheritance in OOP: **classical inheritance** and **prototypal inheritance**.

Let's break down both paradigms, using the example of modeling **pets** (dogs and cats) to illustrate classical and prototypal inheritance.

---

### 1. Classical Inheritance

In **classical inheritance**, we use **classes** as blueprints for creating objects. Classes allow us to define properties and behaviors for objects, and subclasses inherit the properties and behaviors of their parent classes.

#### Example: Classical Inheritance with Pets

Let's model the `Animal`, `Dog`, and `Cat` hierarchy using **classes**:

```javascript
// Base class Animal
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a sound.`);
  }
}

// Dog inherits from Animal
class Dog extends Animal {
  speak() {
    console.log(`${this.name} barks.`);
  }
}

// Cat inherits from Animal
class Cat extends Animal {
  speak() {
    console.log(`${this.name} meows.`);
  }
}

// Create instances of Dog and Cat
const max = new Dog('Max');
max.speak();  // Max barks.

const claire = new Cat('Claire');
claire.speak();  // Claire meows.
```

#### Key Points in Classical Inheritance

- **Classes**: `Animal`, `Dog`, and `Cat` are all classes. A class is a blueprint for creating objects.
- **Inheritance**: `Dog` and `Cat` inherit from `Animal` using the `extends` keyword.
- **Instance Creation**: We create instances using the `new` keyword, such as `const max = new Dog('Max')`.
- **Method Overriding**: The `speak()` method is overridden in `Dog` and `Cat` to give them specific behaviors.
- **Constructor**: The `constructor` method is used to initialize properties of the object, such as `name`.

In classical inheritance:

- The class (`Dog` or `Cat`) is the abstraction, and each instance (`max`, `claire`) is a specific instantiation of that class.
- Inheritance is achieved via **`extends`**, meaning that `Dog` and `Cat` inherit from `Animal`.

---

### 2. Prototypal Inheritance

In **prototypal inheritance**, there are no **classes**. Instead, all objects can inherit directly from other objects. This is done using a prototype chain, where one object serves as a prototype for another.

#### Example: Prototypal Inheritance with Pets

Now, let's model the same hierarchy but using **prototypes** (no classes):

```javascript
// Base object Animal
const animal = {
  speak() {
    console.log(`${this.name} makes a sound.`);
  }
};

// Create Dog object that inherits from Animal
const dog = Object.create(animal);
dog.speak = function() {
  console.log(`${this.name} barks.`);
};

// Create Cat object that inherits from Animal
const cat = Object.create(animal);
cat.speak = function() {
  console.log(`${this.name} meows.`);
};

// Create instances of Dog and Cat
const max = Object.create(dog);
max.name = 'Max';
max.speak();  // Max barks.

const claire = Object.create(cat);
claire.name = 'Claire';
claire.speak();  // Claire meows.
```

#### Key Points in Prototypal Inheritance

- **Objects**: `animal`, `dog`, and `cat` are objects, not classes.
- **Object Creation**: `Object.create()` is used to create new objects that inherit from existing ones. For example, `const dog = Object.create(animal)` makes `dog` inherit from `animal`.
- **Prototype Chain**: When an object (like `max`) tries to access a property or method, it first checks if the property exists on the object itself. If it doesn’t, it looks up the prototype chain to find it (in this case, checking `dog`, then `animal`).
- **Instance Creation**: Instead of using `new`, instances like `max` and `claire` are created by calling `Object.create()`, which links them to their prototypes (`dog` and `cat`, respectively).
- **Method Overriding**: Like in classical inheritance, methods (like `speak()`) can be overridden in the prototype.

In prototypal inheritance:

- **Prototypes** are the main abstraction, and objects can inherit directly from other objects via the prototype chain.
- There is no concept of **classes**, only objects. You create new objects using `Object.create()`.

---

### Comparison of Classical vs. Prototypal Inheritance

| Feature                   | Classical Inheritance                  | Prototypal Inheritance                      |
| ------------------------- | -------------------------------------- | ------------------------------------------- |
| **Main Abstraction**      | Classes (blueprints for objects)       | Objects (prototypes are generalizations)    |
| **Inheritance Mechanism** | `extends` keyword (subclassing)        | `Object.create()` (prototype chain)         |
| **Objects/Instances**     | Created via `new` keyword              | Created via `Object.create()`               |
| **Constructor Function**  | Defines object properties and methods  | No constructors; just objects with methods  |
| **Method Overriding**     | Override methods in subclasses         | Override methods on prototypes or instances |
| **Inheritance Chain**     | Single inheritance (from parent class) | Prototype chain (objects linked together)   |

### Key Differences

- **Classical inheritance** is more formalized, requiring a class definition and subclassing with `extends`.
- **Prototypal inheritance** is more flexible, with objects inheriting directly from other objects, creating a dynamic prototype chain.

---

### Benefits and Use Cases

- **Classical inheritance** is often easier to understand and is closer to how many other programming languages model object-oriented programming. It’s more suitable when you need strict structures and well-defined relationships between objects.
  
- **Prototypal inheritance** is more flexible and dynamic, as it allows objects to inherit from other objects without the need for formal class definitions. It fits well in JavaScript, where flexibility and the ability to mix and match behavior is a powerful feature.

---

### Conclusion

Both paradigms serve the same purpose of modeling the relationship between different entities (like pets), but they do so in different ways. **Classical inheritance** uses classes and subclasses to define relationships, while **prototypal inheritance** relies on objects and prototype chains. Understanding both paradigms is important, as JavaScript uses prototypal inheritance, and certain situations may benefit from one approach over the other.

# **JavaScript Inheritance – Senior Developer Interview Notes**

Your explanation is well structured, and both examples demonstrate inheritance correctly. However, there are a few important technical corrections that will make these notes more accurate for a senior JavaScript interview.

## **1. Important correction: JavaScript classes use prototypal inheritance**

The biggest misconception is that JavaScript has two completely separate inheritance mechanisms.

**JavaScript class inheritance is built on top of prototypal inheritance.**

The `class`, `extends`, and `super` syntax provides a cleaner, more familiar way to work with JavaScript's prototype system. JavaScript does not implement classical inheritance in exactly the same way as languages such as Java or C++.

For example:

```javascript
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a sound.`);
  }
}

class Dog extends Animal {
  speak() {
    console.log(`${this.name} barks.`);
  }
}

const max = new Dog("Max");

console.log(Object.getPrototypeOf(max) === Dog.prototype);
// true

console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
// true
```

The prototype chain is:

**max**

Instance object

[[Prototype]]

**Dog.prototype**

Contains Dog's speak() method

[[Prototype]]

**Animal.prototype**

Contains inherited Animal methods

**Object.prototype → null**

`max.speak()` finds the method on `Dog.prototype` first, so the `Animal.prototype.speak()` method is overridden.

## **2. Important correction:&#x20;**`Object.create()`**&#x20;does not create a class**

Your prototypal example is correct. Here is a slightly cleaner version:

```javascript
const animal = {
  speak() {
    console.log(`${this.name} makes a sound.`);
  }
};

const dog = Object.create(animal);

dog.speak = function () {
  console.log(`${this.name} barks.`);
};

const max = Object.create(dog);
max.name = "Max";

max.speak(); // Max barks.
```

Notice:

```javascript
console.log(Object.getPrototypeOf(max) === dog);
// true

console.log(Object.getPrototypeOf(dog) === animal);
// true
```

There is no class declaration here. Objects inherit directly from other objects.

Also, `Object.create()` is not the only way to establish a prototype relationship. Constructor functions and class syntax also establish prototype chains.

## **3. Constructor functions: the missing middle concept**

Before ES6 class syntax, JavaScript developers commonly used constructor functions.

```javascript
function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function () {
  console.log(`${this.name} makes a sound.`);
};

function Dog(name) {
  Animal.call(this, name);
}

// Establish prototype inheritance
Dog.prototype = Object.create(Animal.prototype);

// Restore constructor reference
Dog.prototype.constructor = Dog;

Dog.prototype.speak = function () {
  console.log(`${this.name} barks.`);
};

const max = new Dog("Max");

max.speak(); // Max barks.
```

Understand these three concepts:

| Code                              | Purpose                            |
| --------------------------------- | ---------------------------------- |
| `Animal.call(this, name)`         | Initializes instance properties    |
| `Object.create(Animal.prototype)` | Establishes prototype inheritance  |
| `Dog.prototype.constructor = Dog` | Restores the constructor reference |

This is a common senior JavaScript interview topic.

## **4. Comparison: corrected version**

| Feature               | ES6 class syntax           | Direct prototypal inheritance    |
| --------------------- | -------------------------- | -------------------------------- |
| Main abstraction      | Class syntax               | Objects                          |
| Inheritance           | `extends`                  | Prototype links                  |
| Object creation       | `new`                      | Often `Object.create()`          |
| Method storage        | Usually on class prototype | On prototype objects             |
| Method overriding     | Supported                  | Supported                        |
| Inheritance mechanism | Prototype chain            | Prototype chain                  |
| Constructor           | Class constructor          | Optional initialization function |

**Important:** JavaScript classes are not classical inheritance in the traditional language-design sense. They are syntax built around JavaScript's prototype-based object model.

## **5. Senior interview questions and answers**

**Q1. Is JavaScript a class-based or prototype-based language?**

JavaScript is prototype-based. ES6 classes provide class syntax, but inheritance still works through prototype chains.

**Q2. What is the difference between&#x20;**`__proto__`**&#x20;and&#x20;**`prototype`**?**

- `prototype` is a property on constructor functions and classes. It becomes the prototype of instances created using `new`.
- `__proto__` is a legacy accessor that exposes an object's internal prototype.
- Prefer `Object.getPrototypeOf()` and `Object.setPrototypeOf()` for inspecting and changing prototype relationships.

**Q3. What is the difference between&#x20;**`Object.create()`**&#x20;and&#x20;**`new`**?**

```javascript
const animal = {
  speak() {
    console.log("Animal speaks");
  }
};

const first = Object.create(animal);
```

`Object.create(animal)` creates an object whose prototype is `animal`. It does not invoke an `Animal` constructor.

By contrast, `new Animal()` invokes the constructor and creates an object linked to `Animal.prototype`.

**Q4. What happens when a property is not found on an object?**

JavaScript searches the prototype chain until it finds the property or reaches `null`.

**Q5. Can we achieve multiple inheritance in JavaScript?**

JavaScript classes support only one direct superclass through `extends`.

However, you can combine behaviors using composition, mixins, or delegation.

Example using composition:

```javascript
const canWalk = {
  walk() {
    console.log(`${this.name} is walking`);
  }
};

const canEat = {
  eat() {
    console.log(`${this.name} is eating`);
  }
};

const dog = {
  name: "Max",
  ...canWalk,
  ...canEat
};

dog.walk();
dog.eat();
```

This copies methods onto `dog`; it does not establish multiple prototype inheritance.

## **6. What to remember for interviews**

1. JavaScript uses prototypal inheritance.
2. ES6 classes are syntactic sugar over prototype-based inheritance.
3. `extends` establishes a prototype chain between class prototypes.
4. `Object.create()` creates an object with a specified prototype.
5. `super()` invokes the parent constructor in a derived class.
6. Method lookup follows the prototype chain.
7. Composition and mixins can combine behavior without deep inheritance hierarchies.

**Senior-level takeaway:** Don't explain classical and prototypal inheritance as two independent JavaScript mechanisms. Explain that JavaScript's underlying mechanism is prototypal inheritance, while ES6 classes provide a class-oriented syntax over that mechanism.

## **JavaScript Inheritance – Interview Quick Revision**

Here is a practical explanation of each point with code examples.

### **1. JavaScript uses prototypal inheritance**

Objects can inherit properties and methods from other objects through the prototype chain.

```javascript
const animal = {
  eat() {
    console.log("Eating...");
  }
};

const dog = Object.create(animal);

dog.bark = () => console.log("Barking...");

dog.eat();  // Eating...
dog.bark(); // Barking...
```

### **2. ES6 classes are syntactic sugar over prototype-based inheritance**

Classes provide cleaner syntax, but JavaScript still uses prototypes internally.

```javascript
class Animal {
  eat() {
    console.log("Eating...");
  }
}

class Dog extends Animal {}

const dog = new Dog();

dog.eat(); // Eating...

console.log(Object.getPrototypeOf(dog) === Dog.prototype);
// true
```

### **3.&#x20;**`extends`**&#x20;establishes a prototype chain between class prototypes**

`extends` establishes two prototype relationships:

```javascript
class Animal {}

class Dog extends Animal {}

const dog = new Dog();

console.log(Object.getPrototypeOf(dog) === Dog.prototype);
// true

console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
// true
```

- Instance → `Dog.prototype`
- `Dog.prototype` → `Animal.prototype`

### **4.&#x20;**`Object.create()`**&#x20;creates an object with a specified prototype**

```javascript
const person = {
  greet() {
    console.log(`Hello, ${this.name}`);
  }
};

const employee = Object.create(person);

employee.name = "John";

employee.greet(); // Hello, John
```

`employee` inherits `greet()` from `person`.

### **5.&#x20;**`super()`**&#x20;invokes the parent constructor in a derived class**

Use `super()` to call the parent constructor before accessing `this` in a derived class constructor.

```javascript
class Animal {
  constructor(name) {
    this.name = name;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }
}

const dog = new Dog("Max", "Labrador");

console.log(dog.name);  // Max
console.log(dog.breed); // Labrador
```

You can also use `super.method()` to call a parent class method.

### **6. Method lookup follows the prototype chain**

JavaScript searches for a property in this order:

1. Object's own properties.
2. Its immediate prototype.
3. The next prototype.
4. Continues until it finds the property or reaches `null`.

```javascript
const animal = {
  speak() {
    console.log("Animal speaks");
  }
};

const dog = Object.create(animal);

dog.speak = function () {
  console.log("Dog barks");
};

dog.speak(); // Dog barks

delete dog.speak;

dog.speak(); // Animal speaks
```

### **7. Composition and mixins combine behavior without deep inheritance hierarchies**

Instead of creating a long inheritance chain, we can combine independent behaviors.

```javascript
const canWalk = {
  walk() {
    console.log(`${this.name} is walking`);
  }
};

const canEat = {
  eat() {
    console.log(`${this.name} is eating`);
  }
};

class Dog {
  constructor(name) {
    this.name = name;
  }
}

Object.assign(Dog.prototype, canWalk, canEat);

const dog = new Dog("Max");

dog.walk(); // Max is walking
dog.eat();  // Max is eating
```

Here, `Object.assign()` copies methods onto `Dog.prototype`. This is a simple mixin approach.

## **Senior interview revision table**

| Concept                | Remember                                  |
| ---------------------- | ----------------------------------------- |
| Prototypal inheritance | Objects inherit from objects              |
| ES6 classes            | Syntax over prototypes                    |
| `extends`              | Establishes inheritance                   |
| `Object.create()`      | Creates an object with a chosen prototype |
| `super()`              | Calls parent constructor                  |
| Prototype chain        | Controls property lookup                  |
| Composition            | Combines independent behaviors            |
| Mixins                 | Reuses behavior across objects/classes    |

**Interview tip:** Be ready to explain the difference between `Dog.prototype`, `dog.__proto__`, and `Object.getPrototypeOf(dog)`. They are closely related but refer to different things.
