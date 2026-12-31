# Important Shadow DOM Considerations

If Web Components use:

```text
Shadow DOM
```

events must be created as:

```javascript
new CustomEvent("user-selected", {
  bubbles: true,
  composed: true,
});
```

Without:

```text
composed: true
```

the event may not escape the Shadow Root. [4](https://stackoverflow.com/questions/43061417/how-to-listen-for-custom-events-defined-web-component)

---

