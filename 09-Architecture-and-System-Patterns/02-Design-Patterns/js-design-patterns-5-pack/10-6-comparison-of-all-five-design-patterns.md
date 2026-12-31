# **6. Comparison of all five design patterns**

| Pattern              | Main purpose                   | Real-world example                      |
| -------------------- | ------------------------------ | --------------------------------------- |
| Singleton            | One shared instance            | Logger, configuration                   |
| Factory              | Centralize object creation     | Payment object creation                 |
| Observer             | Notify multiple subscribers    | Account balance updates                 |
| Strategy             | Select an algorithm at runtime | Payment and tax calculation             |
| Dependency Injection | Supply dependencies externally | Inject API service into React component |

## **7. Which design pattern should you choose?**

| Requirement                                 | Suitable pattern     |
| ------------------------------------------- | -------------------- |
| Need one shared service instance            | Singleton            |
| Need to create different object types       | Factory              |
| Need automatic notifications to subscribers | Observer             |
| Need to switch between different algorithms | Strategy             |
| Need loosely coupled components/services    | Dependency Injection |

These patterns are not mutually exclusive. You can combine them in a single enterprise application.

For example, a banking application might use:

- Singleton-style shared API client.
- Factory for creating payment handlers.
- Observer for notifying dashboard subscribers.
- Strategy for calculating different loan interest models.
- Dependency Injection for supplying API and payment services to business logic.

