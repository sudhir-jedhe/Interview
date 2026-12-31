# **Module 2 and 3 – Interview Answers**

These are senior-level answers you can use in a Full Stack Developer interview.

## **1. Why should the backend assign the default role instead of accepting a role from React?**

<details><summary>Show Answer</summary>


React runs on the client side, so users can modify request payloads using browser DevTools or tools such as Postman.

If the backend accepts roles directly from React, a user could modify the request:

```json
{
  "name": "John",
  "email": "john@example.com",
  "role": "Admin"
}
```

This could result in privilege escalation.

**Solution:**

- Accept only name, email and password during public registration.
- Backend independently assigns the default `User` role.
- Only authorized administrative APIs can change roles.
- Validate role assignments on the backend.

```javascript
const user = await User.create({
  name,
  email,
  password: hashedPassword,
  roles: [defaultUserRole._id],
});
```

**Interview conclusion:** The frontend can request an operation, but the backend must decide whether that operation is authorized.


</details>

## **2. Why is checking whether an email exists before inserting insufficient to prevent duplicates?**

<details><summary>Show Answer</summary>


This is a database concurrency problem called a race condition.

Imagine two registration requests arrive simultaneously.

**Request A and Request B**

**Request A**

1. Check email
2. Email not found
3. Insert user

**Request B**

1. Check email
2. Email not found
3. Insert user

Potential duplicate registration

Both requests can pass the initial check before either inserts the record.

**Solution: Database unique index**

```javascript
email: {
  type: String,
  required: true,
  unique: true,
  lowercase: true,
  trim: true,
}
```

Handle MongoDB duplicate-key error:

```javascript
if (error.code === 11000) {
  return res.status(409).json({
    message: "Email already registered",
  });
}
```

**Interview conclusion:** Application-level validation improves user experience, but database constraints guarantee uniqueness under concurrent requests.


</details>

## **3. Why should initial Admin creation be a deployment operation rather than a public API?**

<details><summary>Show Answer</summary>


A public Admin registration endpoint creates a critical security vulnerability.

An attacker could call:

```http
POST /api/auth/register-admin
```

If the endpoint is not properly protected, they could create an administrator account.

**Solution:**

Use a controlled bootstrap script.

```javascript
const bootstrapAdmin = async () => {
  const adminExists = await User.exists({
    roles: adminRole._id,
  });

  if (adminExists) {
    throw new Error("Initial Admin already exists");
  }

  await User.create({
    name: "System Admin",
    email: process.env.ADMIN_EMAIL,
    password: await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      12
    ),
    roles: [adminRole._id],
  });
};
```

For production, make bootstrap execution atomic or serialize it, and restrict execution to authorized deployment operators.

After initialization, Admin creation should happen through an authenticated and audited administrative workflow.

**Interview conclusion:** Privileged account initialization must be controlled, auditable and unavailable to anonymous users.


</details>

## **4. How would you prevent two administrators from simultaneously creating conflicting role assignments?**

<details><summary>Show Answer</summary>


This is another concurrency problem.

Suppose two administrators simultaneously assign different roles to the same user:

- Admin A assigns `Manager`.
- Admin B assigns `Viewer`.

If both perform read-modify-write operations, one update could overwrite the other.

**Solution depends on the business requirement.**

**Approach A – Atomic MongoDB update**

If roles should be added without replacing existing roles:

```javascript
await User.updateOne(
  { _id: userId },
  {
    $addToSet: {
      roles: roleId,
    },
    $inc: {
      authorizationVersion: 1,
    },
  }
);
```

`$addToSet` prevents duplicate role IDs.

**Approach B – Optimistic concurrency control**

If administrators are replacing the entire role list, use a version field.

```javascript
const result = await User.updateOne(
  {
    _id: userId,
    __v: expectedVersion,
  },
  {
    $set: {
      roles: newRoles,
    },
    $inc: {
      __v: 1,
      authorizationVersion: 1,
    },
  }
);

if (result.modifiedCount === 0) {
  return res.status(409).json({
    message: "User roles changed. Reload and retry.",
  });
}
```

This prevents silent overwrites.

For more complex operations involving multiple documents, use MongoDB transactions.

**Interview conclusion:** Use atomic database operations for simple updates and optimistic concurrency or transactions for conflicting multi-document operations.


</details>

## **5. What happens if the default User role is deleted while registration requests are running?**

<details><summary>Show Answer</summary>


A registration request might fail because the default role no longer exists.

This could create inconsistent behavior, especially if role deletion and registration happen concurrently.

**Solution:**

1. Mark system roles as protected.
2. Prevent normal Admin APIs from deleting system roles.
3. Validate the default role is active before registration.
4. Use a database transaction when role assignment requires multiple writes.
5. If the default role is unavailable, fail registration safely instead of creating a user without the required role.

Example:

```javascript
const defaultRole = await Role.findOne({
  slug: "user",
  isSystemRole: true,
  isActive: true,
});

if (!defaultRole) {
  throw new Error(
    "Registration is temporarily unavailable"
  );
}
```

For stronger guarantees, coordinate role deactivation and registration using a transaction or an appropriate database locking/versioning strategy.

**Interview conclusion:** System roles should be protected configuration, not ordinary records that administrators can accidentally delete.


</details>

