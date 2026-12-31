# How Would You Optimize Reflows?

## Batch DOM Updates

### Bad

```javascript
list.style.color = "red";
list.style.fontSize = "20px";
list.style.margin = "10px";
```

### Better

```javascript
list.style.cssText = "color:red;font-size:20px;margin:10px";
```

Batching reduces rendering work. [5](https://stackoverflow.com/questions/3397161/should-i-use-document-createdocumentfragment-or-document-createelement)

---

## Use DocumentFragment

### Bad

```javascript
for (let i = 0; i < 10000; i++) {
  ul.appendChild(li);
}
```

### Better

```javascript
const frag = document.createDocumentFragment();
```

Build off-screen and append once, reducing DOM insertions and layout work. [3](https://persistentsystems.sharepoint.com/sites/RevenueTrackingSystem_Uat/ResponsiveAssets/JS/jquery-3.3.1.min.js?web=1)[4](https://blog.moretools.net/browser/javascript-differences-between-document-createdocumentfragment-and-document-createelement/)

---

## Separate Reads and Writes

### Bad

```javascript
read;
write;
read;
write;
```

### Better

```javascript
Read All
   ↓
Write All
```

Prevents layout thrashing. [4](https://blog.moretools.net/browser/javascript-differences-between-document-createdocumentfragment-and-document-createelement/)[5](https://stackoverflow.com/questions/3397161/should-i-use-document-createdocumentfragment-or-document-createelement)

---

## Use Virtualization

For large grids:

```text
100,000 Rows
```

Render only:

```text
Visible Rows
```

instead of the entire DOM.

---

