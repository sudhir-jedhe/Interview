# 1. What is the difference between `call()`, `apply()`, and `bind()`?

| `call()`                      | `apply()`                    | `bind()`                                 |
| ----------------------------- | ---------------------------- | ---------------------------------------- |
| Invokes function immediately  | Invokes function immediately | Returns a new function                   |
| Arguments passed individually | Arguments passed as an array | Arguments passed individually (optional) |
| Returns function result       | Returns function result      | Returns bound function                   |

Example:

```javascript
function greet(city) {
    console.log(this.name, city);
}

const user = { name: "John" };

greet.call(user, "Delhi");
greet.apply(user, ["Delhi"]);

const fn = greet.bind(user);
fn("Delhi");
```

---

