# Why does this behave differently in arrow functions?

#### 14. Why does `this` behave differently in arrow functions?

Standard functions bind `this` **dynamically** depending on *how* they are called (e.g., as a method, as a standalone function, or via `call`/`apply`/`bind`).

Arrow functions do not define their own `this` binding. Instead, they capture `this` **lexically** from their enclosing outer execution context at definition time, preventing `this` context loss inside callbacks.

```javascript
const person = {
  name: 'Sudhir',
  
  // Standard method: 'this' points to person
  sayNameStandard() {
    setTimeout(function() {
      // Lost context! 'this' defaults to global/undefined in strict mode
      console.log('Standard:', this?.name);
    }, 100);
  },

  // Arrow function: captures 'this' lexically from person
  sayNameArrow() {
    setTimeout(() => {
      console.log('Arrow:', this.name);
    }, 100);
  }
};

person.sayNameStandard(); // Output: Standard: undefined
person.sayNameArrow();    // Output: Arrow: Sudhir

```

---

