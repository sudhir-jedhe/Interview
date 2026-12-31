# What is Shallow Rendering?

You wrote **"SHallow DOM"**, which is often confused with **Shallow Rendering** in React testing.

Shallow Rendering renders only the component being tested and does **not** render child components. This is useful for unit tests focused on a single component. [\[What is ReactJS | Word\]](https://persistentsystems-my.sharepoint.com/personal/harsha_bobade_persistent_com/_layouts/15/Doc.aspx?sourcedoc=%7B50675524-9F63-4DB9-89F4-9CE8E1744842%7D\&file=What%20is%20ReactJS.docx\&action=default\&mobileredirect=true\&DefaultItemOpen=1)

Example:

```jsx
const renderer =
  new ShallowRenderer();

renderer.render(
  <MyComponent />
);
```

[\[What is ReactJS | Word\]](https://persistentsystems-my.sharepoint.com/personal/harsha_bobade_persistent_com/_layouts/15/Doc.aspx?sourcedoc=%7B50675524-9F63-4DB9-89F4-9CE8E1744842%7D\&file=What%20is%20ReactJS.docx\&action=default\&mobileredirect=true\&DefaultItemOpen=1)

***

