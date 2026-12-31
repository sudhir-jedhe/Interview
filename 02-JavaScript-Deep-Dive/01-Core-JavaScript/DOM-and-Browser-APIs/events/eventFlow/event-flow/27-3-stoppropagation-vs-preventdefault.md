# 3. stopPropagation vs preventDefault

Many developers confuse these.

***

## stopPropagation()

### Purpose

```text
Stop Event Bubbling
```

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

Parent never executes.

***


</details>

## preventDefault()

### Purpose

```text
Stop Browser Default Action
```

### Example

```jsx
/home => {

    e.preventDefault();

    console.log(
      "Navigation Blocked"
    );
  }}
>
  Home
</a>
```

<details><summary>Show Output</summary>


```text
Navigation Blocked
```

Browser does not navigate.

***


</details>

