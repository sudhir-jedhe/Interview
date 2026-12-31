# Using closest()

Very useful in React tables and lists.

```jsx
const handleClick = (
  event
) => {

  const row =
    event.target.closest(
      ".table-row"
    );

  console.log(row);
};
```

***

## Example

&lt;tr class="table-row"&gt;&nbsp; &lt;td&gt;Edit&lt;/td&gt;&lt;/tr&gt;![Visualization](../../../../Assets/images/extracted/17-using-closest-bf6ca134-01.png)

Clicking inside the row:

```javascript
event.target.closest(
  ".table-row"
);
```

returns:

&lt;tr&gt;![Visualization](../../../../Assets/images/extracted/17-using-closest-bf6ca134-02.png)

***

