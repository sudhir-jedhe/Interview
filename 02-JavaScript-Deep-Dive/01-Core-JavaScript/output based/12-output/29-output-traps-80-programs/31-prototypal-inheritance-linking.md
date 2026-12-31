# Prototypal Inheritance Linking (8.58.56 PM.png)

### 2. Prototypal Inheritance Linking (`8.58.56 PM.png`)

```javascript
function Animal() {}
Animal.prototype.home = () => {
  console.log("Forest 🌳");
};

function Bird() {}

// Goal: make bird.home() log "Forest 🌳"
const bird = new Bird();
bird.home();

```

* **Solution:** Link `Bird.prototype` to inherit from `Animal.prototype` before creating instances:

```javascript
Bird.prototype = Object.create(Animal.prototype);
Bird.prototype.constructor = Bird;

```

*(Or alternatively via `Object.setPrototypeOf(Bird.prototype, Animal.prototype)`)*.

---

