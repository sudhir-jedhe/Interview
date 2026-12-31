# Event Flow in JavaScript & React

**Event Flow** describes how an event travels through the DOM when a user interacts with an element.

Example:

&lt;div id="grandParent"&gt;&nbsp; &lt;div id="parent"&gt;&nbsp;&nbsp;&nbsp; &lt;button id="child"&gt;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Click Me&nbsp;&nbsp;&nbsp; &lt;/button&gt;&nbsp; &lt;/div&gt;&lt;/div&gt;![Visualization](../../../../../../Assets/images/extracted/01-event-flow-in-javascript-react-351bd30b-01.png)

DOM Tree:

```text
grandParent
     ↓
   parent
     ↓
   child
```

***

# 3 Phases of Event Flow

```text
1. Capturing Phase
2. Target Phase
3. Bubbling Phase
```

***

