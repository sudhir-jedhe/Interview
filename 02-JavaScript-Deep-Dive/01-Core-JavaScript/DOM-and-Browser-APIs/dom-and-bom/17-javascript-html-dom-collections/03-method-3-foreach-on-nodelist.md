# Method 3: forEach() on NodeList

### Method 3: `forEach()` on `NodeList`

`NodeList` includes a native `.forEach()` method:

```javascript
const staticList = document.querySelectorAll(".item");

staticList.forEach((element, index) => {
  console.log(`Item ${index}:`, element.id);
});

```

---

## 4. Selection Method Summary

| DOM Query Method                        | Return Type      | Live or Static |
| --------------------------------------- | ---------------- | -------------- |
| `document.querySelectorAll(selector)`   | `NodeList`       | **Static**     |
| `element.childNodes`                    | `NodeList`       | **Live**       |
| `document.getElementsByClassName(name)` | `HTMLCollection` | **Live**       |
| `document.getElementsByTagName(tag)`    | `HTMLCollection` | **Live**       |
| `element.children`                      | `HTMLCollection` | **Live**       |
