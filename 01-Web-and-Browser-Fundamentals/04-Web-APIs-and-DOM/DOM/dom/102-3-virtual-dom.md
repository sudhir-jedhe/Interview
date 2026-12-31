# 3. Virtual DOM

## Example (React)

```jsx
function App() {
  return <div>Hello</div>;
}
```

---

## How It Works

```text
State Change
      ↓
New Virtual DOM
      ↓
Diff Algorithm
      ↓
Find Changes
      ↓
Update Real DOM
```

The Virtual DOM keeps an in-memory UI representation and synchronizes only the required changes with the real DOM. [1](https://persistentsystems-my.sharepoint.com/personal/harsha_bobade_persistent_com/_layouts/15/Doc.aspx?sourcedoc=%7B50675524-9F63-4DB9-89F4-9CE8E1744842%7D&file=What%20is%20ReactJS.docx&action=default&mobileredirect=true&DefaultItemOpen=1)[5](https://www.javaspring.net/blog/javascript-is-the-entire-dom-updated-when-you-make-changes-to-the-dom/)

---

## Advantages

### Efficient for Frequent UI Updates

Example:

```text
Chat Apps
Dashboards
Data Grids
Trading Platforms
```

Only changed nodes are updated.

---

### Declarative Programming

Instead of:

```javascript
createElement;
appendChild;
removeChild;
```

you write:

```jsx
return <UserCard />;
```

---

### Better Maintainability

State drives UI:

```text
State → UI
```

rather than:

```text
DOM Manipulation → UI
```

---

### Reconciliation

React determines:

```text
What Changed?
```

Developers don't.

---

## Disadvantages

### Additional Memory

You maintain:

```text
Real DOM
+
Virtual DOM
```

---

### Diffing Cost

Every update requires:

```text
Virtual Tree Comparison
```

Even though the cost is usually worth it for complex UIs.

---

### Not Always Faster

For tiny updates:

```javascript
element.textContent = "Done";
```

Direct DOM is often faster because there is no reconciliation step. [5](https://www.javaspring.net/blog/javascript-is-the-entire-dom-updated-when-you-make-changes-to-the-dom/)

---

