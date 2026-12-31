# 1. Reflow (Layout)

## Definition

A **reflow** occurs when the browser must recalculate:

```text
Position
Width
Height
Layout
Geometry
```

of one or more elements. Reflow is part of the browser's rendering pipeline and occurs when layout-affecting changes are made. [1](https://persistentsystems.sharepoint.com/sites/DevPi/ResponsiveAssets/js/jquery.dataTables.min.js?web=1)[2](https://persistentsystems.sharepoint.com/sites/CBox_QE/ResponsiveAssets/JS/jquery.dataTables.min.js?web=1)

---

## Common Reflow Triggers

### DOM Structure Changes

```javascript
parent.appendChild(div);
parent.removeChild(div);
```

Adding or removing elements forces layout recalculation. [3](https://persistentsystems.sharepoint.com/sites/RevenueTrackingSystem_Uat/ResponsiveAssets/JS/jquery-3.3.1.min.js?web=1)[1](https://persistentsystems.sharepoint.com/sites/DevPi/ResponsiveAssets/js/jquery.dataTables.min.js?web=1)

---

### Layout Property Changes

```javascript
element.style.width = "500px";
element.style.height = "200px";
element.style.margin = "20px";
```

These directly affect geometry and trigger reflow. [1](https://persistentsystems.sharepoint.com/sites/DevPi/ResponsiveAssets/js/jquery.dataTables.min.js?web=1)[2](https://persistentsystems.sharepoint.com/sites/CBox_QE/ResponsiveAssets/JS/jquery.dataTables.min.js?web=1)

---

### Font Changes

```javascript
element.style.fontSize = "24px";
```

Changing text dimensions impacts layout. [1](https://persistentsystems.sharepoint.com/sites/DevPi/ResponsiveAssets/js/jquery.dataTables.min.js?web=1)

---

### Window Resize

```javascript
window.addEventListener("resize");
```

Responsive layouts require recalculation. [1](https://persistentsystems.sharepoint.com/sites/DevPi/ResponsiveAssets/js/jquery.dataTables.min.js?web=1)[2](https://persistentsystems.sharepoint.com/sites/CBox_QE/ResponsiveAssets/JS/jquery.dataTables.min.js?web=1)

---

### Reading Layout Properties

```javascript
element.offsetWidth;
element.offsetHeight;
element.clientWidth;
element.getBoundingClientRect();
```

These can force the browser to immediately flush pending layout work, creating a **forced synchronous layout**. [4](https://blog.moretools.net/browser/javascript-differences-between-document-createdocumentfragment-and-document-createelement/)[5](https://stackoverflow.com/questions/3397161/should-i-use-document-createdocumentfragment-or-document-createelement)

---

