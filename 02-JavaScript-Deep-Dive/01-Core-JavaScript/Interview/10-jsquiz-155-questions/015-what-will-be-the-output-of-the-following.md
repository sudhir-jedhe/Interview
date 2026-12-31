# Question 15. What will be the output of the following code?

## Question 15. What will be the output of the following code?

```javascript
var z = 1,
  y = (z = typeof y);
console.log(y);
```

<details><summary><b>Answer</b></summary>

The code above will print string `"undefined"` as output. According to associativity rule operator with the same precedence are processed based on their associativity property of operator. Here associativity of the assignment operator is `Right to Left` so first `typeof y` will evaluate first which is string `"undefined"` and assigned to `z` and then `y` would be assigned the value of z. The overall sequence will look like that:

```javascript
var z;
z = 1;
var y;
z = typeof y;
y = z;
```

</details>

