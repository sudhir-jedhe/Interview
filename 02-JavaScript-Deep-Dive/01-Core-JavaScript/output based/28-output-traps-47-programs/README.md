# JavaScript Output Traps — 47 Mini-Programs

> Split from `28-function-overwriting-vs-variable-assignment-screenshot.md` into **48** individual program files (**SHA-256 verified, 0 bytes lost**).

| # | File | Program / Section | Size |
| :-: | :--- | :--- | ---: |
| 0 | [00-intro-preamble.md](00-intro-preamble.md) | Overview / Preamble | 80 B |
| 1 | [01-function-overwriting-vs-variable-assignment.md](01-function-overwriting-vs-variable-assignment.md) | 1. Function Overwriting vs Variable Assignment (`Screenshot 2026-08-24 at 5.41.51 AM`) | 632 B |
| 2 | [02-array-element-mutation-via-reference.md](02-array-element-mutation-via-reference.md) | 2. Array Element Mutation via Reference (`Screenshot 2026-08-24 at 5.45.39 AM`) | 414 B |
| 3 | [03-event-loop-settimeout-vs-synchronous-log.md](03-event-loop-settimeout-vs-synchronous-log.md) | 3. Event Loop (`setTimeout` vs Synchronous Log) (`Screenshot 2026-08-24 at 5.42.36 AM`) | 446 B |
| 4 | [04-mutating-const-object-properties.md](04-mutating-const-object-properties.md) | 4. Mutating `const` Object Properties (`Screenshot 2026-08-24 at 5.42.41 AM`) | 416 B |
| 5 | [05-synchronous-promise-executor.md](05-synchronous-promise-executor.md) | 5. Synchronous Promise Executor (`Screenshot 2026-08-24 at 5.42.20 AM`) | 389 B |
| 6 | [06-array-shallow-copy-via-slice.md](06-array-shallow-copy-via-slice.md) | 6. Array Shallow Copy via `slice()` (`Screenshot 2026-08-24 at 5.41.59 AM`) | 392 B |
| 7 | [07-the-delete-operator-on-variables.md](07-the-delete-operator-on-variables.md) | 7. The `delete` Operator on Variables (`Screenshot 2026-08-24 at 5.44.09 AM`) | 645 B |
| 8 | [08-duplicate-keys-in-object-literal.md](08-duplicate-keys-in-object-literal.md) | 8. Duplicate Keys in Object Literal (`Screenshot 2026-08-24 at 5.43.02 AM`) | 349 B |
| 9 | [09-object-method-this-context.md](09-object-method-this-context.md) | 9. Object Method `this` Context (`Screenshot 2026-08-24 at 5.45.11 AM`) | 393 B |
| 10 | [10-var-vs-let-block-scoping.md](10-var-vs-let-block-scoping.md) | 10. `var` vs `let` Block Scoping (`Screenshot 2026-08-24 at 5.43.18 AM`) | 535 B |
| 11 | [11-string-immutability.md](11-string-immutability.md) | 1. String Immutability (`Screenshot 2026-08-24 at 5.42.48 AM`) | 432 B |
| 12 | [12-object-property-mutation-via-reference.md](12-object-property-mutation-via-reference.md) | 2. Object Property Mutation via Reference (`Screenshot 2026-08-24 at 5.45.31 AM`) | 409 B |
| 13 | [13-synchronous-cleartimeout.md](13-synchronous-cleartimeout.md) | 3. Synchronous `clearTimeout` (`Screenshot 2026-08-24 at 5.43.13 AM`) | 407 B |
| 14 | [14-relational-operator-chaining.md](14-relational-operator-chaining.md) | 4. Relational Operator Chaining (`Screenshot 2026-08-24 at 5.44.51 AM`) | 426 B |
| 15 | [15-string-length-property-immutability.md](15-string-length-property-immutability.md) | 5. String `.length` Property Immutability (`Screenshot 2026-08-24 at 5.42.27 AM`) | 357 B |
| 16 | [16-object-freeze.md](16-object-freeze.md) | 6. `Object.freeze()` (`Screenshot 2026-08-24 at 5.42.16 AM`) | 460 B |
| 17 | [17-deleting-an-array-element.md](17-deleting-an-array-element.md) | 7. Deleting an Array Element (`Screenshot 2026-08-24 at 5.42.45 AM`) | 398 B |
| 18 | [18-reference-retained-in-array.md](18-reference-retained-in-array.md) | 8. Reference Retained in Array (`Screenshot 2026-08-24 at 5.42.03 AM`) | 487 B |
| 19 | [19-making-x-1-x-2-x-3-true.md](19-making-x-1-x-2-x-3-true.md) | 9. Making `(x == 1 && x == 2 && x == 3)` True (`Screenshot 2026-08-24 at 5.43.44 AM`) | 534 B |
| 20 | [20-var-in-a-for-loop-with-settimeout.md](20-var-in-a-for-loop-with-settimeout.md) | 10. `var` in a `for` Loop with `setTimeout` (`Screenshot 2026-08-24 at 5.43.49 AM`) | 660 B |
| 21 | [21-string-length-immutability.md](21-string-length-immutability.md) | 1. String `.length` Immutability (`Screenshot 2026-08-24 at 5.45.14 AM`) | 418 B |
| 22 | [22-implicit-global-assignment-addition.md](22-implicit-global-assignment-addition.md) | 2. Implicit Global Assignment & Addition (`Screenshot 2026-08-24 at 5.44.46 AM`) | 337 B |
| 23 | [23-array-addition-string-coercion.md](23-array-addition-string-coercion.md) | 3. Array Addition String Coercion (`Screenshot 2026-08-24 at 5.44.58 AM`) | 397 B |
| 24 | [24-function-default-parameters-with-null.md](24-function-default-parameters-with-null.md) | 4. Function Default Parameters with `null` (`Screenshot 2026-08-24 at 5.41.55 AM`) | 451 B |
| 25 | [25-postfix-increment-addition.md](25-postfix-increment-addition.md) | 5. Postfix Increment Addition (`Screenshot 2026-08-24 at 5.43.21 AM`) | 329 B |
| 26 | [26-iife-with-boolean-type-coercion.md](26-iife-with-boolean-type-coercion.md) | 6. IIFE with Boolean Type Coercion (`Screenshot 2026-08-24 at 5.42.52 AM`) | 369 B |
| 27 | [27-string-primitive-immutability.md](27-string-primitive-immutability.md) | 7. String Primitive Immutability (`Screenshot 2026-08-24 at 5.43.40 AM`) | 359 B |
| 28 | [28-array-to-string-loose-equality.md](28-array-to-string-loose-equality.md) | 8. Array to String Loose Equality (`Screenshot 2026-08-24 at 5.44.32 AM`) | 383 B |
| 29 | [29-variable-scope-undeclared-assignment.md](29-variable-scope-undeclared-assignment.md) | 9. Variable Scope & Undeclared Assignment (`Screenshot 2026-08-24 at 5.42.34 AM`) | 456 B |
| 30 | [30-hoisting-with-var-and-nan-increment.md](30-hoisting-with-var-and-nan-increment.md) | 10. Hoisting with `var` and `NaN` Increment (`Screenshot 2026-08-24 at 5.42.30 AM`) | 501 B |
| 31 | [31-nan-equality.md](31-nan-equality.md) | 1. `NaN` Equality (`Screenshot 2026-08-24 at 5.45.18 AM`) | 459 B |
| 32 | [32-postfix-increment-addition.md](32-postfix-increment-addition.md) | 2. Postfix Increment Addition (`Screenshot 2026-08-24 at 5.41.47 AM`) | 329 B |
| 33 | [33-postfix-and-prefix-increment.md](33-postfix-and-prefix-increment.md) | 3. Postfix and Prefix Increment (`Screenshot 2026-08-24 at 5.43.35 AM` / `5.45.07 AM`) | 406 B |
| 34 | [34-var-hoisting-from-dead-code-block.md](34-var-hoisting-from-dead-code-block.md) | 4. `var` Hoisting from Dead Code Block (`Screenshot 2026-08-24 at 5.43.09 AM`) | 465 B |
| 35 | [35-empty-array-vs-boolean-loose-equality.md](35-empty-array-vs-boolean-loose-equality.md) | 5. Empty Array vs Boolean Loose Equality (`Screenshot 2026-08-24 at 5.42.59 AM`) | 443 B |
| 36 | [36-string-replace-method.md](36-string-replace-method.md) | 6. String `.replace()` Method (`Screenshot 2026-08-24 at 5.45.54 AM`) | 377 B |
| 37 | [37-push-return-value.md](37-push-return-value.md) | 7. `.push()` Return Value (`Screenshot 2026-08-24 at 5.44.12 AM`) | 466 B |
| 38 | [38-sparse-array-iteration-with-foreach.md](38-sparse-array-iteration-with-foreach.md) | 8. Sparse Array Iteration with `.forEach()` (`Screenshot 2026-08-24 at 5.44.02 AM`) | 483 B |
| 39 | [39-array-in-place-mutation-with-reverse.md](39-array-in-place-mutation-with-reverse.md) | 9. Array In-Place Mutation with `.reverse()` (`Screenshot 2026-08-24 at 5.43.31 AM`) | 495 B |
| 40 | [40-x-substring-5-1.md](40-x-substring-5-1.md) | 1. `x.substring(5, 1)` (`Screenshot 2026-08-24 at 5.42.56 AM`) | 440 B |
| 41 | [41-operator-precedence.md](41-operator-precedence.md) | 2. Operator Precedence (`Screenshot 2026-08-24 at 5.46.17 AM` & `5.46.12 AM`) | 302 B |
| 42 | [42-arrow-function-and-this-context.md](42-arrow-function-and-this-context.md) | 3. Arrow Function and `this` Context (`Screenshot 2026-08-24 at 5.46.03 AM`) | 453 B |
| 43 | [43-var-hoisting-with-postfix-increment.md](43-var-hoisting-with-postfix-increment.md) | 4. `var` Hoisting with Postfix Increment (`Screenshot 2026-08-24 at 5.44.05 AM`) | 345 B |
| 44 | [44-nan-strict-equality.md](44-nan-strict-equality.md) | 5. `NaN` Strict Equality (`Screenshot 2026-08-24 at 5.43.25 AM`) | 298 B |
| 45 | [45-string-subtraction-coercion.md](45-string-subtraction-coercion.md) | 6. String Subtraction Coercion (`Screenshot 2026-08-24 at 5.45.50 AM`) | 365 B |
| 46 | [46-array-and-logical-not-coercion.md](46-array-and-logical-not-coercion.md) | 7. Array and Logical NOT Coercion (`Screenshot 2026-08-24 at 5.45.02 AM`) | 402 B |
| 47 | [47-addition-with-string-concatenation.md](47-addition-with-string-concatenation.md) | 8. Addition with String Concatenation (`Screenshot 2026-08-24 at 5.44.55 AM`) | 311 B |
