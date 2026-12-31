# Design Patterns (Singleton, Factory, Builder)

### 11. **Design Patterns (Singleton, Factory, Builder)**

#### Singleton Pattern

```javascript
class Singleton {
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }
    this.value = Math.random();
    Singleton.instance = this;
  }
}
```

#### Factory Pattern

```javascript
function CarFactory(type) {
  if (type === 'sedan') {
    return new Sedan();
  } else if (type === 'truck') {
    return new Truck();
  }
}
```

#### Builder Pattern

```javascript
class CarBuilder {
  constructor() {
    this.car = new Car();
  }

  setEngine(engine) {
    this.car.engine = engine;
    return this;
  }

  setWheels(wheels) {
    this.car.wheels = wheels;
    return this;
  }

  build() {
    return this.car;
  }
}
```

---

Here’s the continuation with detailed examples for the remaining topics:

---

