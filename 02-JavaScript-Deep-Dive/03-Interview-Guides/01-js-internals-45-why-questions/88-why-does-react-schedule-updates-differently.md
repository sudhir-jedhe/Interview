# Why does React schedule updates differently?

## **43. Why does React schedule updates differently?**

Not all UI updates have equal importance.

For example:

- Typing into an input should be urgent.
- Updating a large filtered list can be non-urgent.
- Showing a navigation response should be prioritized over background rendering.

React uses a scheduling model with priorities and lanes to manage update work.

Example:

```javascript
const [input, setInput] = useState("");
const [search, setSearch] = useState("");

const [isPending, startTransition] = useTransition();

function handleChange(value) {
  setInput(value);

  startTransition(() => {
    setSearch(value);
  });
}
```

The input stays responsive while the larger search update is treated as a transition.

