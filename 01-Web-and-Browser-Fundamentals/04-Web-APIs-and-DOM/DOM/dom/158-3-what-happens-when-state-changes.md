# 3. What Happens When State Changes?

Consider:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  return <button>{count}</button>;
}
```

User clicks:

```javascript
setCount(1);
```

React performs:

```text
Old Virtual DOM
        ↓
Create New Virtual DOM
        ↓
Compare Both Trees
        ↓
Find Differences
        ↓
Update Real DOM
```

Internal React training material describes exactly this workflow: create old Virtual DOM, create new Virtual DOM after state change, compare them, and update only the changed parts of the real DOM. [1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/React-PPT-v4%202.pdf?web=1)[5](https://persistentsystems-my.sharepoint.com/personal/sonali_ogale_persistent_com/Documents/Forms/DispForm.aspx?ID=29793&web=1)

---

