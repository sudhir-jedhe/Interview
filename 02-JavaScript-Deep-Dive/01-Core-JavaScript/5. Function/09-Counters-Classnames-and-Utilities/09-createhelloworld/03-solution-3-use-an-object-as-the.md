### **Solution 3: Use an object as the pipeline input**

For more complex workflows, passing an object is often clearer:

```javascript
const calculateOrder = pipe(
  order => ({
    ...order,
    subtotal: order.price * order.quantity
  }),

  order => ({
    ...order,
    total: order.subtotal + order.tax
  })
);

console.log(
  calculateOrder({
    price: 100,
    quantity: 2,
    tax: 20
  })
);
```

Output:

```javascript
{
  price: 100,
  quantity: 2,
  tax: 20,
  subtotal: 200,
  total: 220
}
```

**Interview answer:** We can handle multi-argument functions through partial application, wrappers, or by passing a structured object. The best option depends on the pipeline's data contract.

## **12. When would point-free programming reduce readability?**

Point-free programming is useful for simple transformations, but it can become difficult to understand when function composition becomes too complex.

### **Example: Hard-to-read point-free style**

```javascript
const process = pipe(
  normalize,
  validate,
  transform,
  calculate,
  finalize
);
```

A developer reading this may not understand:

- What data enters the pipeline?
- What does each function return?
- Where can errors occur?
- Which transformations depend on external state?

### **More readable alternative**

```javascript
function processUser(user) {
  const normalizedUser = normalize(user);

  const validatedUser = validate(normalizedUser);

  const transformedUser = transform(validatedUser);

  const calculatedUser = calculate(transformedUser);

  return finalize(calculatedUser);
}
```

The second version explicitly communicates each stage.

### **When to avoid point-free style**

| Situation               | Why explicit code is better           |
| ----------------------- | ------------------------------------- |
| Complex business rules  | Easier to understand conditions       |
| Multiple arguments      | Avoids complicated currying           |
| Debugging               | Easier to inspect intermediate values |
| Error handling          | Easier to handle errors per stage     |
| Team unfamiliar with FP | Easier for developers to maintain     |

**Senior interview answer:** Point-free style is beneficial for simple, reusable transformations. For complex business logic, explicit arguments and intermediate variables improve debugging, readability, and maintainability.

# **Final interview revision sheet**

| Concept               | Remember this                                     |
| --------------------- | ------------------------------------------------- |
| Higher-order function | Accepts or returns a function                     |
| Closure               | Retains access to lexical scope                   |
| Currying              | `fn(a, b)` becomes `fn(a)(b)`                     |
| Partial application   | Fixes some arguments                              |
| Auto-currying         | Collects arguments across calls                   |
| `fn.length`           | Declared arity metadata, not always logical arity |
| Placeholder           | Delays supplying a particular argument            |
| `pipe`                | Left-to-right composition                         |
| `compose`             | Right-to-left composition                         |
| `pipeAsync`           | Sequential Promise-based composition              |
| Point-free            | Avoids explicitly naming input arguments          |

## **Important senior-level follow-up**

A particularly useful interview exercise is to build one reusable functional programming utility that supports:

- `pipe()` and `compose()`.
- Synchronous and asynchronous functions.
- Multiple initial arguments.
- Error propagation.
- Function validation.
- Preserving `this`.
- Empty pipeline behavior.

This combines many of the concepts above into one practical coding challenge.
