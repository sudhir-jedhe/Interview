# What would be the output of following code ?

### 5. What would be the output of following code ?

```javascript
(function greetNewCustomer() {
  console.log("Hello " + this.name);
}).bind({
  name: "John",
})();
```

1. Hello John
2. Reference Error
3. Window
4. undefined

<details><summary><b>Answer</b></summary>

1. Hello John

</details>

