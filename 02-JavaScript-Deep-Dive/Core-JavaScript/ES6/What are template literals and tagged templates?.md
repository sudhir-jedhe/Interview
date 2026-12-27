# **What are Template Literals and Tagged Templates in JavaScript?**

Template literals and tagged templates are JavaScript features introduced in **ES6 (ES2015)**.

Let's understand both with examples.

## **1. What are Template Literals?**

Template literals allow us to create strings using backticks (`` ` ``) instead of single or double quotes.

They make it easier to:

- Insert variables into strings.
- Write multiline strings.
- Evaluate JavaScript expressions inside strings.
- Format dynamic content.

### **A. String interpolation**

Before ES6:

```javascript
const name = "Sudhir";
const age = 30;

const message = "My name is " + name + " and my age is " + age;

console.log(message);
```

Using template literals:

```javascript
const name = "Sudhir";
const age = 30;

const message = `My name is ${name} and my age is ${age}`;

console.log(message);
```

Output:

```plaintext
My name is Sudhir and my age is 30
```

`${}` is used to insert variables or expressions into a template literal.

### **B. Expression evaluation**

We can execute JavaScript expressions inside `${}`.

```javascript
const a = 10;
const b = 20;

console.log(`Total is ${a + b}`);
console.log(`Is a greater than b? ${a > b}`);
```

Output:

```plaintext
Total is 30
Is a greater than b? false
```

### **C. Multiline strings**

Before ES6:

```javascript
const message = "Hello Sudhir\n" +
                "Welcome to JavaScript\n" +
                "Keep learning!";
```

Using template literals:

```javascript
const message = `
Hello Sudhir
Welcome to JavaScript
Keep learning!
`;

console.log(message);
```

Template literals preserve line breaks and whitespace.

## **2. What are Tagged Templates?**

**Tagged templates allow us to pass a template literal to a function, which can process and customize the resulting string.**

Instead of directly evaluating a template literal, JavaScript passes its static string segments and interpolated values as arguments to a function.

### **Basic example**

```javascript
function myTag(strings, name, age) {
  console.log(strings);
  console.log(name);
  console.log(age);
}

const name = "Sudhir";
const age = 30;

myTag`Hello ${name}, your age is ${age}`;
```

Output:

```javascript
// strings
["Hello ", ", your age is ", ""]

// name
"Sudhir"

// age
30
```

**How does it work?**

The tagged template function receives:

1. `strings`: An array containing the static string portions.
2. Remaining arguments: The dynamically interpolated values.

The tag function can then return any value, not necessarily a string.

### **Real-world example: Dynamic message formatting**

```javascript
function highlight(strings, ...values) {
  return strings.reduce((result, string, index) => {
    return result + string +
      (values[index] !== undefined
        ? `<strong>${values[index]}</strong>`
        : "");
  }, "");
}

const name = "Sudhir";
const role = "React Developer";

const result = highlight`Hello ${name}, you are a ${role}`;

console.log(result);
```

Output:

```html
Hello <strong>Sudhir</strong>, you are a <strong>React Developer</strong>
```

Here, the `highlight` function customizes how dynamic values are displayed.

Note: If displaying user-controlled values as HTML, escape them or use safe DOM rendering to prevent XSS.

## **3. Real-world use cases of Tagged Templates**

Tagged templates are commonly used in libraries and frameworks.

[A Unified Styling Language. In the past few years we’ve seen the… | by Mark Dalgleish | SEEK blog | Medium](https://images.openai.com/static-rsc-4/ujmrG6GzAkETNGLsibAB37Il_SkTaDIVxsOglf2PmPX-UNzQM7yHs7zwOyKctdDjNmhxg3Kui7mQizpfLpPM5RCv_eUb39aPMjy4dLqWv9RsWeu2PQ9FbsDF1e5GItOftFReghsu5FL-PlPDZix6tP53gj2JvQdJ9YqzlwgnZPY?purpose=inline)

**1. Styled Components**

Used to write CSS inside JavaScript using tagged template literals.

```javascript
const Button = styled.button`
  background: blue;
  color: white;
`;
```

[File:GraphQL Logo.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/mB-Uzexc-KGq4XDg3z5LXqwQMw09r5_9eOs7TDWO08HEVtsEkxnLW1nc0MwAcU7EmRbFlJeIE0oKX5y-9uQKBc2KTvwc3x8HlfjRujA-h7x2Y30BG9MvNpAWBiwyZV4dyt-3ZLXK2JyZtq11NX1_dRAZzjBc0K79xE9maUy4-rM?purpose=inline)

**2. GraphQL**

The `gql` tag parses GraphQL queries.

```javascript
const query = gql`
  query {
    users {
      id
      name
    }
  }
`;
```

[My Project | Duc Nguyen HTML Hub](https://images.openai.com/static-rsc-4/uerqhzIN_j1lCvWSZXSjX-vKmqOZHobyb6SpEaQi1Akccw-PXUAssaLKHM67EWTjXLBnc07LPRln-0l0JHqAu4ikDeCtJIyhH8-rPOo3MY_kPSs5en9RXoKOfI4erKE7rGXqJT7OpHfAJxtZA_9XPYlkCtH36enUB61DuNGQDFA?purpose=inline)

**3. SQL query libraries**

Tagged templates can help safely parameterize SQL queries when the library implements proper parameter binding.

```javascript
const query = sql`
  SELECT * FROM users
  WHERE id = ${userId}
`;
```

## **4. Difference between Template Literals and Tagged Templates**

| Template Literals                             | Tagged Templates                                 |
| --------------------------------------------- | ------------------------------------------------ |
| Use backticks to create strings.              | Use a function before backticks.                 |
| Support `${}` interpolation.                  | Receive string segments and interpolated values. |
| Return a string (for ordinary interpolation). | Can return any JavaScript value.                 |
| Used for dynamic strings.                     | Used for custom string processing.               |

**Syntax comparison:**

```javascript
// Template literal
const result = `Hello ${name}`;

// Tagged template
const result = myTag`Hello ${name}`;
```

## **5. Senior JavaScript Interview Questions**

Try these common interview questions.

**1. What is the output?**

const name = 'React';\
console.log(\`Hello ${name}\`);

Hello name

Hello React

Hello ${name}

**Correct — Template literals evaluate expressions inside ${}.**

**2. What is the output?**

function tag(strings, value) {\
&#x20; return strings[0] + value.toUpperCase();\
}\
console.log(tag\`Hello ${'react'}\`);

Hello react

Hello REACT

Hello ${react}

**Correct — The tag receives the static string and the interpolated value, then converts the value to uppercase.**

**3. What does the first argument of a tagged template function contain?**

function tag(strings, ...values) {}

Only variables

Static string segments

The complete final string

**Correct — The first argument is an array of static string segments. The remaining arguments are interpolated values.**

**Score: 3/3**

Try again

**Interview-ready answer:**

"Template literals allow us to create dynamic and multiline strings using backticks and `${}` interpolation. Tagged templates allow us to pass a template literal to a custom function, which receives static string segments and dynamic values separately. They are useful in libraries such as Styled Components and GraphQL for processing strings in a customized way."
