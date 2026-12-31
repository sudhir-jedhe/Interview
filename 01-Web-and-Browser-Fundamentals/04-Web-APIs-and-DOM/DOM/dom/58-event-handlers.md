# Event Handlers

## Problem with innerHTML

```javascript
button.addEventListener("click", save);

container.innerHTML += "<div>New Node</div>";
```

When `innerHTML` rewrites content, DOM nodes may be recreated and existing references or event handlers may be lost. [3](https://stackoverflow.com/questions/2946656/advantages-of-createelement-over-innerhtml)

---

## createElement

```javascript
const btn = document.createElement("button");

btn.addEventListener("click", save);
```

Existing nodes remain intact.

[3](https://stackoverflow.com/questions/2946656/advantages-of-createelement-over-innerhtml)

---

