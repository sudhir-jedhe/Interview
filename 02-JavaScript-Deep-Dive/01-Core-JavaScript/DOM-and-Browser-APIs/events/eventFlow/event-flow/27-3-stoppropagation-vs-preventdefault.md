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

> **Output:**

```text
Child
```

Parent never executes.

***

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

> **Output:**

```text
Navigation Blocked
```

Browser does not navigate.

***

