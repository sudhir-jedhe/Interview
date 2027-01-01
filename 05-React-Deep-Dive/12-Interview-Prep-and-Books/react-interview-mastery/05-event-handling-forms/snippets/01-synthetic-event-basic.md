# Snippet: Basic SyntheticEvent usage

```js
// Same shape as a native event
function ClickLogger() {
  function handleClick(event) {
    console.log(event.type, event.target.tagName);
  }
  return <button onClick={handleClick}>Log click</button>;
}
```
