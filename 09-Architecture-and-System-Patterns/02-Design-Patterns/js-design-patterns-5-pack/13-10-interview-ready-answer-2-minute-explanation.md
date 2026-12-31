# **10. Interview-ready answer (2-minute explanation)**

If the interviewer asks, **"Which design patterns do you use in JavaScript and React applications?"**, you can explain:

> I use design patterns depending on the architectural problem rather than applying them everywhere.
>
> I use the Singleton Pattern for shared services such as logging or application configuration, while being careful about shared mutable state.
>
> I use the Factory Pattern when object creation depends on runtime conditions, such as creating different payment handlers or dashboard widgets.
>
> I use the Observer Pattern when multiple subscribers need to react to changes in shared data. In React, this can be implemented using state subscriptions or external stores with `useSyncExternalStore`.
>
> I use the Strategy Pattern when different algorithms need to be interchangeable, such as payment processing, discount calculation, or tax calculation.
>
> Finally, I use Dependency Injection to reduce coupling between components and services. In React, I can inject dependencies through props, Context, or custom hooks.
>
> These patterns help improve separation of concerns, testability, reusability, and maintainability in enterprise applications.

## **11. Quick knowledge check**

**Senior-level mini quiz**

5/5 answered

**1. You need to create UPI, card, and net banking payment objects based on user selection. Which pattern is most suitable?**

Singleton

Factory

Observer

Observer

**Correct answer: Factory**

Factory centralizes object creation based on the selected payment type.

**2. Multiple React components should update when an external store changes. Which pattern describes this relationship?**

Strategy

Factory

Observer

Singleton

**Correct answer: Observer**

Observer describes notifying multiple registered subscribers when a subject changes.

**3. You need to switch between different tax calculation algorithms at runtime. Which pattern should you use?**

Strategy

Singleton

Factory

Dependency Injection

**Correct answer: Strategy**

Strategy encapsulates interchangeable algorithms and selects one at runtime.

**4. You want to replace a real API service with a mock during testing without changing the component. Which technique helps?**

Singleton

Dependency Injection

Observer

Factory only

**Correct answer: Dependency Injection**

Dependency Injection supplies the service from outside, allowing a mock implementation.

**5. Why can a module-level singleton be risky in server-side rendering?**

It cannot use imports

It always creates a new instance

It may share user-specific mutable state across requests

It prevents React rendering

**Correct answer: It may share user-specific mutable state across requests**

A server process may serve multiple users, so shared mutable singleton state can cause cross-request data leakage.

