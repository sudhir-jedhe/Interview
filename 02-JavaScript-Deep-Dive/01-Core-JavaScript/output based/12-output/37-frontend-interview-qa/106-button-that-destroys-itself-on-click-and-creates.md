# Button that destroys itself on click and creates two new buttons

### 17. Button that destroys itself on click and creates two new buttons

```html
<div id="buttonContainer">
  <button class="split-btn">Click me to divide</button>
</div>

```

```javascript
const container = document.getElementById('buttonContainer');

container.addEventListener('click', (event) => {
  const target = event.target.closest('.split-btn');
  if (!target) return;

  const btn1 = document.createElement('button');
  btn1.className = 'split-btn';
  btn1.textContent = 'Button A';

  const btn2 = document.createElement('button');
  btn2.className = 'split-btn';
  btn2.textContent = 'Button B';

  const fragment = document.createDocumentFragment();
  fragment.appendChild(btn1);
  fragment.appendChild(btn2);

  // Replace original button with the two new ones:
  target.replaceWith(fragment);
});

```

---

