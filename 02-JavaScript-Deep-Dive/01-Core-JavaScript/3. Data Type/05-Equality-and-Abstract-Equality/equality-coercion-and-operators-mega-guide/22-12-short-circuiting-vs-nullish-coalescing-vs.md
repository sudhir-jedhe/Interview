# **12. Short-Circuiting vs Nullish Coalescing vs Optional Chaining**

These operators are often confused in senior React interviews.

\| Operator | Purpose | Example |\
\|---|---|---|\
\| `&&` | Continue when left operand is truthy | `isLoggedIn && dashboard` |\
\| `||` | Fallback when left operand is falsy | `name || "Guest"` |\
\| `??` | Fallback when left operand is nullish | `count ?? 0` |\
\| `?.` | Safely access a nullish object | `user?.profile?.name` |

Consider:

```js
const user = {
  profile: {
    name: ""
  },
  age: 0
};

console.log(user.profile.name || "Guest");
// Guest

console.log(user.profile.name ?? "Guest");
// ""

console.log(user.age || 18);
// 18

console.log(user.age ?? 18);
// 0

console.log(user.address?.city);
// undefined
```

