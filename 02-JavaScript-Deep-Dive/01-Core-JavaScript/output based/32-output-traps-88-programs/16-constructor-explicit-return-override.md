# Constructor Explicit Return Override (4.11.14 AM.png)

### 7. Constructor Explicit Return Override (`4.11.14 AM.png`)

```javascript
function Superhero() {
  this.hero = "SilverSurfer";
  return { hero: "NorenRed" };
}

const hero = new Superhero();
console.log(hero);

```

* **Concept:** When a constructor function explicitly returns a **non-primitive object**, JavaScript discards the freshly created `this` instance and returns that explicit object instead.
* **Output:** `{ hero: 'NorenRed' }`

---

