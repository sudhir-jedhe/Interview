# 4. React's Virtual DOM Optimisation Process

Your internal React masterclass materials describe React creating a Virtual DOM, comparing old and new trees, and updating only the changed parts of the real DOM. [2](https://www.geeksforgeeks.org/javascript/difference-between-textcontent-and-innerhtml/)[3](https://dev.to/megha_m/innertext-vs-innerhtml-vs-textcontent-whats-the-real-difference-3cp6)

---

## Without Virtual DOM

```javascript
document.getElementById("count").textContent = count;
```

Developer manually updates DOM.

Large applications become difficult to optimise.

---

## With Virtual DOM

### Step 1: Initial Render

React creates:

```text
Virtual DOM Tree
```

in memory.

```jsx
<App />
```

↓

```text
Virtual DOM
```

↓

```text
Real DOM
```

[2](https://www.geeksforgeeks.org/javascript/difference-between-textcontent-and-innerhtml/)[3](https://dev.to/megha_m/innertext-vs-innerhtml-vs-textcontent-whats-the-real-difference-3cp6)

---

### Step 2: State Changes

```javascript
setCount(1);
```

React creates:

```text
Old Virtual DOM
```

and

```text
New Virtual DOM
```

[2](https://www.geeksforgeeks.org/javascript/difference-between-textcontent-and-innerhtml/)

---

### Step 3: Diffing

React compares:

```text
Old Tree
vs
New Tree
```

Algorithm:

```text
Reconciliation
```

React finds:

```text
Exactly what changed
```

[2](https://www.geeksforgeeks.org/javascript/difference-between-textcontent-and-innerhtml/)

---

### Step 4: Minimal Updates

Example:

```text
Count: 0
```

↓

```text
Count: 1
```

Only the text node is updated.

Not:

```text
Entire Component
Entire Page
Entire DOM Tree
```

[2](https://www.geeksforgeeks.org/javascript/difference-between-textcontent-and-innerhtml/)

---

### Step 5: Browser Rendering Pipeline

After React updates Real DOM:

```text
DOM Updated
     ↓
Render Tree Updated
     ↓
Layout
     ↓
Paint
     ↓
Composite
```

React reduces DOM work but cannot eliminate browser rendering costs.

---

