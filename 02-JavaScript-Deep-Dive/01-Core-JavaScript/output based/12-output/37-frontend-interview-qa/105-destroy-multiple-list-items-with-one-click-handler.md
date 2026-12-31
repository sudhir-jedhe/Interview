# Destroy multiple list items with one click handler (Event Delegation)

### 16. Destroy multiple list items with one click handler (Event Delegation)

Attach a single listener to the parent `<ul>` using **Event Delegation**:

```html
<ul id="itemList">
  <li>Item 1 <button class="delete-btn">Delete</button></li>
  <li>Item 2 <button class="delete-btn">Delete</button></li>
  <li>Item 3 <button class="delete-btn">Delete</button></li>
</ul>

```

```javascript
const list = document.getElementById('itemList');

list.addEventListener('click', (event) => {
  const btn = event.target.closest('.delete-btn');
  if (btn && list.contains(btn)) {
    const li = btn.closest('li');
    li.remove();
  }
});

```

---

