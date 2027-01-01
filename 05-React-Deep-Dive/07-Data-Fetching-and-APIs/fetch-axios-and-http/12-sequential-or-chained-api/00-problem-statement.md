# Scenario: The Dependent API Requirement

Structuring dependent (sequential or chained) API calls cleanly in React comes down to whether you want to manage them **imperatively inside an effect/event handler** or **declaratively using modern data-fetching hooks**.

Here are the standard, production-ready approaches depending on your architectural choices.

---

## Scenario: The Dependent API Requirement

Imagine a scenario where:

1. **API 1:** Fetch a user profile (`/api/user/123`).
2. **API 2:** Use `user.organizationId` from API 1 to fetch organization details (`/api/orgs/:id`).
3. **API 3:** Use `org.defaultProjectId` from API 2 to fetch project analytics (`/api/projects/:id/analytics`).

---

