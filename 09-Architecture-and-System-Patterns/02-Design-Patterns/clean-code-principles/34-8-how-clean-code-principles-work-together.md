# **8. How Clean Code principles work together**

Let's consider a real-world financial planning application.

The application has modules for:

- Investment portfolio.
- Retirement planning.
- Tax calculation.
- Insurance planning.
- Cash flow management.

Here is how each principle applies:

| Principle                    | Practical implementation                                            |
| ---------------------------- | ------------------------------------------------------------------- |
| DRY                          | Reuse tax and investment calculation utilities                      |
| KISS                         | Keep calculation logic straightforward and readable                 |
| YAGNI                        | Avoid implementing unrequested financial planning features          |
| Separation of Concerns       | Separate UI, API, validation, and financial calculations            |
| Composition over Inheritance | Build reusable dashboard cards and layouts                          |
| Refactoring                  | Incrementally improve existing components without changing behavior |

**Important:** Clean Code and SOLID complement each other.

- SOLID helps establish good module and dependency boundaries.
- DRY avoids duplicated knowledge.
- KISS keeps implementations understandable.
- YAGNI prevents speculative complexity.
- Separation of Concerns organizes application responsibilities.
- Composition supports flexible reuse.

