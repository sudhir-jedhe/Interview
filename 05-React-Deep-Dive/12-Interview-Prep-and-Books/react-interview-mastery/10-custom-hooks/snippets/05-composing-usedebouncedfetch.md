# Snippet: Composing Custom Hooks — useDebouncedFetch Built From useDebounce + useFetch

```js
function useDebouncedFetch(url, delay = 300) {
  const debouncedUrl = useDebounce(url, delay);
  return useFetch(debouncedUrl);
}
```
