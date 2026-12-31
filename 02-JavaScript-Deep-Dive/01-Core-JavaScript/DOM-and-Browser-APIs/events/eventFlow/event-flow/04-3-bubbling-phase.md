# 3. Bubbling Phase

Default browser behavior.

Event travels:

```text
Bottom → Top
```

```text
child
 ↑
parent
 ↑
grandParent
```

***

## Example

&lt;div id="parent"&gt;&nbsp; &lt;button id="child"&gt;&nbsp;&nbsp;&nbsp; Click&nbsp; &lt;/button&gt;&lt;/div&gt;![Visualization](../../../../../../Assets/images/extracted/04-3-bubbling-phase-785a80e8-01.png)

```javascript
parent.addEventListener(
  "click",
  () => {
    console.log("Parent");
  }
);

child.addEventListener(
  "click",
  () => {
    console.log("Child");
  }
);
```

Output:

```text
Child
Parent
```

***

