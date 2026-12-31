# Constructor Explicit Object Return (4.23.32 AM.png)

### 4. Constructor Explicit Object Return (`4.23.32 AM.png`)

```javascript
function Hero() {
  this.make = 'Bhagat Singh';
  return { make: 'Vivekanand' };
}

const myHero = new Hero();
console.log(myHero.make);

```

* **Explanation:** When a constructor function explicitly returns an object, the `new` expression evaluates to that returned object instead of the freshly created instance.
* **Output:** `'Vivekanand'`

---

