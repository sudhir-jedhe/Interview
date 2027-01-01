# Configure environment variables

In a React application, environment variables help manage configuration separately for **development, testing, staging, and production** without changing application code.

For example, API URLs, feature flags, analytics keys, and other environment-specific settings can be configured independently.

## **1. Configure environment variables**

The configuration depends on the build tool.

**Create React App (CRA)**

Use `.env` files with the `REACT_APP_` prefix.

```plaintext
.env.development
.env.staging
.env.production
```

Example:

```env
# .env.development
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

```env
# .env.staging
REACT_APP_API_URL=https://staging-api.example.com
REACT_APP_ENV=staging
```

```env
# .env.production
REACT_APP_API_URL=https://api.example.com
REACT_APP_ENV=production
```

Access variables in React:

```javascript
const apiUrl = process.env.REACT_APP_API_URL;

function App() {
  return <div>Environment: {process.env.REACT_APP_ENV}</div>;
}
```

**Vite**

Vite uses the `VITE_` prefix and `import.meta.env`.

```env
# .env.development
VITE_API_URL=http://localhost:5000/api
```

```env
# .env.production
VITE_API_URL=https://api.example.com
```

Access them using:

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## **2. Configure deployment commands**

For Vite:

```json
{
  "scripts": {
    "dev": "vite",
    "build:staging": "vite build --mode staging",
    "build:production": "vite build --mode production"
  }
}
```

For Create React App:

```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build"
  }
}
```

CRA automatically uses the appropriate environment file based on the build command and `NODE_ENV`.

## **3. Configure variables in CI/CD pipelines**

In real-world projects, environment variables can also be configured in deployment platforms such as Jenkins, GitHub Actions, GitLab CI, or cloud hosting services.

Example workflow:

**Development**

Local API and development configuration

**CI/CD pipeline**

Select environment and inject configuration

**Testing**

Test API

**Staging**

Staging API

**Production**

Live API

For example, a CI/CD pipeline can provide different API URLs and feature flags during each deployment.

## **4. Important security considerations**

- Never store passwords, private API keys, database credentials, or secret tokens in frontend environment variables.
- React environment variables are generally embedded into the client-side bundle and can be inspected by users.
- Prefixes such as `REACT_APP_` and `VITE_` do not make variables secret.
- Store sensitive credentials in backend environment variables or a secrets manager.
- Add `.env` files containing local secrets to `.gitignore`.
- Maintain `.env.example` with variable names but no sensitive values.

## **5. Real-world banking application example**

Suppose you are developing a banking application with separate environments:

| Environment | API URL                | Purpose                    |
| ----------- | ---------------------- | -------------------------- |
| Development | `localhost:5000`       | Local development          |
| Testing     | `test-api.bank.com`    | QA testing                 |
| Staging     | `staging-api.bank.com` | Business validation        |
| Production  | `api.bank.com`         | Live customer transactions |

When deploying the application, the correct API endpoint is selected for that environment.

This avoids manually modifying API URLs in React components.

## **6. Senior-level best practices**

1. Keep environment-specific configuration outside application logic.
2. Use a centralized configuration module instead of accessing environment variables throughout components.
3. Validate required variables during the build.
4. Keep sensitive information on the backend.
5. Use CI/CD secrets and protected environment variables.
6. Avoid committing environment-specific secrets to Git.
7. Consider runtime configuration if the same built artifact must be promoted across environments without rebuilding.

Example centralized configuration:

```javascript
// config.js
export const config = {
  apiUrl: import.meta.env.VITE_API_URL,
  environment: import.meta.env.MODE,
  enableNewDashboard:
    import.meta.env.VITE_ENABLE_NEW_DASHBOARD === "true"
};
```

Usage:

```javascript
import { config } from "./config";

fetch(`${config.apiUrl}/accounts`);
```

## **Interview-ready answer**

"In my React projects, I configure environment-specific variables using `.env` files or CI/CD environment variables. For example, development, staging, and production environments have different API endpoints and feature flags.

I use the appropriate prefixes, such as `REACT_APP_` in Create React App or `VITE_` in Vite, and access them through the respective environment APIs.

I maintain a centralized configuration file, validate required variables, and ensure sensitive credentials are never exposed in the frontend bundle. For enterprise deployments, I also consider runtime configuration so the same build artifact can be promoted across multiple environments."

**Important senior-level distinction:** Build-time environment variables are fixed when the frontend bundle is built. If you want to deploy the exact same bundle to staging and production, use runtime configuration served by the deployment environment rather than rebuilding with different values.
