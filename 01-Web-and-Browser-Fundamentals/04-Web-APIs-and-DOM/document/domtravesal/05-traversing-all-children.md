# Traversing All Children

```javascript
const list =
  document.querySelector("ul");

for (let child of list.children) {

  console.log(
    child.textContent
  );
}
```

Output:

```text
React
Angular
Vue
```

***

