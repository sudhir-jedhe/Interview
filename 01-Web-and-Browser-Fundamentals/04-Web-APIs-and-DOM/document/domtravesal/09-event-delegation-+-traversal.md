# Event Delegation + Traversal

Interview favourite.

&lt;ul id="list"&gt;&nbsp; &lt;li&gt;React&lt;/li&gt;&nbsp; &lt;li&gt;Angular&lt;/li&gt;&nbsp; &lt;li&gt;Vue&lt;/li&gt;&lt;/ul&gt;![Visualization](../../../../Assets/images/extracted/09-event-delegation-traversal-ae72c5e6-01.png)

```javascript
document
  .getElementById("list")
  .addEventListener(
    "click",
    event => {

      console.log(
        event.target
          .textContent
      );

      console.log(
        event.target
          .parentElement
      );
    }
  );
```

Benefits:

```text
Single Event Listener
Less Memory Usage
Dynamic Elements Supported
```

***

