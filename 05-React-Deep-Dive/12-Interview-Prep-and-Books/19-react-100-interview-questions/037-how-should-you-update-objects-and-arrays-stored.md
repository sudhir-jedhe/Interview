# Question 37: How should you update objects and arrays stored in React state?

### Question 37: How should you update objects and arrays stored in React state?

- **Category:** Practical | **Level:** Intermediate
- **Direct Answer:** Treat React state as strictly immutable—create new object or array references using spread syntax (`{ ...obj }`, `[...arr]`) or non-mutating methods (`.map()`, `.filter()`) rather than mutating existing state in place.
- **Detailed Explanation:**
- React uses `Object.is(prevState, nextState)` to detect changes; mutating an object and passing the same reference back causes React to bail out of rendering entirely.
- For deeply nested updates, clone each modified ancestor level or use **Immer** (`useImmer`).

- **Example:**

```js
function Profile() {
  const [user, setUser] = useState({ name: "Ava", skills: ["React"] });

  function addSkill(skill) {
    setUser((prev) => ({
      ...prev,
      skills: [...prev.skills, skill], // New outer object AND new array
    }));
  }

  return <button onClick={() => addSkill("TS")}>{user.skills.length}</button>;
}
```

- **Common Mistake:** Calling `user.skills.push("TS")` mutates state directly and breaks `React.memo` and `useEffect` dependency comparisons.

---
