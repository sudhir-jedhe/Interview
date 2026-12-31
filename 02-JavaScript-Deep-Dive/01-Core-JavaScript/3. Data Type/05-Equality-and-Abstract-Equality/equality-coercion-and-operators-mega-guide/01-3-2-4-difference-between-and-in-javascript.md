# **3.2.4 Difference Between **`==`** and **`===`** in JavaScript**

Your notes cover the important concepts, including Abstract Equality, Strict Equality, type coercion, object-to-primitive conversion, falsy values, and tricky interview expressions.

There are a few technical corrections and additional details worth including:

1. `===` does not simply compare value and type; it follows the **Strict Equality Comparison Algorithm**.
2. `==` does not always convert operands to numbers. Its conversion rules depend on the operand types.
3. `ToPrimitive()` checks `Symbol.toPrimitive` first, then uses the ordinary conversion algorithm (`valueOf()` and `toString()` for the default hint).
4. `Performance: === is faster` is not a useful general rule. Modern JavaScript engines optimize both operators. Prefer `===` for predictable semantics.
5. `document.all` is a special legacy browser object, not an ordinary ninth falsy primitive.

Let's organize this into interview-ready notes.

## **1. Strict Equality (**`===`**) vs Abstract Equality (**`==`**)**

**Strict Equality (**`===`**)**

# **No coercion**

Compares values according to their types and equality rules.

```text
5 === "5"; // false
10 === 10; // true
```

**Abstract Equality (**`==`**)**

