# **11. Interview-ready answer (2-minute explanation)**

If the interviewer asks, **"What clean code principles do you follow in your React applications?"**, you can answer:

> I follow several clean-code principles to make applications maintainable and easy to extend.
>
> First, DRY: I avoid duplicating business logic by extracting reusable utilities, custom hooks, and components. However, I don't force abstractions when similar code represents different business rules.
>
> Second, KISS: I prefer simple, readable implementations over unnecessary nested conditions, complex abstractions, or redundant state.
>
> Third, YAGNI: I implement functionality based on actual requirements rather than building features for hypothetical future scenarios.
>
> Fourth, Separation of Concerns: I separate UI rendering, API communication, business logic, and state management into appropriate modules.
>
> Fifth, Composition over Inheritance: In React, I prefer reusable components, props, children, and custom hooks to build flexible functionality.
>
> Finally, when working on existing enterprise applications, I refactor incrementally. I identify code smells, protect existing behavior with tests, extract responsibilities, and validate the changes through regression testing.
>
> My goal is not just to write fewer lines of code, but to make the code understandable, testable, and maintainable for the entire development team.

## **12. Final revision sheet**

| Principle                    | Remember this                                   |
| ---------------------------- | ----------------------------------------------- |
| DRY                          | Don't duplicate business knowledge              |
| KISS                         | Keep implementations simple                     |
| YAGNI                        | Don't build unnecessary features                |
| Separation of Concerns       | Separate different responsibilities             |
| Composition over Inheritance | Combine reusable building blocks                |
| Refactoring                  | Improve internal code without changing behavior |

## **Senior developer mindset**

Clean code is not about making code look clever or creating the maximum number of reusable components.

It is about choosing the simplest architecture that correctly solves the current business problem while keeping future changes manageable.

**Recommended next topic:**

**2.18 – Enterprise React Architecture: Feature-Based Folder Structure, Layered Architecture, Clean Architecture, Reusable Components, Custom Hooks, Services, and State Management.**

