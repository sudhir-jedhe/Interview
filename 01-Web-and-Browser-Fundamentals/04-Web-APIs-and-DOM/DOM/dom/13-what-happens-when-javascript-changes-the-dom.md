# What Happens When JavaScript Changes the DOM?

```javascript
document.getElementById("title").textContent = "New Title";
```

Flow becomes:

```text
DOM Updated
     ↓
Render Tree Updated
     ↓
Layout (if needed)
     ↓
Paint
     ↓
Composite
```

This is why excessive DOM manipulation can hurt performance. DOM manipulation and performance impacts are specifically called out as key interview topics. [1](https://persistentsystems.sharepoint.com/sites/DevPi/ResponsiveAssets/js/jquery.dataTables.min.js?web=1)[2](https://www.measurethat.net/Benchmarks/Show/13556/0/createelement-vs-createdocumentfragment-1)

---

