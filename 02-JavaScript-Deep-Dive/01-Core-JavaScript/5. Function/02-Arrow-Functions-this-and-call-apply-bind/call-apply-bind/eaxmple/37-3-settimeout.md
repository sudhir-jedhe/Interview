# 3. `setTimeout`

```javascript
const obj = {
  name: "John",

  show() {
    setTimeout(function () {
      console.log(this.name);
    }, 0);
  }
};

obj.show();
```

<details><summary>Show Output</summary>


```text
undefined
```


</details>

### Fix

```javascript
setTimeout(() => {
  console.log(this.name);
});
```

Output

```text
John
```

---

