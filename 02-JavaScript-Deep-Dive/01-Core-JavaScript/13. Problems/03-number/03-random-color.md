# random color

```js
// JavaScript code to pick
// a random color from array
function pickRandomColor() {
  // Array containing colors
  const colorPalette = [
    "#ff0000",
    "#00ff00",
    "#0000ff",
    "#ff3333",
    "#ffff00",
    "#ff6600",
  ];

  // selecting random color
  const randomColor =
    colorPalette[Math.floor(Math.random() * colorPalette.length)];

  const targetElement = document.getElementById("pick");
  targetElement.style.color = randomColor;
}
```
