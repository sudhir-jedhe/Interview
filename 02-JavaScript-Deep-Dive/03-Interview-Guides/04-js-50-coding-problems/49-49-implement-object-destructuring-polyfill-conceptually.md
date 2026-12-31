# Implement object destructuring polyfill conceptually

## **49. Implement object destructuring polyfill conceptually**

Destructuring is built into JavaScript syntax, so it cannot be replaced with a normal function. However, we can recreate its basic behavior.

Original:

```javascript
const user = {
  name: "Alex",
  age: 25,
  city: "Pune",
};

const { name, age } = user;
```

Conceptual implementation:

```javascript
function pickProperties(object, keys) {
  const result = {};

  for (const key of keys) {
    result[key] = object[key];
  }

  return result;
}

const result = pickProperties(user, ["name", "age"]);

console.log(result);
```

Output:

```javascript
{
  name: "Alex",
  age: 25
}
```

Renaming:

```javascript
const { name: userName } = user;
```

Conceptually:

```javascript
const userName = user.name;
```

Default value:

```javascript
const { country = "India" } = user;
```

Conceptually:

```javascript
const country = user.country === undefined ? "India" : user.country;
```

**Important:** Default values apply when a property is `undefined`, not when it is `null`.

