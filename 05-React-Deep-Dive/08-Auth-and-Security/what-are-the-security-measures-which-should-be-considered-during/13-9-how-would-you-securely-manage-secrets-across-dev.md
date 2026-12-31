# **9. How would you securely manage secrets across Dev, QA, and Production?**

## **Problem**

A typical application requires different credentials for each environment.

| Secret          | Dev        | QA        | Production        |
| --------------- | ---------- | --------- | ----------------- |
| Database URL    | Dev DB     | QA DB     | Production DB     |
| JWT secret      | Dev secret | QA secret | Production secret |
| Redis URL       | Dev Redis  | QA Redis  | Production Redis  |
| Payment API key | Sandbox    | Test      | Live              |
| Encryption key  | Dev key    | QA key    | Production key    |

We must prevent production secrets from leaking into development or frontend code.

## **Recommended architecture**

**CI/CD Pipeline**

**Development**

Dev secrets

**QA**

QA secrets

**Production**

Production secrets

Each environment has isolated credentials and access policies.

## **Step 1: Local development**

Use environment variables.

```env
NODE_ENV=development
DATABASE_URL=postgres://localhost/dev
JWT_SECRET=local-development-secret
```

Add `.env` to `.gitignore`.

```gitignore
.env
.env.*
!.env.example
```

Commit only a placeholder template:

```env
DATABASE_URL=
JWT_SECRET=
```

## **Step 2: Production secret management**

For AWS, use AWS Secrets Manager.

It supports:

- Secure secret storage.
- Access control through IAM.
- Secret rotation integrations.
- Auditing through AWS CloudTrail.
- Programmatic retrieval.

Example:

```javascript
import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from "@aws-sdk/client-secrets-manager";

const client = new SecretsManagerClient({
  region: process.env.AWS_REGION,
});

async function getSecrets() {
  const response = await client.send(
    new GetSecretValueCommand({
      SecretId: "production/my-app",
    }),
  );

  return JSON.parse(response.SecretString);
}
```

Use an IAM role assigned to the application rather than hardcoded AWS access keys.

## **Step 3: Security practices**

1. Never commit secrets to Git.
2. Never expose secrets in React environment variables.
3. Use separate credentials for every environment.
4. Restrict who can read production secrets.
5. Rotate credentials periodically and after suspected compromise.
6. Never print secrets in application logs.
7. Use short-lived cloud credentials where possible.
8. Audit secret access.
9. Restrict access in CI/CD pipelines.
10. Ensure backups of secrets are appropriately protected.

### **Important React consideration**

For Vite:

```env
VITE_API_URL=https://api.example.com
```

This is acceptable because the API URL is not a secret.

But:

```env
VITE_SECRET_KEY=super-secret
```

This is unsafe because variables exposed to the frontend bundle can be inspected by users.

**Senior interview takeaway:** Secrets belong on trusted server-side infrastructure, not in browser code. Environment separation, IAM, rotation, and auditability are essential.

