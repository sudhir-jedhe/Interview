# Child Traversal

## children

```javascript
const parent =
  document.getElementById(
    "parent"
  );

console.log(
  parent.children
);
```

Output:

```javascript
HTMLCollection(2)
```

Contains:

&lt;h2&gt;&lt;ul&gt;![Visualization](../../../../Assets/images/extracted/03-child-traversal-c2ac4256-01.png)

***

## firstElementChild

```javascript
console.log(
  parent.firstElementChild
);
```

Output:

&lt;h2&gt;Title&lt;/h2&gt;![Visualization](../../../../Assets/images/extracted/03-child-traversal-c2ac4256-02.png)

***

## lastElementChild

```javascript
console.log(
  parent.lastElementChild
);
```

Output:

&lt;ul&gt;![Visualization](../../../../Assets/images/extracted/03-child-traversal-c2ac4256-03.png)

***

