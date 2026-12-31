# React Capture Phase

React provides capture handlers.

```jsx
<div
  onClickCapture={() =>
    console.log(
      "Capture"
    )
  }

  onClick={() =>
    console.log(
      "Bubble"
    )
  }
>
  <button>
    Click
  </button>
</div>
```

Output:

```text
Capture
Bubble
```

***

