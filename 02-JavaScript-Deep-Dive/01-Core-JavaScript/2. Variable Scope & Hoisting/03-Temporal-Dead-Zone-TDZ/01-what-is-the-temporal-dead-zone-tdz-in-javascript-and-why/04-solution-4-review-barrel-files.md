### **Solution 4: Review barrel files**

A common source of unexpected circular dependencies in React projects is `index.js` barrel exports.

For example:

```text
// components/index.js
export { default as UserList } from "./UserList.js";
export { default as Dashboard } from "./Dashboard.js";
```

If `UserList.js` imports `Dashboard` through the barrel while `Dashboard.js` imports `UserList`, a circular dependency may be introduced.

Prefer direct imports where appropriate:

```js
import UserList from "./UserList.js";
```

This makes dependencies easier to understand and can help prevent accidental cycles.

## **9. Real-world React architecture scenario**

**Interviewer:** A React application works locally but throws `ReferenceError: Cannot access 'userService' before initialization` after a refactoring. How would you debug it?

**Suggested answer:**

I would first inspect the module dependency graph to identify circular imports.

For example:

```text
UserService.js
     |
     v
OrderService.js
     |
     v
UserService.js
```

Then I would check:

1. Whether a module accesses an imported binding at the top level.
2. Whether an exported `const` or class is accessed before initialization.
3. Whether barrel files introduce indirect circular dependencies.
4. Whether module initialization triggers side effects.
5. Whether shared business logic should be moved into a separate module.

I would resolve the underlying architectural dependency rather than rely on changing declaration order randomly.

For a larger application, I would also introduce dependency rules and automated circular-dependency checks in CI.

## **10. Senior interview questions**

| Interview question                                               | Expected answer                                                                 |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Are ES module imports copied values?                             | No, they are live bindings.                                                     |
| Can circular imports work?                                       | Yes, if bindings are accessed after initialization.                             |
| Why does a circular import throw ReferenceError?                 | An imported lexical binding is accessed while still uninitialized.              |
| Can an imported variable be reassigned?                          | No, the importing module cannot assign to the import binding.                   |
| Can an exported `let` variable change?                           | Yes, the exporting module can update it.                                        |
| Are function declarations available during module instantiation? | Yes, ordinary function declarations are initialized during instantiation.       |
| Does `const` behave the same as a function declaration?          | No, a `const` binding remains uninitialized until its declaration executes.     |
| Do circular imports always cause TDZ?                            | No. The result depends on dependency evaluation and when bindings are accessed. |
| Can React barrel files introduce circular imports?               | Yes.                                                                            |
| How do you prevent circular dependencies?                        | Shared modules, dependency inversion, direct imports, and architecture checks.  |

## **11. Practical output quiz**

Try these five questions before checking the explanations.

**ES modules knowledge check**

5/5 answered

**1. Are ES module imports copied values?**

Yes, always

No, they are live bindings

Only const imports are copied

**Incorrect**

An import references the export's binding. Changes made by the exporting module are observable by the importer.

**2. Do circular dependencies always throw ReferenceError?**

Yes

No, it depends on when imported bindings are accessed

Only in Node.js

**Correct**

A cycle can work if access to lexical exports happens after initialization.

**3. What happens if a module reads an imported const before the exporting module initializes it?**

Returns undefined

Returns null

Throws ReferenceError

**Incorrect**

The imported binding exists but remains uninitialized, so accessing it throws ReferenceError.

**4. Can an importing module execute count = 10 on an imported let count?**

Yes

No, import bindings are read-only

Only before the first import

**Incorrect**

The exporter can update its own binding; the importer cannot reassign the imported binding.

**5. Which is a good solution for two services that import each other?**

Move shared logic into a separate module

Add more barrel exports

Replace every let with var

**Incorrect**

Extracting shared functionality or using dependency injection reduces circular coupling.

# **1/5 correct**

Retry quiz

## **12. Perfect architect-level interview answer**

> ES modules use live bindings rather than copying exported values. This means an importing module maintains access to the original exported binding and observes updates made by the exporting module.
>
> Circular dependencies occur when modules depend on each other directly or indirectly. They are not inherently invalid, but they can cause TDZ errors when one module accesses another module's lexical export before it has been initialized.
>
> JavaScript first establishes the module dependency graph and bindings, then evaluates modules according to their dependencies. During a circular evaluation, a module may access an imported binding whose initialization has not yet occurred, resulting in a ReferenceError.
>
> In enterprise applications, I address these issues by reducing circular dependencies, extracting shared functionality, using dependency injection, avoiding top-level side effects, and reviewing barrel exports.
>
> I also distinguish function declarations from `const` arrow functions because their initialization behavior during module instantiation is different.

**Quick revision:** Live bindings explain *what an import refers to*. TDZ explains *when that binding can safely be accessed*. Circular dependencies expose the difference between those two concepts.
