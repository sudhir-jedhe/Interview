# **2. Deployment and SIT**

## **1️⃣7️⃣ How can you reduce deployment pipeline issues?**

A reliable CI/CD pipeline should detect problems before production deployment.

### **Recommended pipeline**

**1**

**Developer pushes code**

Git commit and pull request

**2**

**Static checks**

ESLint, TypeScript, formatting

**3**

**Automated tests**

Unit and integration tests

**4**

**Build and package**

Create immutable Docker image

**5**

**SIT deployment**

Integration testing with dependent services

**6**

**QA / UAT**

Functional and acceptance testing

**7**

**Production deployment**

Promote the same tested image

**8**

**Post-deployment verification**

Smoke tests, logs, metrics, rollback if necessary

### **Practical ways to reduce issues**

1. Automate unit, integration and end-to-end tests.
2. Keep environment configurations separate.
3. Use the same Docker image across SIT, QA and production.
4. Store secrets in a secret manager, not source code.
5. Run database migrations in a controlled manner.
6. Prevent simultaneous conflicting deployments.
7. Add smoke tests after deployment.
8. Use health checks and monitoring.
9. Use blue-green or canary deployment where appropriate.
10. Define a tested rollback strategy.

### **Example GitHub Actions pipeline**

```yaml
name: React Node CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22

      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
```

**Interview answer:** I reduce deployment failures through automated quality gates, environment parity, immutable artifacts, database migration checks, deployment approvals, smoke testing, monitoring and automated rollback.

## **1️⃣8️⃣ What is a SIT environment, and why is it important?**

SIT stands for **System Integration Testing**.

It is an environment where multiple application components and external systems are integrated and tested together.

### **Example: Banking application**

Imagine a customer purchases a mobile phone using a bank offer.

The system involves:

- React frontend.
- Node.js order service.
- Product service.
- Cart service.
- Payment service.
- Bank offer service.
- Database.

In SIT, we test whether these services communicate correctly.

**React Application**

**Node.js API / Gateway**

Cart Service

Offer Service

Payment Service

Order Service

**Database and external integrations**

### **Different environments**

| Environment | Purpose                           |
| ----------- | --------------------------------- |
| Development | Developer testing                 |
| SIT         | Service integration testing       |
| QA          | Functional and regression testing |
| UAT         | Business/user acceptance          |
| Production  | Live customer application         |

### **What do we test in SIT?**

- API-to-API communication.
- Authentication and authorization.
- Database integration.
- Third-party service integration.
- Request/response contracts.
- Error handling and timeouts.
- End-to-end business workflows.

**Interview answer:** SIT verifies that independently developed components work together correctly before the application moves to user acceptance testing or production.

