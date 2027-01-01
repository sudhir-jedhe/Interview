# Question 75: Why should a controlled text input's value update not be placed inside a Tran

### Question 75: Why should a controlled text input's value update not be placed inside a Transition?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** Controlled text inputs require immediate, synchronous updates on every keystroke so typing never lags or drops characters; keep the input's `value` state urgent and wrap only the derived expensive view update in `startTransition`.
- **Detailed Explanation:**
- React explicitly forces controlled input updates to run synchronously; wrapping `setQuery` in a Transition breaks typing responsiveness.

- **Example:**

```js
function SearchPage() {
  const [query, setQuery] = useState("");
  const [deferredQuery, setDeferredQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    const val = e.target.value;
    setQuery(val); // Urgent: updates <input> immediately
    startTransition(() => setDeferredQuery(val)); // Non-urgent: updates heavy list
  }

  return (
    <>
      <input value={query} onChange={handleChange} />
      <Results query={deferredQuery} />
    </>
  );
}
```

- **Important Limitation:** Always decouple urgent control state from deferred presentation state.

---
