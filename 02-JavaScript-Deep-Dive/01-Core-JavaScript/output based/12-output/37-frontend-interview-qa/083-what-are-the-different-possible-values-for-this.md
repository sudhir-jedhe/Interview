# What are the different possible values for this?

### 4. What are the different possible values for `this`?

The value of `this` is evaluated at call time based on **call-site rules** (ranked from lowest to highest precedence):

| Invocation Pattern     | Example                            | Value of `this`                                                            |
| ---------------------- | ---------------------------------- | -------------------------------------------------------------------------- |
| **Default Binding**    | `foo()`                            | Global object (`window` in browsers), or `undefined` in `'use strict'`.    |
| **Implicit Binding**   | `obj.foo()`                        | The immediate calling object to the left of the dot (`obj`).               |
| **Explicit Binding**   | `foo.call(ctx)`, `foo.apply(ctx)`  | Explicitly set to the provided target object (`ctx`).                      |
| **Hard Binding**       | `const fn = foo.bind(ctx)`         | Permanently locked to the provided object (`ctx`).                         |
| **`new` Binding**      | `const inst = new Foo()`           | The newly constructed instance object in memory.                           |
| **Lexical Binding**    | `() => {}`                         | Inherits `this` from the outer scope where the arrow function was defined. |
| **DOM Event Listener** | `el.addEventListener('click', fn)` | The DOM element receiving the event (`event.currentTarget`).               |

---

