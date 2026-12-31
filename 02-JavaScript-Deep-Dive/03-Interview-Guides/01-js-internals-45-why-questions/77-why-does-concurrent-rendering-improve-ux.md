## **32. Why does concurrent rendering improve UX?**

Concurrent rendering allows React to prepare UI updates without always blocking more urgent interactions.

For example, typing in a search box should remain responsive while a large result list updates.

```javascript
const [query, setQuery] = useState("");
const [isPending, startTransition] = useTransition();

function handleChange(event) {
  const value = event.target.value;

  setQuery(value);

  startTransition(() => {
    setFilteredQuery(value);
  });
}
```

React can prioritize urgent updates over non-urgent transition updates.

**Important:** Concurrent rendering does not mean JavaScript is running on multiple main threads. React can interrupt and restart rendering work between suitable boundaries.

# **9. Advanced Browser Rendering**

