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

> **Output:**

```text
John 25
```

---

