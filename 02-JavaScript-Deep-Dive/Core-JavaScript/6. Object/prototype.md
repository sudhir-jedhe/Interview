***prototype.md***

### Overview

The code provided demonstrates the use of **prototypal inheritance**, **mixins**, and **polymorphism** in JavaScript. Let's break it down step by step to understand the concepts and how they are implemented.

### Key Concepts

1. **Prototypal Inheritance**:
   JavaScript uses prototypal inheritance where objects can inherit properties and methods from other objects. The `prototype` property is used to establish this inheritance relationship.

2. **Constructor Functions**:
   Constructor functions like `Animal`, `Cat`, and `Dog` are used to create objects, and the `new` keyword creates an instance of these functions.

3. **Mixins**:
   Mixins are a way to add behavior (methods) from one object into another. This is done using `Object.assign()`.

4. **Polymorphism**:
   Polymorphism allows different objects (even if they share a common ancestor) to have different behaviors. In your code, different `sound` methods are defined for different animals (e.g., `Cat.prototype.sound` and `Dog.prototype.sound`), which demonstrates polymorphism.

---

### Code Walkthrough

```javascript
// Function to extend child class with parent prototype
function extend(child, parent) {
  child.prototype = Object.create(parent.prototype);
  child.prototype.constructor = child;
}

// Parent class: Animal
function Animal(breed) {
  this.breed = breed;
}

Animal.prototype.sound = function () {
  console.log("Sound");
};

// Mixin for pet behavior
let petAnimal = {
  pet() {
    console.log("pet Animal");
  },
};

// Child class: Cat
function Cat(legs, breed) {
  Animal.call(this, breed); // Call parent constructor (Animal)
  this.legs = legs; // Set own property 'legs'
}

// Extend Cat prototype with Animal prototype
extend(Cat, Animal);

// Override sound method (polymorphism)
Cat.prototype.sound = function () {
  console.log("Meow Meow");
};

// Apply mixin to Cat
Object.assign(Cat.prototype, petAnimal);

let cat = new Cat(4, "abc");
console.log(cat); // Cat { breed: 'abc', legs: 4 }
console.log(cat.pet()); // 'pet Animal'

// Child class: Dog
function Dog(legs, breed) {
  Animal.call(this, breed); // Call parent constructor (Animal)
  this.legs = legs; // Set own property 'legs'
}

// Extend Dog prototype with Animal prototype
extend(Dog, Animal);

// Override sound method (polymorphism)
Dog.prototype.sound = function () {
  console.log("Bhow Bhow");
};

// Apply mixin to Dog
Object.assign(Dog.prototype, petAnimal);

let dog = new Dog(4, "lab");
console.log(dog); // Dog { breed: 'lab', legs: 4 }
console.log(dog.pet()); // 'pet Animal'

// Child class: Lion
function Lion() {}

// Extend Lion prototype with Animal prototype
extend(Lion, Animal);

let lion = new Lion();
console.log(lion); // Lion { breed: undefined }
```

### Detailed Explanation

#### 1. **Extend Function**

The `extend` function establishes prototypal inheritance between a **child class** and a **parent class**. It does this by setting the child class's prototype to an object that inherits from the parent's prototype, and then ensures that the `constructor` property of the child points to the child class.

```javascript
function extend(child, parent) {
  child.prototype = Object.create(parent.prototype);
  child.prototype.constructor = child;
}
```

This function is used to set up inheritance for `Cat`, `Dog`, and `Lion` from the `Animal` class.

#### 2. **Animal Class**

The `Animal` class is a constructor function that sets a `breed` property. It also has a `sound` method defined on its prototype, which is inherited by all instances of `Animal` and its subclasses.

```javascript
function Animal(breed) {
  this.breed = breed;
}

Animal.prototype.sound = function () {
  console.log("Sound");
};
```

#### 3. **Cat Class**

The `Cat` class inherits from `Animal`. In the constructor, `Animal.call(this, breed)` is used to invoke the parent constructor, setting the `breed` property. It also has a unique property, `legs`, and overrides the `sound` method to demonstrate **polymorphism** (the `sound` method behaves differently in `Cat` compared to `Animal`).

```javascript
function Cat(legs, breed) {
  Animal.call(this, breed);
  this.legs = legs;
}

extend(Cat, Animal);

Cat.prototype.sound = function () {
  console.log("Meow Meow");
};
```

A **mixin** (`petAnimal`) is applied to the `Cat` prototype using `Object.assign()`. This adds the `pet()` method to the `Cat` instances.

```javascript
Object.assign(Cat.prototype, petAnimal);
```

The `cat` instance is then created:

```javascript
let cat = new Cat(4, "abc");
console.log(cat);
console.log(cat.pet()); // "pet Animal"
```

#### 4. **Dog Class**

Similarly, the `Dog` class also inherits from `Animal`, sets its own properties, overrides the `sound` method, and applies the mixin for the `pet` behavior.

```javascript
function Dog(legs, breed) {
  Animal.call(this, breed);
  this.legs = legs;
}

extend(Dog, Animal);

Dog.prototype.sound = function () {
  console.log("Bhow Bhow");
};

Object.assign(Dog.prototype, petAnimal);
```

