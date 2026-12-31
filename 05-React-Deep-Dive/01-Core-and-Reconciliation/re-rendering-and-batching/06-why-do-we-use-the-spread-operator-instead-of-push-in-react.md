# Why do we use the spread operator instead of push() in React?

Here’s a fresh, tightened recreation of your post with punchier formatting and a clean social-media flow:

---

**Stop memorizing "don't use push() in React." Understand *why* instead.**

Imagine you have a state array:

```js
const [items, setItems] = useState(["Laptop"]);

```

**Approach 1: `push()` (Mutation)**

```js
items.push("Mobile");
setItems(items);

```

* Modifies the original array in place.
* Keeps the exact same memory reference.
* React checks `Object.is(oldState, newState)` → **same reference, so it bails out.** No re-render.

**Approach 2: Spread operator (Immutability)**

```js
setItems([...items, "Mobile"]);

```

* Copies existing elements into a brand-new array.
* Adds `"Mobile"` to the new array.
* Original array stays untouched.
* React sees a **new reference** → **schedules a re-render.**

**Is spread syntax mandatory?**
Not at all. `concat()` works just as well:

```js
setItems(items.concat("Mobile"));

```

The syntax doesn't matter—**immutability does.** Never mutate state in place; always hand React a new reference.

Small concepts. Strong fundamentals.

---
