# 5. Predict the output

```javascript
function show() {
  console.log(this);
}

show.call(null);
```

<details><summary>Show Answer</summary>


Strict mode:

```
null
```

Non-strict mode:

```
window
```

---


</details>

