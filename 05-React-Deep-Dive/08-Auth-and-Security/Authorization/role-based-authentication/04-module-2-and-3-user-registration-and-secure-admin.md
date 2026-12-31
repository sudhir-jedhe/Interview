# **Module 2 and 3 – User Registration and Secure Admin Creation**

We'll implement both modules with a clear separation:

- **Normal registration:** Anyone can register, but the backend assigns only the default `User` role.
- **Initial Admin creation:** Only an authorized deployment or setup process can create the first Admin. There will be no public Admin registration endpoint.
- **Password security:** Hash passwords using bcrypt. Never email users their actual password.

## **1. Registration flow**

**React Registration Form**

Name, email, password

**POST /api/auth/register**

Validate request data

**Node.js Registration Service**

Hash password + assign default User role

**MongoDB**

Save user with assigned role

## **2. Install dependencies**

```bash
npm install express mongoose bcrypt jsonwebtoken dotenv zod
npm install --save-dev nodemon
```

Example environment configuration:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/rbac_project
ACCESS_SECRET=replace_with_a_long_random_secret
```

Keep secrets outside source control. Use a secrets manager in production.

## **3. Registration validation**

Create `validators/authValidator.js`.

```javascript

const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  password: z.string().min(12).max(128),
});

module.exports = { registerSchema };

```

This validates incoming data before it reaches the database. Password length is enforced without imposing arbitrary composition rules.

## **4. Registration service**

Create `services/authService.js`.

```javascript

const bcrypt = require("bcrypt");
const User = require("../models/User");
const Role = require("../models/Role");

const registerUser = async ({ name, email, password }) => {
  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  // The role is selected by the server, never by the client.
  const defaultRole = await Role.findOne({
    slug: "user",
    isActive: true,
  });

  if (!defaultRole) {
    const error = new Error("Default role is not configured");
    error.statusCode = 500;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    roles: [defaultRole._id],
    directPermissions: [],
  });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    roles: [defaultRole.name],
  };
};

module.exports = { registerUser };

```

**Important:** The database's unique email index is the final protection against concurrent duplicate registrations. The initial `findOne()` check improves the error message but cannot prevent a race by itself.

## **5. Registration controller**

Create `controllers/authController.js`.

```javascript

const { registerSchema } = require("../validators/authValidator");
const { registerUser } = require("../services/authService");

const register = async (req, res, next) => {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: "Invalid registration data",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const user = await registerUser(validation.data);

    return res.status(201).json({
      message: "Registration successful",
      user,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email is already registered",
      });
    }

    next(error);
  }
};

module.exports = { register };

```

## **6. Registration route**

Create `routes/authRoutes.js`.

```javascript

const express = require("express");
const { register } = require("../controllers/authController");

const router = express.Router();

router.post("/register", register);

module.exports = router;

```

In `app.js`:

```javascript

const express = require("express");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(express.json({ limit: "20kb" }));

app.use("/api/auth", authRoutes);

app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.statusCode || 500).json({
    message:
      err.statusCode && err.statusCode < 500
        ? err.message
        : "Internal server error",
  });
});

module.exports = app;

```

## **7. Seed the default User role**

Before registration can work, create the default role.

Create `scripts/seedRoles.js`.

```javascript

require("dotenv").config();

const mongoose = require("mongoose");
const Role = require("../models/Role");

async function seedRoles() {
  await mongoose.connect(process.env.MONGO_URI);

  await Role.updateOne(
    { slug: "user" },
    {
      $setOnInsert: {
        name: "User",
        slug: "user",
        description: "Default registered user",
        permissions: [],
        isSystemRole: true,
        isActive: true,
      },
    },
    { upsert: true }
  );

  console.log("Default User role is ready");

  await mongoose.disconnect();
}

seedRoles().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exitCode = 1;
});

```

Run:

```bash
node scripts/seedRoles.js
```

## **8. Module 3 – Secure initial Admin creation**

Do not expose an endpoint such as:

```javascript
POST /api/auth/register-admin
```

Instead, create a command-line bootstrap script that an authorized operator runs during deployment.

Create `scripts/bootstrapAdmin.js`.

```javascript

require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("../models/User");
const Role = require("../models/Role");

async function bootstrapAdmin() {
  const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!MONGO_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Missing bootstrap environment variables");
  }

  await mongoose.connect(MONGO_URI);

  const email = ADMIN_EMAIL.toLowerCase().trim();

  // Never silently replace an existing administrator.
  const existingAdmin = await User.findOne({
    email,
  }).populate("roles");

  if (existingAdmin) {
    throw new Error("Admin account already exists");
  }

  let adminRole = await Role.findOne({
    slug: "admin",
  });

  if (!adminRole) {
    adminRole = await Role.create({
      name: "Admin",
      slug: "admin",
      description: "System administrator",
      permissions: [],
      isSystemRole: true,
      isActive: true,
    });
  }

  const hashedPassword = await bcrypt.hash(
    ADMIN_PASSWORD,
    12
  );

  await User.create({
    name: "System Administrator",
    email,
    password: hashedPassword,
    roles: [adminRole._id],
    directPermissions: [],
  });

  console.log("Initial Admin account created");
}

bootstrapAdmin()
  .catch(console.error)
  .finally(async () => {
    await mongoose.disconnect();
  });

```

Run this script only in a controlled environment with securely supplied environment variables:

```bash
ADMIN_EMAIL=admin@example.com \
ADMIN_PASSWORD='your-strong-unique-password' \
node scripts/bootstrapAdmin.js
```

For production, also protect this process with deployment access controls, and avoid keeping the password in shell history or logs. The script should be run once; subsequent administrator creation should go through an authenticated, audited administrative workflow.

## **9. React registration integration**

Install Axios:

```bash
npm install axios
```

Create `services/api.js`:

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 10000,
});

export default api;
```

Create `Register.jsx`:

```javascript

import { useState } from "react";
import api from "./services/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await api.post(
        "/auth/register",
        form
      );

      setMessage(response.data.message);

      setForm({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        minLength={12}
        required
      />

      <button disabled={loading}>
        {loading ? "Registering..." : "Register"}
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}

```

## **10. Test the registration API**

Expected result

**Request**

```http
POST /api/auth/register
Content-Type: application/json
```

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "StrongPassword123"
}
```

**Response – 201 Created**

```json
{
  "message": "Registration successful",
  "user": {
    "id": "675abc123",
    "name": "John",
    "email": "john@example.com",
    "roles": ["User"]
  }
}
```

The client cannot choose `Admin` by sending this:

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "StrongPassword123",
  "roles": ["Admin"],
  "permissions": ["*"]
}
```

The backend ignores those extra fields because the validation schema accepts only the registration fields.

## **11. Senior-level security checklist**

Before moving on, remember these additional production requirements:

- Rate-limit registration and login endpoints.
- Add email verification and account activation.
- Use generic authentication errors where appropriate.
- Use HTTPS.
- Add CSRF protection if authentication uses cookies.
- Never return password hashes or sensitive user fields.
- Protect the initial admin bootstrap process.
- Add monitoring for repeated registration attempts.

## **Module 2 and 3 – Interview questions**

1. Why should the backend assign the default role instead of accepting a role from React?
2. Why is checking whether an email exists before inserting insufficient to prevent duplicates?
3. Why should initial Admin creation be a deployment operation rather than a public API?
4. How would you prevent two administrators from simultaneously creating conflicting role assignments?
5. What happens if the default User role is deleted while registration requests are running?

**Next: Module 4 – User Login with JWT Token.**

We'll implement password verification, access-token generation, refresh-token handling, secure cookies, and login response design.

