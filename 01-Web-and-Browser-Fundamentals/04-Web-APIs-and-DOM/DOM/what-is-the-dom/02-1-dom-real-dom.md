# 1. DOM (Real DOM)

DOM stands for:

```text
Document Object Model
```

It is the browser's representation of your HTML page.

## Example

&lt;body&gt;&nbsp; &lt;div&gt;&nbsp;&nbsp;&nbsp; &lt;h1&gt;Hello&lt;/h1&gt;&nbsp; &lt;/div&gt;&lt;/body&gt;![Visualization](../../../../Assets/images/extracted/02-1-dom-real-dom-a9320355-01.png)

Browser creates:

```text
Document
   │
   └── Body
          │
          └── Div
                 │
                 └── H1
```

***

## Updating Real DOM

```javascript
document
  .getElementById("title")
  .textContent =
  "React";
```

Browser performs:

```text
DOM Change
     ↓
Layout Calculation
     ↓
Paint
     ↓
Repaint
```

This can become expensive for large applications.

***

