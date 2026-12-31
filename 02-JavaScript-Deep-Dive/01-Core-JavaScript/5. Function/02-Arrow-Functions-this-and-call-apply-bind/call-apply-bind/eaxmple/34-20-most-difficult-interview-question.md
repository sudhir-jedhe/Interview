# 20. Most Difficult Interview Question

### What is the output?

```javascript
const obj = {
  name: "John"
};

function show() {
  console.log(this.name);
}

const bound = show.bind(obj);

const another = {
  name: "Alice",
  fn: bound
};

another.fn.call({
  name: "Bob"
});
```

<details><summary>Show Output</summary>


```
John
```


</details>

### Why?

1. `show.bind(obj)` permanently binds `this` to `obj`.
2. Assigning the bound function to another object does not change its `this`.
3. Calling it with `call()` also cannot override the bound `this`.

---

## Interview Tip

A common follow-up question is:

> **Which has higher priority: `new`, `bind`, `call`, or `apply`?**

The precedence is:

```
new  >  bind  >  call/apply  >  implicit object call  >  default/global
```

For example:

```javascript
function Foo() {
  console.log(this);
}

const bound = Foo.bind({ a: 1 });

bound.call({ b: 2 }); // this -> { a: 1 }

new bound();          // this -> new instance
```

Understanding this precedence helps explain many tricky `this`-binding questions in interviews.

If you mean **complex interview questions on `this`**, here are some of the trickiest ones, along with explanations.

---

