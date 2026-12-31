# 3. `event.preventDefault()`

Prevents the browser's default behaviour.

***

## Link Example

### Without preventDefault

```jsx
<a href="https://google.com">
  Open Google
</a>
```

Browser:

```text
Navigates to Google
```

***

### With preventDefault

```jsx
<a
  href="https://google.com"
  onClick={(e) => {

    e.preventDefault();

    console.log(
      "Custom Logic"
    );
  }}
>
  Open Google
</a>
```

<details><summary>Show Output</summary>


```text
Custom Logic
```

Browser does NOT navigate.

***


</details>

