# stopPropagation()

Stops event movement.

```javascript
child.addEventListener(
  "click",
  event => {

    event.stopPropagation();

    console.log("Child");
  }
);
```

Output:

```text
Child
```

Parent never executes.

***

