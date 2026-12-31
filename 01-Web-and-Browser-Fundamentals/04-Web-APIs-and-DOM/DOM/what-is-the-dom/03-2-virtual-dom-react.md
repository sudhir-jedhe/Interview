# 2. Virtual DOM (React)

Virtual DOM is:

```text
Lightweight JavaScript Object
```

stored in memory.

React keeps a copy of:

```text
Current UI
```

and

```text
Updated UI
```

in memory. [\[What is ReactJS | Word\]](https://persistentsystems-my.sharepoint.com/personal/harsha_bobade_persistent_com/_layouts/15/Doc.aspx?sourcedoc=%7B50675524-9F63-4DB9-89F4-9CE8E1744842%7D\&file=What%20is%20ReactJS.docx\&action=default\&mobileredirect=true\&DefaultItemOpen=1)

***

## Example

```jsx
function App() {
  return (
    <h1>Hello React</h1>
  );
}
```

React creates:

```javascript
{
  type: "h1",
  props: {
    children: "Hello React"
  }
}
```

***

