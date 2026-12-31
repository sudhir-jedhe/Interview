# DOM Traversal with Event Delegation

**Event Delegation** means attaching **one event listener to a parent element** instead of multiple listeners to child elements.

This improves:

```text
✅ Performance
✅ Memory Usage
✅ Dynamic Element Handling
```

***

## HTML

&lt;ul id="users"&gt;&nbsp; &lt;li data-id="1"&gt;&nbsp;&nbsp;&nbsp; Sudhir&nbsp; &lt;/li&gt;&nbsp; &lt;li data-id="2"&gt;&nbsp;&nbsp;&nbsp; John&nbsp; &lt;/li&gt;&nbsp; &lt;li data-id="3"&gt;&nbsp;&nbsp;&nbsp; Smith&nbsp; &lt;/li&gt;&lt;/ul&gt;`![Visualization](../../../../Assets/images/extracted/14-dom-traversal-with-event-delegation-405b1b0f-01.png)

***

## JavaScript

```javascript
const userList =
  document.getElementById(
    "users"
  );

userList.addEventListener(
  "click",
  event => {

    // Clicked Element
    const target =
      event.target;

    // DOM traversal
    const parent =
      target.parentElement;

    console.log(
      "Clicked User:",
      target.textContent
    );

    console.log(
      "User Id:",
      target.dataset.id
    );

    console.log(
      "Parent:",
      parent.id
    );
  }
);
```

***

## Traversal Flow

```text
<li>
  ↓ parentElement
<ul>
  ↓ parentElement
<body>
```

***

