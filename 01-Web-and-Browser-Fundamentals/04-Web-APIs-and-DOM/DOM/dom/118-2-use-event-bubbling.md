# 2. Use Event Bubbling

Delegation relies on bubbling.

When a user clicks:

```html
<button></button>
```

Event flow:

```text
Button
 ↓
Cell
 ↓
Row
 ↓
Grid
 ↓
Document
```

Event bubbling means an event on a child travels upward through parent elements. Internal training notes describe bubbling as the default behaviour and highlight that it is useful for delegation. [3](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/Java_Interview_Notes.pdf?web=1)[1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/JavaScript%20PPT-v2%202.pdf?web=1)

---

## Example

```javascript
grid.addEventListener("click", (event) => {
  console.log(event.target);
});
```

Single listener handles all rows.

---

