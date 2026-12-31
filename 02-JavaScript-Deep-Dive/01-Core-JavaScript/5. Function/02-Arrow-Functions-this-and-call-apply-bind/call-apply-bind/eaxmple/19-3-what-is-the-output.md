# 3. What is the output?

```javascript
const obj = {
  name: "John"
};

function greet(age) {
  console.log(this.name, age);
}

greet.bind(obj)(25);
```

<details><summary>Show Output</summary>


```
John 25
```

---


</details>

