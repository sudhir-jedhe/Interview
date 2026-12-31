# Tagged Template Literals Parameter Signature (10.47.15 PM.png)

### 1. Tagged Template Literals Parameter Signature (`10.47.15 PM.png`)

```javascript
const name = 'JS';
function show(a, b) {
  console.log('a=', a);
  console.log('b=', b);
}

show`hey ${name}, Welcome`;

```

* **Concept:** When calling a function using tagged template syntax:
* Parameter `a` receives an array of static string literals: `['hey ', ', Welcome']`.
* Parameter `b` receives the first interpolated expression: `'JS'`.

* **Output:**

```text
a= [ 'hey ', ', Welcome' ]
b= JS

```

---

