# Closest Method

Very useful in event delegation.

&lt;button class="save"&gt;&nbsp; Save&lt;/button&gt;![Visualization](../../../../Assets/images/extracted/06-closest-method-f80e847b-01.png)

```javascript
const button =
  document.querySelector(
    ".save"
  );

console.log(
  button.closest("div")
);
```

Returns nearest matching ancestor.

***

