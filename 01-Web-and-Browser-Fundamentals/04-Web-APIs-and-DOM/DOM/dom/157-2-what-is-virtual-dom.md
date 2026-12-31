# 2. What is Virtual DOM?

The Virtual DOM is:

```text
A lightweight JavaScript object tree
stored in memory
```

Example:

```jsx
<div>
  <h1>Hello</h1>
</div>
```

becomes something conceptually similar to:

```javascript
{
  type: "div",
  children: [
    {
      type: "h1",
      children: ["Hello"]
    }
  ]
}
```

React keeps this representation in memory instead of manipulating the browser DOM directly. What is ReactJS.docx describes the Virtual DOM as an in-memory representation of the real DOM. [2](https://persistentsystems-my.sharepoint.com/personal/harsha_bobade_persistent_com/_layouts/15/Doc.aspx?sourcedoc=%7B50675524-9F63-4DB9-89F4-9CE8E1744842%7D&file=What%20is%20ReactJS.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

---

