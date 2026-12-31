# Global Scope: var vs. let on window (10.33.29 PM.png)

### 5. Global Scope: `var` vs. `let` on `window` (`10.33.29 PM.png`)

```javascript
var superHero = "SilverSurfer";
let realName = "Noren Red";

console.log(window.superHero);
console.log(window.realName);

```

* **`var` in Global Scope:** Attached directly as a property on the global `window` object $\rightarrow$ `window.superHero` is `"SilverSurfer"`.
* **`let`/`const` in Global Scope:** Stored in the Declarative Environment Record (Script Scope), **not** attached to `window` $\rightarrow$ `window.realName` is `undefined`.
* **Output:**

```text
SilverSurfer
undefined

```

---