The `dog` instance is created:

```javascript
let dog = new Dog(4, "lab");
console.log(dog);
console.log(dog.pet()); // "pet Animal"
```

#### 5. **Lion Class**

Finally, the `Lion` class inherits from `Animal`. However, it doesn't define its own properties or methods and doesn't override the `sound` method. The `lion` instance is created:

```javascript
function Lion() {}

extend(Lion, Animal);
let lion = new Lion();
console.log(lion); // Lion { breed: undefined }
```

Since the `Lion` class doesn’t explicitly define its own constructor, the `breed` property is `undefined`.

---

### Key Concepts Demonstrated

1. **Prototypal Inheritance**:
   - `Cat`, `Dog`, and `Lion` inherit from `Animal`.
   - The `extend` function sets up inheritance correctly by linking prototypes.

2. **Polymorphism**:
   - `sound` is overridden in both `Cat` and `Dog` classes to demonstrate different behaviors.
   - Each subclass (`Cat`, `Dog`) has its own version of `sound`, showing how polymorphism allows different behaviors for the same method name.

3. **Mixins**:
   - The `pet()` method is added to both `Cat` and `Dog` via `Object.assign()`. This is an example of a mixin, which allows you to add shared functionality to multiple classes.

4. **Prototype Chain**:
   - The `__proto__` property is implicit here as all subclasses share the `sound` method from the `Animal` prototype. The `__proto__` of each instance links it to the respective class prototype and eventually to `Animal.prototype`.

---

### Conclusion

This code shows how to set up inheritance, override methods (polymorphism), and add shared functionality (mixins) using JavaScript's prototypal inheritance mechanism. By using the `extend` function, you establish a robust inheritance chain, and by applying `Object.assign()`, you can inject reusable functionality across different classes.

# **JavaScript Prototypal Inheritance, Mixins and Polymorphism**

Your `prototype.md` example demonstrates three important JavaScript concepts:

1. **Prototypal inheritance** – `Cat`, `Dog`, and `Lion` inherit from `Animal`.
2. **Mixins** – `petAnimal` adds reusable behavior to `Cat` and `Dog`.
3. **Polymorphism** – `Cat` and `Dog` provide different implementations of `sound()`.

The overall approach is correct. However, there are a few important details and interview-level corrections worth understanding.

## **1. How the prototype chain works**

When you execute:

```javascript
function extend(child, parent) {
  child.prototype = Object.create(parent.prototype);
  child.prototype.constructor = child;
}
```

This statement:

```javascript
child.prototype = Object.create(parent.prototype);
```

creates a new prototype object whose internal prototype points to `parent.prototype`.

For example:

```javascript
extend(Cat, Animal);
```

creates this relationship:

**cat instance**

Own properties: breed, legs

[[Prototype]]

**Cat.prototype**

sound(), pet(), constructor

[[Prototype]]

**Animal.prototype**

sound()

[[Prototype]]

**Object.prototype**

null

JavaScript searches for a property in this order:

1. Instance's own properties.
2. `Cat.prototype`.
3. `Animal.prototype`.
4. `Object.prototype`.
5. `null` – property not found.

## **2. Why do we use&#x20;**`Animal.call(this, breed)`**?**

```javascript
function Cat(legs, breed) {
  Animal.call(this, breed);
  this.legs = legs;
}
```

There are two separate inheritance operations here.

| Code                              | Purpose                         |
| --------------------------------- | ------------------------------- |
| `Object.create(Animal.prototype)` | Inherits methods                |
| `Animal.call(this, breed)`        | Initializes instance properties |

For example:

```javascript
const cat = new Cat(4, "abc");

console.log(cat.breed); // abc
console.log(cat.legs);  // 4
```

**Important interview point:** Setting up the prototype chain does not automatically execute the parent constructor. That's why `Animal.call()` is needed.

## **3. How polymorphism works**

Your example overrides the same method in different constructors.

```javascript
Animal.prototype.sound = function () {
  console.log("Sound");
};

Cat.prototype.sound = function () {
  console.log("Meow Meow");
};

Dog.prototype.sound = function () {
  console.log("Bhow Bhow");
};
```

Now:

```javascript
const animals = [
  new Cat(4, "abc"),
  new Dog(4, "lab"),
  new Lion(),
];

animals.forEach((animal) => animal.sound());
```

Output:

```plaintext
Meow Meow
Bhow Bhow
Sound
```

The same method call, `animal.sound()`, produces different results depending on the actual object.

This is runtime polymorphism through method overriding.

## **4. How mixins work**

Your mixin:

```javascript
const petAnimal = {
  pet() {
    console.log("pet Animal");
  },
};
```

Is added using:

```javascript
Object.assign(Cat.prototype, petAnimal);
Object.assign(Dog.prototype, petAnimal);
```

Now both classes have access to `pet()`.

```javascript
const cat = new Cat(4, "abc");
const dog = new Dog(4, "lab");

cat.pet();
dog.pet();
```

Output:

```plaintext
pet Animal
pet Animal
```

**Important:** `Object.assign()` copies the mixin's own enumerable properties onto the target. It does not establish a prototype inheritance relationship with the mixin.

