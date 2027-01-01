# How would you set up a CI/CD pipeline for a Node.js application?

### 69. How would you set up a CI/CD pipeline for a Node.js application?

A standard GitHub Actions pipeline executes sequential stages:

1. **Lint & Test:** Run ESLint, Prettier check, and unit/integration tests with coverage thresholds.
2. **Security Audit:** Run `npm audit` or Snyk.
3. **Build:** Compile TypeScript to JavaScript.
4. **Containerize:** Build and tag a minimal multi-stage Docker image.
5. **Deploy:** Push image to registry and roll out to Kubernetes or ECS.

```yaml
# .github/workflows/deploy.yml
name: CI/CD Pipeline
on: [push]
jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --coverage

```

---

