# 4. Paint Optimization

If only visual styling changes:

```javascript
div.style.color = "red";
```

the browser skips layout entirely.

```text
No Reflow
     ↓
Only Repaint
```

This is significantly cheaper. [1](https://bing.com/search?q=browser+optimize+reflow+repaint+virtual+DOM+diffing)[3](https://dev.to/satyaveer_jaligama/how-browsers-render-webpages-a-deep-dive-into-reflow-paint-and-repaint-m5n)

---