## **5. Important correction: Lion constructor**

Your original code:

```javascript
function Lion() {}

extend(Lion, Animal);

const lion = new Lion();

console.log(lion);
```

The comment says:

```javascript
// Lion { breed: undefined }
```

But this is not accurate.

`Lion` does not call `Animal`, so the parent constructor never creates the `breed` property.

Check it:

```javascript
console.log(Object.hasOwn(lion, "breed")); // false
console.log(lion.breed);                   // undefined
```

To initialize `breed`, call the parent constructor:

```javascript
function Lion(breed) {
  Animal.call(this, breed);
}

extend(Lion, Animal);

const lion = new Lion("African");

console.log(lion.breed); // African
```

## **6. Complete improved implementation**

Here is your original constructor-function approach with the Lion correction and a small improvement to the `extend` function.

```javascript
function extend(child, parent) {
  child.prototype = Object.create(parent.prototype, {
    constructor: {
      value: child,
      writable: true,
      configurable: true,
      enumerable: false,
    },
  });
}

function Animal(breed) {
  this.breed = breed;
}

Animal.prototype.sound = function () {
  console.log("Sound");
};

const petAnimal = {
  pet() {
    console.log("Pet animal");
  },
};

// Cat
function Cat(legs, breed) {
  Animal.call(this, breed);
  this.legs = legs;
}

extend(Cat, Animal);

Cat.prototype.sound = function () {
  console.log("Meow Meow");
};

Object.assign(Cat.prototype, petAnimal);

// Dog
function Dog(legs, breed) {
  Animal.call(this, breed);
  this.legs = legs;
}

extend(Dog, Animal);

Dog.prototype.sound = function () {
  console.log("Bhow Bhow");
};

Object.assign(Dog.prototype, petAnimal);

// Lion
function Lion(breed) {
  Animal.call(this, breed);
}

extend(Lion, Animal);

// Create instances
const cat = new Cat(4, "Persian");
const dog = new Dog(4, "Labrador");
const lion = new Lion("African");

// Polymorphism
const animals = [cat, dog, lion];

animals.forEach((animal) => animal.sound());

// Mixin
cat.pet();
dog.pet();

// Inheritance checks
console.log(cat instanceof Cat);    // true
console.log(cat instanceof Animal); // true
console.log(dog instanceof Animal); // true
console.log(lion instanceof Animal); // true
```

The improved `extend` function also keeps `constructor` non-enumerable, matching the usual behavior of a constructor's default prototype.

## **7. Senior JavaScript interview questions**

**Interview practice**

12/12 revealed

1\. Why do we use Object.create(parent.prototype) instead of child.prototype = parent.prototype?

Object.create creates a separate prototype object linked to the parent's prototype. Direct assignment shares the same object, so modifying the child prototype could also modify the parent's prototype.

2\. Why must we call Animal.call(this, breed)?

Prototype inheritance shares methods, not constructor execution. Animal.call initializes the current instance's own properties.

3\. What happens if Cat.prototype.sound is removed?

JavaScript looks up the prototype chain and finds Animal.prototype.sound, so the inherited implementation is used.

4\. Is Object.assign a form of inheritance?

No. Object.assign copies own enumerable properties. It does not create a prototype relationship.

5\. Can a mixin override an existing method?

Yes. Object.assign copies properties onto the target. If a key already exists, its value is overwritten.

6\. What is the difference between \_\_proto\_\_ and prototype?

prototype is a property of constructor functions used when creating instances with new. \_\_proto\_\_ is a legacy accessor for an object's internal prototype.

7\. What does instanceof check?

It checks whether the constructor's prototype appears in the object's prototype chain.

8\. Does a child constructor automatically call its parent constructor?

No. With constructor functions, you must explicitly call the parent constructor, commonly using Parent.call(this, ...).

9\. Can JavaScript achieve multiple inheritance with constructor functions?

JavaScript objects have one direct prototype link. Multiple behaviors can be composed using mixins or delegation.

10\. What happens when two mixins provide the same method?

The later Object.assign source wins for that property because it overwrites the earlier copied value.

11\. Does overriding a method delete the parent method?

No. It shadows the parent method. The parent method remains available through the prototype chain.

12\. Where are methods defined on Animal.prototype stored?

They are shared on Animal.prototype rather than being recreated as own methods on every Animal instance.

Hide all answers

## **8. Quick revision cheat sheet**

| Concept                    | JavaScript implementation           |
| -------------------------- | ----------------------------------- |
| Inherit prototype methods  | `Object.create(Parent.prototype)`   |
| Execute parent constructor | `Parent.call(this, args)`           |
| Override method            | `Child.prototype.method = ...`      |
| Add mixin behavior         | `Object.assign()`                   |
| Check inheritance          | `instanceof`                        |
| Get object's prototype     | `Object.getPrototypeOf(obj)`        |
| Set object's prototype     | `Object.setPrototypeOf(obj, proto)` |

**Senior interview takeaway:** Remember the distinction between constructor execution, prototype inheritance, method overriding, and composition through mixins. They are related, but they solve different problems.
