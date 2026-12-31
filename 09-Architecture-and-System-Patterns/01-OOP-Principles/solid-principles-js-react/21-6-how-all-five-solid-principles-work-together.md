# **6. How all five SOLID principles work together**

Let's consider a real-world enterprise insurance application.

Suppose you are building a policy management platform.

## **Insurance policy management architecture**

**Policy Management UI**

React components and custom hooks

**Policy Business Services**

Policy calculation and eligibility rules

Depends on abstractions

**Repository contract**

REST API

Mock / Cache

**Where SOLID applies**

1. **SRP:** Separate policy UI, API communication, and premium calculations.
2. **OCP:** Add new policy types without rewriting existing calculation logic.
3. **LSP:** Different policy implementations honor their common behavioral contracts.
4. **ISP:** Separate interfaces for policy viewing, purchasing, and cancellation.
5. **DIP:** Business services depend on repository contracts rather than REST implementation details.

## **7. SOLID principles – Quick comparison**

| Principle | Problem it prevents                    | React/JavaScript example                          |
| --------- | -------------------------------------- | ------------------------------------------------- |
| SRP       | Too many responsibilities              | Split UI, services, and business logic            |
| OCP       | Repeated modification of existing code | Strategy and component registries                 |
| LSP       | Invalid substitutability               | Components and implementations honoring contracts |
| ISP       | Unnecessary dependencies               | Small focused props and TypeScript interfaces     |
| DIP       | Tight coupling                         | Inject repositories and services                  |

