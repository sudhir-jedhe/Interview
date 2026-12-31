# **9. How would you secure a CI/CD pipeline against secret leakage and supply-chain attacks?**

## **Problem**

Your application pipeline might contain:

```plaintext
Developer
   |
   v
GitHub Repository
   |
   v
CI/CD Pipeline
   |
   v
Build
   |
   v
Test
   |
   v
Docker Image
   |
   v
Production Deployment
```

An attacker might compromise:

- GitHub credentials.
- Build dependencies.
- CI/CD secrets.
- Docker images.
- Deployment permissions.
- Third-party GitHub Actions.

## **Security measures**

### **1. Protect source code**

- Enable branch protection.
- Require pull-request reviews.
- Require successful CI checks.
- Enable MFA for repository accounts.
- Restrict repository permissions.
- Scan commits for secrets.

### **2. Secure CI/CD secrets**

Never store production credentials directly in workflow files.

Use:

- GitHub Actions Secrets.
- AWS Secrets Manager.
- Short-lived cloud credentials.
- OIDC-based authentication.

### **3. Use OIDC instead of long-lived AWS credentials**

OIDC allows GitHub Actions to obtain temporary AWS credentials using an IAM trust relationship.

Conceptually:

**GitHub Actions**

**OIDC Identity Token**

**AWS IAM Trust Validation**

**Temporary AWS Credentials**

Example GitHub Actions workflow:

```yaml
name: Deploy

on:
  push:
    branches:
      - main

permissions:
  contents: read
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Configure AWS Credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ secrets.AWS_ROLE_ARN }}
          aws-region: ap-south-1

      - name: Build
        run: npm ci && npm run build

      - name: Deploy
        run: echo "Deploy application"
```

For production, pin third-party actions to verified full commit SHAs, not just mutable version tags.

Also configure the AWS trust policy to restrict the repository, branch or protected environment, and workflow identity.

### **4. Dependency security**

Run dependency scans:

```bash
npm audit
```

Use:

- Dependabot.
- Snyk.
- Software Composition Analysis (SCA).
- Lockfile verification.
- Container image scanning.

### **5. Container security**

- Use minimal base images.
- Run containers as non-root.
- Scan images for vulnerabilities.
- Avoid embedding secrets in image layers.
- Sign container images.
- Verify signatures during deployment.

### **6. Deployment security**

- Separate Dev, QA, and Production permissions.
- Require approval for production deployments.
- Restrict production deployment identities.
- Maintain deployment audit logs.
- Use rollback mechanisms.

**Senior-level interview takeaway:** I would implement least-privilege IAM, OIDC federation, protected branches, dependency scanning, signed artifacts, immutable build versions, and environment-specific deployment approvals.

