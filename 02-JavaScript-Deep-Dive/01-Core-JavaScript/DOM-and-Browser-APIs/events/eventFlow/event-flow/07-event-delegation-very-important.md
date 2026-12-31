# Event Delegation (Very Important)

Instead of:

```text
1000 buttons
1000 listeners
```

Use:

```text
1 Parent Listener
```

***

## Example

&lt;ul id="users"&gt;&nbsp; &lt;li&gt;Sudhir&lt;/li&gt;&nbsp; &lt;li&gt;John&lt;/li&gt;&nbsp; &lt;li&gt;David&lt;/li&gt;&lt;/ul&gt;![Visualization](../../../../../../Assets/images/extracted/07-event-delegation-very-important-0bb49a08-01.png)

```javascript
document
  .getElementById("users")
  .addEventListener(
    "click",
    event => {

      console.log(
        event.target
          .textContent
      );

    }
  );
```

Single listener handles all items.

***

