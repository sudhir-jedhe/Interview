# How would you architect a scalable and maintainable Node.js application?

### 61. How would you architect a scalable and maintainable Node.js application?

Use **Clean Architecture** or **Hexagonal Architecture** principles:

1. **Domain Layer:** Pure business entities and rules (no framework dependencies).
2. **Application Layer (Use Cases):** Business workflows orchestrating domain logic.
3. **Infrastructure Layer:** Concrete database implementations, external API clients, message brokers.
4. **Presentation Layer:** Controllers, routers, CLI handlers.

```text
src/
├── domain/            # Entities, domain exceptions
├── use-cases/         # Business logic
├── infrastructure/    # Database models, third-party clients
└── presentation/      # Express controllers, routers

```

---

