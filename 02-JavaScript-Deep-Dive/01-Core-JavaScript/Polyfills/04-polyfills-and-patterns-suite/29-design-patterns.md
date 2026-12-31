# Design Patterns

### 3. **Design Patterns**

Design patterns are general reusable solutions to commonly occurring problems in software design.

#### Examples

1. **Singleton Pattern**
   Ensures that a class has only one instance and provides a global access point to it.

   ```javascript
   class Singleton {
     constructor() {
       if (!Singleton.instance) {
         Singleton.instance = this;
       }
       return Singleton.instance;
     }
   }

   const instance1 = new Singleton();
   const instance2 = new Singleton();
   console.log(instance1 === instance2); // true
   ```

2. **Factory Pattern**
   Provides an interface for creating instances of a class, with its subclasses deciding which class to instantiate.

   ```javascript
   class Dog {
     speak() {
       console.log("Woof!");
     }
   }

   class Cat {
     speak() {
       console.log("Meow!");
     }
   }

   class AnimalFactory {
     static createAnimal(type) {
       if (type === "dog") {
         return new Dog();
       } else if (type === "cat") {
         return new Cat();
       }
     }
   }

   const dog = AnimalFactory.createAnimal("dog");
   dog.speak(); // Woof!
   ```

3. **Builder Pattern**
   Allows constructing a complex object step by step.

   ```javascript
   class Car {
     constructor() {
       this.wheels = 0;
       this.engine = "";
     }
   }

   class CarBuilder {
     constructor() {
       this.car = new Car();
     }
     setWheels(wheels) {
       this.car.wheels = wheels;
       return this;
     }
     setEngine(engine) {
       this.car.engine = engine;
       return this;
     }
     build() {
       return this.car;
     }
   }

   const myCar = new CarBuilder().setWheels(4).setEngine("V8").build();
   console.log(myCar); // Car { wheels: 4, engine: 'V8' }
   ```

---

