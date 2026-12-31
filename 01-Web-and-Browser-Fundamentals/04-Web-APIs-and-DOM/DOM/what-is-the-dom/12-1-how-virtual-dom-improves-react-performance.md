# 1. How Virtual DOM Improves React Performance

## Problem with Real DOM

Imagine a list:

&lt;ul&gt;&nbsp; &lt;li&gt;React&lt;/li&gt;&nbsp; &lt;li&gt;Angular&lt;/li&gt;&nbsp; &lt;li&gt;Vue&lt;/li&gt;&lt;/ul&gt;![Visualization](../../../../Assets/images/extracted/12-1-how-virtual-dom-improves-react-performance-831e3240-01.png)

Now you update only:

&lt;li&gt;Angular → Angular 20&lt;/li&gt;![Visualization](../../../../Assets/images/extracted/12-1-how-virtual-dom-improves-react-performance-831e3240-02.png)

### Without React

Browser may perform:

```text
DOM Update
   ↓
Layout Calculation
   ↓
Repaint
   ↓
Reflow
```

DOM operations are comparatively expensive.

***

## Virtual DOM Approach

React creates a lightweight JavaScript representation.

### Old Virtual DOM

```javascript
{
  type: "ul",
  children: [
    "React",
    "Angular",
    "Vue"
  ]
}
```

### New Virtual DOM

```javascript
{
  type: "ul",
  children: [
    "React",
    "Angular 20",
    "Vue"
  ]
}
```

***

## Diffing Process

```text
Old Virtual DOM
      ↓
New Virtual DOM
      ↓
Compare
      ↓
Find Difference
      ↓
Update Only Changed Node
```

This process is called:

```text
Reconciliation
```

React updates only:

Angular → Angular 20![Visualization](../../../../Assets/images/extracted/12-1-how-virtual-dom-improves-react-performance-831e3240-03.png)

instead of rebuilding the whole UI.

***

## React Example

```jsx
function Counter() {
  const [count, setCount] =
    useState(0);

  return (
    <>
      <h1>{count}</h1>

      <button
        onClick={() =>
          setCount(count + 1)
        }
      >
        Increment
      </button>
    </>
  );
}
```

Flow:

```text
Click
   ↓
State Change
   ↓
New Virtual DOM
   ↓
Diffing
   ↓
Update Only h1 Text
```

***

