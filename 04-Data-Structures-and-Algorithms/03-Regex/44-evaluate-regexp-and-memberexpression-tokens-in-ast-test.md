# Minimal AST Nodes Needed

To evaluate expressions like `/test/.test(str)` or `obj.method(arg)` in an AST interpreter, you need two pieces working together:

1. **A Parser** that parses tokens into nodes following the standard ESTree spec:

* `Literal` (with a `regex: { pattern, flags }` property).
* `MemberExpression` (`object.property` or `object[property]`).
* `CallExpression` (`callee(arguments)`).

1. **An Evaluator (Tree-Walk Interpreter)** that executes those nodes while properly preserving the **`this` context** when calling methods on instances like `RegExp`.

---

### 1. Minimal AST Nodes Needed

For `/test/.test("testing")`, the AST looks like this:

```text
CallExpression
├── callee: MemberExpression
│   ├── object: Literal (regex: { pattern: "test", flags: "" })
│   └── property: Identifier (name: "test")
└── arguments: [ Literal (value: "testing") ]

```

---

### 2. The AST Parser (Recursive Descent)

Here is a lightweight parser that turns our token stream into an executable AST:

```javascript
class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.cursor = 0;
  }

  peek() {
    return this.tokens[this.cursor];
  }

  consume(expectedType, expectedValue) {
    const token = this.peek();
    if (!token) throw new SyntaxError("Unexpected end of input");
    if (expectedType && token.type !== expectedType) {
      throw new SyntaxError(`Expected token type ${expectedType}, got ${token.type}`);
    }
    if (expectedValue && token.value !== expectedValue) {
      throw new SyntaxError(`Expected token '${expectedValue}', got '${token.value}'`);
    }
    this.cursor++;
    return token;
  }

  parse() {
    return this.parseExpression();
  }

  parseExpression() {
    return this.parseMemberOrCall();
  }

  // Parses primary literals and variables
  parsePrimary() {
    const token = this.peek();

    if (token.type === 'RegExp') {
      this.consume();
      // Split /pattern/flags
      const lastSlash = token.value.lastIndexOf('/');
      const pattern = token.value.slice(1, lastSlash);
      const flags = token.value.slice(lastSlash + 1);
      return {
        type: 'Literal',
        regex: { pattern, flags },
        raw: token.value
      };
    }

    if (token.type === 'String' || token.type === 'Number') {
      this.consume();
      return { type: 'Literal', value: token.value, raw: token.raw };
    }

    if (token.type === 'Identifier') {
      this.consume();
      return { type: 'Identifier', name: token.value };
    }

    if (token.type === 'Punctuation' && token.value === '(') {
      this.consume('Punctuation', '(');
      const expr = this.parseExpression();
      this.consume('Punctuation', ')');
      return expr;
    }

    throw new SyntaxError(`Unexpected token: ${token.value}`);
  }

  // Handles .prop, [expr], and (arg1, arg2) chains
  parseMemberOrCall() {
    let expr = this.parsePrimary();

    while (this.peek()) {
      const token = this.peek();

      // MemberExpression: obj.prop
      if (token.type === 'Operator' && token.value === '.' || (token.type === 'Punctuation' && token.value === '.')) {
        this.consume();
        const propToken = this.consume('Identifier');
        expr = {
          type: 'MemberExpression',
          object: expr,
          property: { type: 'Identifier', name: propToken.value },
          computed: false
        };
      }
      // MemberExpression: obj[expr] (computed)
      else if (token.type === 'Punctuation' && token.value === '[') {
        this.consume('Punctuation', '[');
        const propExpr = this.parseExpression();
        this.consume('Punctuation', ']');
        expr = {
          type: 'MemberExpression',
          object: expr,
          property: propExpr,
          computed: true
        };
      }
      // CallExpression: func(arg1, arg2)
      else if (token.type === 'Punctuation' && token.value === '(') {
        this.consume('Punctuation', '(');
        const args = [];
        if (this.peek() && this.peek().value !== ')') {
          while (true) {
            args.push(this.parseExpression());
            if (this.peek() && this.peek().value === ',') {
              this.consume('Punctuation', ',');
            } else {
              break;
            }
          }
        }
        this.consume('Punctuation', ')');
        expr = {
          type: 'CallExpression',
          callee: expr,
          arguments: args
        };
      } else {
        break;
      }
    }

    return expr;
  }
}

```

