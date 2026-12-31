# **15. Senior React Developer Interview Questions**

These are scenario-based questions that test whether you can apply architecture concepts in real applications.

## **Architecture and Microfrontends**

**Q1.** Your React application has 30 developers working on one codebase. Builds are slow, and teams frequently conflict with each other. How would you improve the architecture?

Expected discussion:

- Modular monolith.
- Feature-based structure.
- Clear ownership boundaries.
- Monorepo build optimization.
- Shared component libraries.
- Microfrontend evaluation only if independent deployment is needed.

**Q2.** Your Payments team wants to deploy independently from your Banking Shell. How would you design the architecture?

Expected discussion:

- Microfrontend architecture.
- Host and remote applications.
- Module Federation or another integration approach.
- Shared React dependencies.
- Authentication integration.
- Error boundaries and fallback UI.
- Independent CI/CD.

**Q3.** When would you avoid microfrontends?

Expected discussion:

- Small teams.
- Simple applications.
- No independent deployment requirement.
- Excessive runtime integration complexity.
- Duplicate dependencies and performance overhead.

## **Feature Architecture and Clean Architecture**

**Q4.** Your Payments feature requires API integration, validation, and reusable business rules. How would you structure it?

Expected discussion:

- Feature-based folders.
- Presentation components.
- Custom hooks.
- Application use cases.
- Domain validation.
- Repository abstraction.
- Infrastructure API implementation.

**Q5.** Your company changes from REST APIs to GraphQL. How can you minimize changes to the UI and business logic?

Expected discussion:

- Repository abstraction.
- Dependency inversion.
- API adapters.
- Application use cases.
- Keep transport-specific code in infrastructure.

**Q6.** A developer has placed all application logic inside `App.jsx`. How would you refactor it?

Expected discussion:

- Separate routing and providers.
- Extract feature modules.
- Extract custom hooks.
- Move API requests to services.
- Move business rules to domain/application layers.
- Add tests.

## **SOLID and Component Design**

**Q7.** One component contains form validation, API calls, table rendering, and file export. Which SOLID principle is violated?

Expected answer: Primarily Single Responsibility Principle.

**Q8.** A reusable Button component contains 20 different business-specific conditions. How would you improve it?

Expected discussion:

- Open/Closed Principle.
- Composition.
- Variants.
- Slots/children.
- Separate business behavior from generic UI.

**Q9.** A component receives 25 props, but uses only four. Which principle would help?

Expected answer: Interface Segregation Principle.

**Q10.** Your business service directly uses `fetch`, making unit testing difficult. What would you change?

Expected discussion:

- Dependency Inversion.
- Inject HTTP client or repository.
- Mock the dependency during tests.

## **React Design Patterns**

**Q11.** You have multiple components using the same API loading and error-handling logic. What would you use?

Expected answer: Custom Hook or a shared data-fetching abstraction.

**Q12.** You need a reusable Tabs component where the consumer controls the order and layout of child components. Which pattern is appropriate?

Expected answer: Compound Components.

**Q13.** You need to enhance several components with common behavior without changing their original implementation. Which pattern can help?

Expected answer: Higher-Order Component.

**Q14.** You need to reuse mouse-tracking logic while allowing the consumer to control the rendered UI. Which pattern would you use?

Expected answer: Render Props, although a custom hook is often simpler in modern React.

**Q15.** When would you prefer a Custom Hook over an HOC?

Expected discussion:

- Reuse stateful logic.
- Avoid wrapper nesting.
- Direct access to values and callbacks.
- Better composition in function components.

## **Dependency Injection and Design Systems**

**Q16.** You need to use different API implementations in production and testing. How would you design it?

Expected discussion:

- Dependency injection.
- Repository interface.
- Production HTTP implementation.
- Mock repository in tests.

**Q17.** Five teams are building different UI modules and each has its own button, input, and modal components. How would you solve this?

Expected discussion:

- Centralized design system.
- Design tokens.
- Shared component library.
- Storybook.
- Versioning and governance.
- Accessibility standards.

## **Monorepos and Scalability**

**Q18.** Your company has three React applications that share components and utilities. Would you introduce a monorepo?

Expected discussion:

- Shared package ownership.
- Workspace dependencies.
- Centralized linting and TypeScript configuration.
- Build caching.
- CI/CD affected-project execution.

**Q19.** What is the difference between Nx and Turborepo?

Expected discussion:

- Both provide monorepo task orchestration and caching.
- Nx provides a broader workspace platform with project graph, generators, and architectural tooling.
- Turborepo focuses on efficient task execution and caching.

**Q20.** Can you use Module Federation and a Monorepo together?

Expected answer: Yes. A monorepo can contain independently built microfrontends and shared packages. Module Federation can integrate the independently built applications at runtime.

