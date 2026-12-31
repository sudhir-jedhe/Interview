# 2. Repaint

## Definition

A **repaint** occurs when only visual appearance changes while layout remains unchanged. [3](https://persistentsystems.sharepoint.com/sites/RevenueTrackingSystem_Uat/ResponsiveAssets/JS/jquery-3.3.1.min.js?web=1)[2](https://persistentsystems.sharepoint.com/sites/CBox_QE/ResponsiveAssets/JS/jquery.dataTables.min.js?web=1)

---

## Common Repaint Triggers

### Text Colour

```javascript
element.style.color = "red";
```

---

### Background

```javascript
element.style.backgroundColor = "blue";
```

---

### Border Colour

```javascript
element.style.borderColor = "green";
```

---

### Visibility

```javascript
element.style.visibility = "hidden";
```

These affect pixels but not geometry. Therefore:

```text
Repaint
Without
Reflow
```

is often possible. [3](https://persistentsystems.sharepoint.com/sites/RevenueTrackingSystem_Uat/ResponsiveAssets/JS/jquery-3.3.1.min.js?web=1)[2](https://persistentsystems.sharepoint.com/sites/CBox_QE/ResponsiveAssets/JS/jquery.dataTables.min.js?web=1)

---

