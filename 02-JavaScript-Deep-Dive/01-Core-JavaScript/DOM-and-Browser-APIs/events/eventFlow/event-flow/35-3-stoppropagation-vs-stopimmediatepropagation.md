# 3. `stopPropagation()` vs `stopImmediatePropagation()`

This is a favourite senior-level JavaScript interview question.

***

## stopPropagation()

Stops movement to parent elements.

### Example

```jsx
<div
  onClick={() =>
    console.log("Parent")
  }
>
  <button
    onClick={(e) => {

      e.stopPropagation();

      console.log("Child");
    }}
  >
    Click
  </button>
</div>
```

<details><summary>Show Output</summary>


```text
Child
```


</details>

### Effect

```text
Child ✅
Parent ❌
```

***

## stopImmediatePropagation()

Stops:

```text
Child Handlers
Parent Handlers
Remaining Handlers
```

### Example

```javascript
button.addEventListener(
  "click",
  () => {
    console.log("A");
  }
);

button.addEventListener(
  "click",
  (e) => {

    console.log("B");

    e.stopImmediatePropagation();
  }
);

button.addEventListener(
  "click",
  () => {
    console.log("C");
  }
);
```

<details><summary>Show Output</summary>


```text
A
B
```

```text
C ❌
```

***


</details>

