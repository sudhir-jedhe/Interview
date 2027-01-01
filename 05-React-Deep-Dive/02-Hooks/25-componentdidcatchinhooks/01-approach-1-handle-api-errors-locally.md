# Approach 1: Handle API errors locally

### **Approach 1: Handle API errors locally**

```js
function Users() {
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API request failed");
        }

        return response.json();
      })
      .catch(setError);
  }, []);

  if (error) {
    return <p>{error.message}</p>;
  }

  return <div>Users loaded</div>;
}
```
