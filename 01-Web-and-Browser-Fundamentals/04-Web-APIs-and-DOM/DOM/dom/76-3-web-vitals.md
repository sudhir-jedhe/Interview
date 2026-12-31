# 3. Web Vitals

This is what I would prioritize most for real users.

Your internal notes summarize Core Web Vitals as:

```text
LCP = Loading
INP = Responsiveness
CLS = Visual Stability
```

and show using `PerformanceObserver` to measure them. [1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/Java_Interview_Notes.pdf?web=1)

---

## Metrics

### LCP

```text
Largest Contentful Paint
```

Measures:

```text
How quickly major content becomes visible
```

Target:

```text
< 2.5 sec
```

---

### INP

```text
Interaction to Next Paint
```

Measures:

```text
Click responsiveness
```

---

### CLS

```text
Cumulative Layout Shift
```

Measures:

```text
Unexpected UI movement
```

Target:

```text
< 0.1
```

---

## Production Collection

```javascript
new PerformanceObserver((list) => {
  console.log(list.getEntries());
}).observe({
  type: "largest-contentful-paint",
  buffered: true,
});
```

This provides real-user metrics with minimal impact. [1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/Java_Interview_Notes.pdf?web=1)

---

