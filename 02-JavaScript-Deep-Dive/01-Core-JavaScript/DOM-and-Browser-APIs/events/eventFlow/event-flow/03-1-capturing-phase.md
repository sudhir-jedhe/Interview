# 1. Capturing Phase

Event travels from:

```text
Top → Bottom
```

```text
Window
 ↓
Document
 ↓
grandParent
 ↓
parent
 ↓
child
```

To listen during capturing:

```javascript
element.addEventListener(
  "click",
  handler,
  true
);
```

Notice:

```javascript
true
```

enables capture mode.

***

## Example

&lt;div id="parent"&gt;&nbsp; &lt;button id="child"&gt;&nbsp;&nbsp;&nbsp; Click&nbsp; &lt;/button&gt;&lt;/div&gt;![Visualization](../../../../../../Assets/images/extracted/03-1-capturing-phase-4b80babc-01.png)

```javascript
document
  .getElementById("parent")
  .addEventListener(
    "click",
    () => {
      console.log(
        "Parent Capture"
      );
    },
    true
  );

document
  .getElementById("child")
  .addEventListener(
    "click",
    () => {
      console.log(
        "Child Click"
      );
    }
  );
```

Output:

```text
Parent Capture
Child Click
```

***

# 2. Target Phase

Event reaches:

```text
Actual Element Clicked
```

Example:

```javascript
<button>
```

User clicks:

```text
Target = Button
```

***

