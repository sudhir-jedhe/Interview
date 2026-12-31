# lit-html 1 Tagged Templates

**142. `lit-html 1` Tagged Templates**

```javascript
function html(strings, ...values) {
  return { strings, values };
}
function renderLit(template, container) {
  let markup = "";
  template.strings.forEach((str, i) => {
    markup +=
      str + (template.values[i] !== undefined ? template.values[i] : "");
  });
  container.innerHTML = markup;
}
```

