# Solution 1: Stable Module-Level Default Reference (Best Practice)

#### Solution 1: Stable Module-Level Default Reference (Best Practice)

Declare the fallback array outside the component so its memory reference remains constant across all renders:

```js
// Declared once in module scope -> stable reference in memory
const DEFAULT_PLAYERS = [];

function Score({ players = DEFAULT_PLAYERS }) {
  const [points, setPoints] = useState(0);

  useEffect(() => {
    console.log("useEffect triggered!");
  }, [players]); // Ref comparison returns true -> Effect will NOT trigger

  // ...
}
```

---
