# Virtual DOM Update Process

```text
State Change
      ↓
New Virtual DOM
      ↓
Diffing Algorithm
      ↓
Find Changes
      ↓
Update Real DOM
```

***

## Example

```jsx
const [count,
       setCount] =
  useState(0);
```

Before:

&lt;h1&gt;0&lt;/h1&gt;![Visualization](../../../../Assets/images/extracted/04-virtual-dom-update-process-2e593a9a-01.png)

After:

&lt;h1&gt;1&lt;/h1&gt;![Visualization](../../../../Assets/images/extracted/04-virtual-dom-update-process-2e593a9a-02.png)

React updates only:

0 → 1![Visualization](../../../../Assets/images/extracted/04-virtual-dom-update-process-2e593a9a-03.png)

instead of rebuilding everything.

***

