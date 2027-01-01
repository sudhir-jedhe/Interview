# Create environment files

In a React application, you configure **environment variables** to use different settings for development, testing, staging, and production environments.

### **1. Create environment files**

For a Vite React application:

```plaintext
.env.development
.env.staging
.env.production
```

**.env.development**

```env
VITE_API_URL=http://localhost:5000/api
```

**.env.staging**

```env
VITE_API_URL=https://staging-api.example.com
```

**.env.production**

```env
VITE_API_URL=https://api.example.com
```

### **2. Access environment variables in React**

```javascript
const API_URL = import.meta.env.VITE_API_URL;

fetch(`${API_URL}/users`)
  .then(response => response.json())
  .then(data => console.log(data));
```

### **3. Configure build commands**

In `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "build:staging": "vite build --mode staging",
    "build:production": "vite build --mode production"
  }
}
```

Run:

```bash
npm run dev
npm run build:staging
npm run build:production
```

### **4. Important interview points**

- Use separate configurations for each environment.
- Store API URLs and public application settings in environment variables.
- Never expose passwords, API secrets, or private keys in frontend environment variables.
- Add local `.env` files containing secrets to `.gitignore`.
- CI/CD pipelines can inject environment-specific variables during builds.

**Senior-level interview answer:**

"I maintain separate environment configurations for development, staging, and production. I use environment variables to configure API endpoints and other application settings. During CI/CD deployment, the appropriate configuration is supplied for the target environment. I also ensure that sensitive credentials are never exposed in the React frontend."

**Important:** Vite environment variables are generally embedded at build time. If you want to promote the exact same build artifact across environments, use a runtime configuration file instead.
