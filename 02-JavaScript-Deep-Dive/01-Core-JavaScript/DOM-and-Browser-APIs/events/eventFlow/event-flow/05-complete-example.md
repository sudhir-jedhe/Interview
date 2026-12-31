# Complete Example

```javascript
grandParent.addEventListener(
  "click",
  () =>
    console.log(
      "GrandParent Capture"
    ),
  true
);

parent.addEventListener(
  "click",
  () =>
    console.log(
      "Parent Capture"
    ),
  true
);

child.addEventListener(
  "click",
  () =>
    console.log("Child")
);

parent.addEventListener(
  "click",
  () =>
    console.log(
      "Parent Bubble"
    )
);

grandParent.addEventListener(
  "click",
  () =>
    console.log(
      "GrandParent Bubble"
    )
);
```

Output:

```text
GrandParent Capture
Parent Capture
Child
Parent Bubble
GrandParent Bubble
```

***

