# Approach 1: Function factory

### **Approach 1: Function factory**

Instead of an IIFE, we can create a function that returns another function.

```
function createCallback(index) {
  return function () {
    console.log(index);
  };
}

for (var i = 0; i < 3; i++) {
  setTimeout(createCallback(i), 100);
}
```

<details><summary>Show Output</summary>


```
0
1
2
```

Explanation:

- `createCallback(i)` executes immediately.
- Each call creates a new parameter binding named `index`.
- The returned callback closes over that binding.
- `setTimeout` executes the returned callback later.

This is also an example of a closure and a function factory.


</details>

