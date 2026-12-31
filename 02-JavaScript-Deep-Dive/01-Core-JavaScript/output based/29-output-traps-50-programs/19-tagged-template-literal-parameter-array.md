# Tagged Template Literal Parameter Array (4.25.10 AM.png)

### 10. Tagged Template Literal Parameter Array (`4.25.10 AM.png`)

```javascript
function getSummary(one, two, three) {
  console.log(one);
  console.log(two);
  console.log(three);
}

const fName = "Vasuki";
const age = 878;

getSummary`${fName} age is ${age}`;

```

* **Parameter breakdown:**
* `one` (string literal segments): `['', ' age is ', '']`
* `two` (first expression `${fName}`): `'Vasuki'`
* `three` (second expression `${age}`): `878`

* **Output:**

```text
[ '', ' age is ', '' ]
Vasuki
878

```

Here are the step-by-step explanations and outputs for this batch of JavaScript questions:

---

