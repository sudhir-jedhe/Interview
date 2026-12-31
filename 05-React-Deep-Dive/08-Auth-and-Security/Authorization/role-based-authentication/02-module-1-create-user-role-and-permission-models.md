# **Module 1 – Create User, Role and Permission models**

First, let's establish the correct database structure.

## **1. Recommended project structure**

```plaintext
rbac-project/
│
├── config/
│   └── database.js
│
├── models/
│   ├── User.js
│   ├── Role.js
│   ├── Permission.js
│   ├── Category.js
│   ├── Post.js
│   ├── RouterPermission.js
│   └── AuditLog.js
│
├── controllers/
├── middleware/
├── routes/
├── services/
├── utils/
├── validators/
├── app.js
└── server.js
```

## **2. Permission model**

A permission represents one specific action in the application.

Examples:

- `user:create`
- `user:read`
- `user:update`
- `user:delete`
- `post:create`
- `post:update`
- `post:delete`
- `permission:manage`

`models/Permission.js`

```javascript

const mongoose = require("mongoose");

const permissionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    resource: {
      type: String,
      required: true,
    },

    action: {
      type: String,
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "Permission",
  permissionSchema
);

```

## **3. Role model**

A role contains multiple permissions.

Example:

**Admin**

All application permissions

Example permissions

`user:create` · `user:update` · `post:delete` · `permission:manage`

**Editor**\
`post:create` · `post:update` · `post:read`

**Viewer**\
`post:read` · `user:read`

`models/Role.js`

```javascript

const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    permissions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Permission",
      },
    ],

    isSystemRole: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Role", roleSchema);

```

## **4. User model**

A user can have multiple roles and additional direct permissions.

The effective permissions will be calculated by combining role permissions and direct permissions.

`models/User.js`

```javascript

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    roles: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Role",
      },
    ],

    directPermissions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Permission",
      },
    ],

    isActive: {
      type: Boolean,
      default: true,
    },

    authorizationVersion: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);

```

**Why **`authorizationVersion`**?**

Suppose an administrator removes the `user:delete` permission from a user.

We increment their authorization version. This helps the backend identify stale authorization claims or cached permission data and force a refresh or reject stale credentials, depending on the authentication design.

## **5. Router Permission model**

This model maps an API route and HTTP method to a required permission.

`models/RouterPermission.js`

```javascript

const mongoose = require("mongoose");

const routerPermissionSchema = new mongoose.Schema(
  {
    route: {
      type: String,
      required: true,
    },

    method: {
      type: String,
      required: true,
      uppercase: true,
      enum: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    },

    permission: {
      type: String,
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

routerPermissionSchema.index(
  { route: 1, method: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "RouterPermission",
  routerPermissionSchema
);

```

For example:

| API              | Method | Permission    |
| ---------------- | ------ | ------------- |
| `/api/users`     | GET    | `user:read`   |
| `/api/users`     | POST   | `user:create` |
| `/api/users/:id` | PUT    | `user:update` |
| `/api/users/:id` | DELETE | `user:delete` |

Important: route permissions should be explicitly configured. An unknown or unmapped protected route must not automatically become accessible.

## **6. How the models relate**

**User**

Roles + direct permissions

**Role**

One or more assigned permissions

**Permission**

Resource + action

**RouterPermission**

Maps an API route and HTTP method to a required permission.

## **7. Important design decisions**

Before moving to registration and login:

1. Never allow public registration to create an Admin.
2. Never trust roles or permissions submitted by React.
3. Never return password hashes in API responses.
4. Protect role and permission changes with backend authorization.
5. Increment authorization versions when effective permissions change.
6. Use explicit permission checks for every protected operation.
7. Do not rely on frontend route protection as a security boundary.

**One additional point:** This first version uses a single-organization role model. If you later enable multiple tenants, roles and permission assignments should be scoped to the tenant rather than globally shared.

