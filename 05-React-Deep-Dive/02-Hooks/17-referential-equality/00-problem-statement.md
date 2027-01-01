# The Code Representation

This is a classic **Atlassian interview question** that tests understanding of **Referential Equality (Object/Array reference identity)** in React.

---

### The Code Representation

```js
// App.jsx
function App() {
  return <Score />; // Notice: no `players` prop passed!
}

// Score.jsx
function Score({ players = [] }) {
  // ⚠️ Default parameter creates a new [] every render
  const [points, setPoints] = useState(0);

  useEffect(() => {
    console.log("useEffect triggered!");
  }, [players]); // Evaluates: Object.is(prevPlayers, nextPlayers)

  const handlePointUpdate = () => {
    setPoints((prev) => prev + 1);
  };

  return (
    <div>
      <p>Points: {points}</p>
      <button onClick={handlePointUpdate}>Update Points</button>
    </div>
  );
}
```

---

### Why does `useEffect` re-run on every click?

1. When the user clicks the button, `setPoints` updates state $\rightarrow$ `Score` component **re-renders**.
2. Because `App` did not pass a `players` prop, the destructuring default parameter executes again: `players = []`.
3. In JavaScript, `[] !== []` (each evaluation instantiates a **brand-new array reference** at a new memory address).
4. When React does its shallow dependency comparison:

$$\text{Object.is}(\text{prevPlayers}, \text{nextPlayers}) \implies \text{false}$$

1. React assumes `players` has changed and **re-triggers the `useEffect` on every render**.

---

### 3 Solutions to Fix the Issue