---

### 3. The Tree-Walk Interpreter

The critical detail when executing a `CallExpression` is binding the proper **`this` context**.

In JavaScript:

* Calling `callee(...args)` where `callee` was retrieved from `obj.method` **must execute as `method.apply(obj, args)**`.
* If you simply evaluate `obj.method` to a plain function pointer and invoke it without `obj`, native methods like `RegExp.prototype.test` will throw: `TypeError: Method RegExp.prototype.test called on incompatible receiver undefined`.

```javascript
class Environment {
  constructor(parent = null) {
    this.vars = Object.create(parent ? parent.vars : null);
  }

  get(name) {
    if (name in this.vars) {
      return this.vars[name];
    }
    throw new ReferenceError(`${name} is not defined`);
  }

  set(name, value) {
    this.vars[name] = value;
  }
}

class Interpreter {
  constructor(globalEnv = new Environment()) {
    this.env = globalEnv;
  }

  evaluate(node) {
    switch (node.type) {
      case 'Literal': {
        // Instantiate native RegExp object if regex meta exists
        if (node.regex) {
          return new RegExp(node.regex.pattern, node.regex.flags);
        }
        return node.value;
      }

      case 'Identifier': {
        return this.env.get(node.name);
      }

      case 'MemberExpression': {
        const target = this.evaluate(node.object);
        if (target == null) {
          throw new TypeError(`Cannot read properties of ${target}`);
        }

        const propKey = node.computed 
          ? this.evaluate(node.property) 
          : node.property.name;

        return target[propKey];
      }

      case 'CallExpression': {
        let fn;
        let thisContext = null;

        // CRUCIAL: Preserve `this` binding for method invocations
        if (node.callee.type === 'MemberExpression') {
          thisContext = this.evaluate(node.callee.object);
          if (thisContext == null) {
            throw new TypeError(`Cannot read properties of ${thisContext}`);
          }

          const propKey = node.callee.computed
            ? this.evaluate(node.callee.property)
            : node.callee.property.name;

          fn = thisContext[propKey];
        } else {
          fn = this.evaluate(node.callee);
        }

        if (typeof fn !== 'function') {
          throw new TypeError(`Callee is not a function`);
        }

        const evaluatedArgs = node.arguments.map(arg => this.evaluate(arg));
        return Reflect.apply(fn, thisContext, evaluatedArgs);
      }

      default:
        throw new Error(`Unsupported node type: ${node.type}`);
    }
  }
}

```

---

### 4. Running the Complete Pipeline

Using the context-aware tokenizer developed previously:

```javascript
// Set up environment with predefined variables
const env = new Environment();
env.set('str', 'hello world');
env.set('user', {
  name: 'Alice',
  validator: /^[A-Z][a-z]+$/
});

function run(code) {
  const tokens = tokenize(code);
  const parser = new Parser(tokens);
  const ast = parser.parse();
  const interpreter = new Interpreter(env);
  return interpreter.evaluate(ast);
}

// 1. Literal RegExp method invocation
console.log(run('/world/.test(str)')); 
// Output: true

// 2. Flags and negative match
console.log(run('/^abc/i.test(str)')); 
// Output: false

// 3. Nested member access + regex method call
console.log(run('user.validator.test(user.name)')); 
// Output: true

// 4. Bracket notation evaluation
console.log(run('/ell/["test"](str)')); 
// Output: true

// 5. String method taking RegExp literal as argument
console.log(run('str.replace(/world/, "there")')); 
// Output: "hello there"

```

### Key Takeaways for Execution

* **Native Construction:** Instead of creating a dummy representation, constructing a genuine `new RegExp(pattern, flags)` during `Literal` evaluation exposes all built-in methods (`.test()`, `.exec()`, `.source`, `.flags`) automatically.
* **Receiver Preservation:** `Reflect.apply(fn, thisContext, evaluatedArgs)` guarantees that internal slots (such as `[[RegExpMatcher]]`) receive their required `this` target, preventing receiver mismatch errors.
