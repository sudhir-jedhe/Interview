# Example of Layout Thrashing

## Bad Code

```javascript
for (let i = 0; i < 1000; i++) {
  element.style.width = i + "px";

  console.log(element.offsetWidth);
}
```

This creates:

```text
Write
Read
Write
Read
Write
Read
```

Repeated layout recalculations. This pattern is commonly called **layout thrashing**. [4](https://blog.moretools.net/browser/javascript-differences-between-document-createdocumentfragment-and-document-createelement/)[5](https://stackoverflow.com/questions/3397161/should-i-use-document-createdocumentfragment-or-document-createelement)

---

