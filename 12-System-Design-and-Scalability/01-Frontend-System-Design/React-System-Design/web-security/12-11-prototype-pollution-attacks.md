# 11. Prototype Pollution Attacks

Attack modifies JavaScript prototypes:

```js
Object.prototype.polluted = true;

const obj = {};

console.log(obj.polluted); // true
```

Can cause:

- Server-side bugs
- Auth bypass
- App crashes
- Injection into all objects

---

## Vulnerable Libraries

- Lodash < 4.17.21
- jQuery
- Older utility libs

---

## Prevention

✅ Freeze prototypes:

```js
Object.freeze(Object.prototype);
```

✅ Use safe object literals

✅ Validate keys

✅ Avoid recursive merges

Modern libraries (Lodash-es, es-toolkit) fix this.

---

