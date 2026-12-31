# 3. Shadow DOM

Shadow DOM is a browser feature used mainly by:

```text
Web Components
```

for encapsulation. [\[What is ReactJS | Word\]](https://persistentsystems-my.sharepoint.com/personal/harsha_bobade_persistent_com/_layouts/15/Doc.aspx?sourcedoc=%7B50675524-9F63-4DB9-89F4-9CE8E1744842%7D\&file=What%20is%20ReactJS.docx\&action=default\&mobileredirect=true\&DefaultItemOpen=1)

***

## Problem

Without Shadow DOM:

```css
button {
  color: red;
}
```

affects every button.

***

## Shadow DOM Solution

&lt;my-button&gt;&nbsp; #shadow-root&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &lt;button&gt;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Save&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &lt;/button&gt;&lt;/my-button&gt;![Visualization](../../../../Assets/images/extracted/06-3-shadow-dom-4d59abfe-01.png)

Styles stay inside:

```text
Shadow Root
```

and don't leak outside.

***

## Example

```javascript
const host =
  document.querySelector(
    "#app"
  );

const shadowRoot =
  host.attachShadow({
    mode: "open"
  });

shadowRoot.innerHTML = `
  <style>
    button {
      color: red;
    }
  </style>

  <button>
    Click
  </button>
`;
```

***

