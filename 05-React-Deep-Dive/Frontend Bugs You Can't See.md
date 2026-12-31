# **12 Senior Full-Stack Developer Interview Answers**

**Tech stack:** React + TypeScript + Node.js + Express + MySQL.

We'll use the Add Student feature throughout these scenarios. For each question, focus on four things:

1. What can go wrong?
2. Why does it happen?
3. How do you solve it?
4. What trade-offs should a senior developer understand?

## **1. What happens if React sends the same POST request twice?**

### **Problem**

Suppose the user clicks Add Student twice quickly.

```plaintext
React
  |
  | POST /api/students
  |
  | POST /api/students
  |
Express
  |
MySQL
  |
Two student records may be created
```

If there is no duplicate protection, the backend may create two records.

Disabling the button helps prevent accidental repeated clicks:

```typescript
<button disabled={loading}>
  {loading ? "Saving..." : "Add Student"}
</button>
```

But this is not sufficient. Requests can be duplicated by:

- Browser retries.
- Network intermediaries.
- Multiple browser tabs.
- Client bugs.
- Users submitting from different devices.

### **Solution: Idempotency key**

Generate a unique key for one logical create operation.

```typescript
const idempotencyKey = crypto.randomUUID();

await fetch("/api/students", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": idempotencyKey,
  },
  body: JSON.stringify(form),
});
```

The same logical operation must reuse the same key when retried.

The backend stores the key with the operation:

```sql
CREATE TABLE idempotency_records (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  idempotency_key VARCHAR(100) NOT NULL UNIQUE,
  request_hash CHAR(64) NOT NULL,
  response_json JSON,
  status VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

The backend should:

1. Receive the idempotency key.
2. Check whether it already exists.
3. If completed, return the stored result.
4. If processing, avoid starting another operation.
5. If new, reserve the key and execute the operation.
6. Store the final result atomically with the student creation.

The reservation, student insertion and final result should be coordinated in a database transaction.

**Important:** Reusing a key with a different request body should be rejected, not treated as the original operation.

**Interview answer:** I use frontend submission locking for UX, database constraints for data integrity, and backend idempotency keys when the operation must be safe against repeated requests.

## **2. What happens if MySQL saves the record but the API response is lost?**

### **Problem: Unknown operation outcome**

Consider this sequence:

```plaintext
React                 Express                 MySQL
  |                      |                      |
  | POST /students       |                      |
  |--------------------->|                      |
  |                      | INSERT student       |
  |                      |--------------------->|
  |                      |                      |
  |                      |   COMMIT SUCCESS     |
  |                      |<---------------------|
  |                      |                      |
  |   Network failure    |                      |
  |< - - - - - - - - - -|                      |
  |                      |                      |
```

The student is saved, but React never receives the response.

React might display an error even though the student exists.

**The important rule: A network timeout does not mean the database operation failed.**

### **Solution**

Use the same idempotency key when retrying.

```plaintext
First request:
Idempotency-Key: abc-123

MySQL:
Student created
Response lost

Retry:
Idempotency-Key: abc-123

Backend:
Find completed operation
Return previously stored response
```

Example frontend handling:

```typescript
async function createStudent(student: StudentInput, operationKey: string) {
  const response = await fetch("/api/students", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": operationKey,
    },
    body: JSON.stringify(student),
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}
```

The operation key must remain unchanged for retries of the same logical operation.

For a production implementation, the backend also needs:

- Atomic reservation of the key.
- Request-payload fingerprinting.
- A processing state.
- Stored response for completed operations.
- A defined policy for failed or abandoned operations.
- Expiration/retention rules.

**Interview answer:** I treat timeouts as an unknown outcome. I don't blindly create another operation. I retry with the same idempotency key or query the operation status.

## **3. Why should validation happen on both frontend and backend?**

Because frontend validation improves user experience, while backend validation protects the application.

### **Frontend validation**

```typescript
function validateStudent(form: StudentInput) {
  const errors: Record<string, string> = {};

  if (!form.name.trim()) {
    errors.name = "Name is required";
  }

  if (!form.email.includes("@")) {
    errors.email = "Enter a valid email";
  }

  if (!form.course.trim()) {
    errors.course = "Course is required";
  }

  return errors;
}
```

Benefits:

- Immediate feedback.
- Less unnecessary network traffic.
- Better form experience.
- Clearer error messages.

### **Backend validation**

```typescript
function validateStudent(body: unknown) {
  if (!body || typeof body !== "object") {
    throw new Error("Invalid request body");
  }

  const input = body as Record<string, unknown>;

  if (
    typeof input.name !== "string" ||
    input.name.trim().length === 0 ||
    input.name.trim().length > 100
  ) {
    throw new Error("Invalid student name");
  }

  if (
    typeof input.email !== "string" ||
    input.email.length > 255 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)
  ) {
    throw new Error("Invalid email");
  }

  if (typeof input.course !== "string" || input.course.trim().length === 0) {
    throw new Error("Invalid course");
  }

  return {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    course: input.course.trim(),
  };
}
```

The backend must validate independently because:

- API requests can come from Postman or scripts.
- Browser validation can be bypassed.
- Attackers can modify request payloads.
- Other applications may call the same API.

### **Three levels of validation**

| Layer   | Responsibility                        |
| ------- | ------------------------------------- |
| React   | User-friendly validation              |
| Express | Business rules and request validation |
| MySQL   | Final data integrity constraints      |

For example, an email uniqueness check in Express is useful for a friendly message, but the MySQL `UNIQUE` constraint is still necessary to handle concurrent requests.

**Interview answer:** Frontend validation is for UX. Backend validation is mandatory for security and business correctness. Database constraints protect data integrity.

## **4. Why use a connection pool instead of creating a new connection per request?**

### **Without connection pooling**

```typescript
app.post("/api/students", async (req, res) => {
  const connection = await mysql.createConnection(config);

  // Execute SQL query

  await connection.end();
});
```

Every request:

1. Establishes a database connection.
2. Authenticates with MySQL.
3. Executes SQL.
4. Closes the connection.

This introduces unnecessary overhead.

Imagine 500 requests arriving simultaneously. The application may try to create hundreds of database connections.

### **With connection pooling**

```typescript
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  connectionLimit: 10,
  waitForConnections: true,
  queueLimit: 100,
});
```

Then:

```typescript
const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [
  studentId,
]);
```

The pool manages reusable connections.

**Connection pool lifecycle**

**Request 1**

Query

**Request 2**

Query

**Request 3**

Query

**Connection pool**

Reusable, bounded database connections

DB connection 1

DB connection 2

DB connection 3

### **Advantages**

- Connection reuse.
- Lower connection establishment overhead.
- Controlled database concurrency.
- Better resource management.
- Queueing when all connections are occupied.

### **Senior-level consideration**

A pool of 10 connections per application instance does not mean the whole system uses only 10 connections.

For example:

```plaintext
5 application instances × 10 connections
= 50 possible database connections
```

Pool sizing must account for the database's maximum connection capacity and other database clients.

**Interview answer:** I use connection pooling to reuse connections, limit database concurrency and control resource consumption. I monitor pool acquisition time, active connections, idle connections and waiting requests.

## **5. How do you prevent SQL injection?**

SQL injection occurs when untrusted user input changes the meaning of a SQL query.

### **Vulnerable code**

```typescript
const query = `
  SELECT * FROM students
  WHERE email = '${email}'
`;
```

The input is directly concatenated into SQL.

### **Correct approach: Parameterized queries**

```typescript
const [rows] = await db.execute("SELECT * FROM students WHERE email = ?", [
  email,
]);
```

For insertion:

```typescript
await db.execute(
  `INSERT INTO students (name, course, email)
   VALUES (?, ?, ?)`,
  [name, course, email],
);
```

The database driver sends the SQL statement and parameter values separately.

### **What about dynamic sorting?**

SQL parameters cannot generally represent column names or SQL keywords.

Avoid:

```typescript
const query = `SELECT * FROM students ORDER BY ${sortBy}`;
```

Use an allowlist:

```typescript
const allowedColumns = ["name", "email", "created_at"] as const;

type SortColumn = (typeof allowedColumns)[number];

function getSortColumn(value: string): SortColumn {
  if (allowedColumns.includes(value as SortColumn)) {
    return value as SortColumn;
  }

  return "created_at";
}

const sortColumn = getSortColumn(req.query.sort as string);

const [rows] = await db.query(
  `SELECT * FROM students ORDER BY ${sortColumn} DESC`,
);
```

Also:

- Use a database account with only required permissions.
- Avoid exposing SQL errors.
- Validate input types and lengths.
- Keep database credentials in environment variables.
- Don't rely on escaping or frontend validation as the primary defense.

**Interview answer:** Parameterized queries are my primary defense against SQL injection. For dynamic SQL identifiers, I use strict allowlists.

## **6. How do you handle duplicate email addresses when two requests arrive simultaneously?**

This is a classic concurrency problem.

### **Problem**

Two requests arrive at almost the same time:

```plaintext
Request A                  Request B
    |                          |
    | Check email              |
    |--------------------------|
    |                          |
    | Email does not exist     |
    |                          |
    |                          | Check email
    |                          |-------------------->
    |                          | Email does not exist
    |                          |
    | INSERT                   | INSERT
    |                          |
```

Both requests may pass an application-level check.

If there is no database constraint, both records can be inserted.

### **Incorrect solution**

```typescript
const [existing] = await db.execute("SELECT id FROM students WHERE email = ?", [
  email,
]);

if ((existing as any[]).length === 0) {
  await db.execute(
    "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
    [name, email, course],
  );
}
```

This has a race condition between the SELECT and INSERT.

### **Correct solution: Database UNIQUE constraint**

```sql
ALTER TABLE students
ADD CONSTRAINT unique_student_email UNIQUE (email);
```

Then attempt the insert:

```typescript
try {
  await db.execute(
    `INSERT INTO students (name, email, course)
     VALUES (?, ?, ?)`,
    [name, email, course],
  );

  return res.status(201).json({
    success: true,
    message: "Student created",
  });
} catch (error: any) {
  if (error.code === "ER_DUP_ENTRY") {
    return res.status(409).json({
      success: false,
      message: "Email already exists",
    });
  }

  throw error;
}
```

Now MySQL guarantees that only one of the competing inserts can succeed.

**Interview answer:** I don't depend on a SELECT-before-INSERT check for uniqueness. I enforce uniqueness at the database level and translate duplicate-key errors into HTTP 409 Conflict.

## **7. What happens if the database connection pool is exhausted?**

### **Problem**

Suppose your pool has 10 connections.

All 10 connections are busy executing queries. A new request arrives.

```plaintext
Express requests
       |
       v
Connection pool
       |
       ├── Connection 1: Busy
       ├── Connection 2: Busy
       ├── Connection 3: Busy
       ├── Connection 4: Busy
       ├── Connection 5: Busy
       ├── Connection 6: Busy
       ├── Connection 7: Busy
       ├── Connection 8: Busy
       ├── Connection 9: Busy
       └── Connection 10: Busy
                |
                v
        New request waits
                |
                v
       Queue limit / timeout
                |
                v
        Request fails
```

### **Common causes**

1. Slow SQL queries.
2. Connections not released.
3. Long-running transactions.
4. Too many concurrent requests.
5. Database performance problems.
6. Pool size too small for the workload.
7. Too many application instances.

### **How to investigate**

Monitor:

- Active connections.
- Idle connections.
- Waiting requests.
- Connection acquisition time.
- Query execution time.
- Transaction duration.
- Database CPU and locks.

### **Correct connection handling**

When manually acquiring a connection, always release it.

```typescript
const connection = await pool.getConnection();

try {
  const [rows] = await connection.execute("SELECT * FROM students");

  return rows;
} finally {
  connection.release();
}
```

If using `pool.execute()` directly, the pool manages the connection lifecycle for that query.

### **What should you do?**

- Identify slow queries.
- Add appropriate indexes.
- Fix connection leaks.
- Keep transactions short.
- Apply request timeouts.
- Use bounded concurrency.
- Adjust pool size based on database capacity.

**Don't blindly increase the pool size.** More connections can increase database contention and make the problem worse.

**Interview answer:** Pool exhaustion means requests cannot acquire a database connection. I investigate pool metrics and query performance before changing pool configuration. I also implement bounded waiting and graceful overload handling.

## **8. How would you implement pagination for 100,000 students?**

Never fetch all 100,000 records just to display the first 20.

### **Option A: Offset pagination**

Frontend request:

```http
GET /api/students?page=1&limit=20
```

Backend:

```typescript
const page = Math.max(1, Number(req.query.page) || 1);

const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));

const offset = (page - 1) * limit;

const [students] = await db.execute(
  `SELECT id, name, email, course
   FROM students
   ORDER BY id DESC
   LIMIT ? OFFSET ?`,
  [limit, offset],
);
```

For page 1:

```sql
LIMIT 20 OFFSET 0;
```

For page 2:

```sql
LIMIT 20 OFFSET 20;
```

For page 3:

```sql
LIMIT 20 OFFSET 40;
```

Response:

```json
{
  "students": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100000,
    "totalPages": 5000
  }
}
```

### **Option B: Cursor pagination**

For large datasets, cursor pagination is often more efficient when users navigate forward through records.

```http
GET /api/students?limit=20&cursor=500
```

SQL:

```sql
SELECT id, name, email, course
FROM students
WHERE id < ?
ORDER BY id DESC
LIMIT ?;
```

For a descending ID cursor, the next cursor is the last returned ID.

Add an appropriate index:

```sql
CREATE INDEX idx_students_id ON students(id);
```

The primary key already indexes `id`, so this extra index is unnecessary in this particular schema. The example illustrates the need for a suitable index; don't create duplicate indexes.

### **Offset vs cursor**

| Factor             | Offset                            | Cursor                                      |
| ------------------ | --------------------------------- | ------------------------------------------- |
| Page navigation    | Easy                              | Usually sequential                          |
| Jump to page 100   | Easy conceptually                 | Requires cursor history or another strategy |
| Deep pagination    | Can become expensive              | Usually more efficient                      |
| Data changes       | Can cause skipped/duplicated rows | More stable with a unique ordering          |
| Infinite scrolling | Possible                          | Well suited                                 |

For cursor pagination, use a deterministic ordering. If sorting by a non-unique field, include a unique tie-breaker.

For example:

```sql
SELECT id, name, email
FROM students
WHERE
  created_at < ?
  OR (created_at = ? AND id < ?)
ORDER BY created_at DESC, id DESC
LIMIT ?;
```

This avoids ambiguity when multiple students have the same `created_at`.

### **React example**

```typescript
const [students, setStudents] = useState<Student[]>([]);
const [page, setPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);

useEffect(() => {
  const controller = new AbortController();

  async function loadStudents() {
    const response = await fetch(`/api/students?page=${page}&limit=20`, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error("Unable to load students");
    }

    const result = await response.json();

    setStudents(result.students);
    setTotalPages(result.pagination.totalPages);
  }

  loadStudents().catch((error) => {
    if (error.name !== "AbortError") {
      console.error(error);
    }
  });

  return () => controller.abort();
}, [page]);
```

For a production application, also add loading and error states.

**Interview answer:** For simple page navigation, I use offset pagination. For large datasets and infinite scrolling, I prefer cursor pagination with indexed, deterministic ordering. I avoid returning all records at once.

## **9. How do you secure the API using JWT or session authentication?**

First, understand the difference.

**JWT authentication**

The client sends a signed token. The server verifies its signature and claims.

React → Bearer token → Express → Verify JWT

**Session authentication**

The server stores session state and sends the client a session identifier.

React → Session cookie → Express → Session store

### **JWT approach**

After login, the backend issues an access token.

The frontend sends:

```http
GET /api/students

Authorization: Bearer <access-token>
```

Express verifies it:

```typescript
import jwt from "jsonwebtoken";

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!);

    req.user = payload;
    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}
```

Then protect the route:

```typescript
app.get("/api/students", authenticateToken, getStudents);
```

A complete implementation should also verify the expected issuer, audience and allowed signing algorithm, and validate the token's claims.

### **Session approach**

1. User logs in.
2. Express creates a server-side session.
3. Session data is stored in Redis or another shared session store.
4. Browser receives a secure session cookie.
5. Browser automatically sends the cookie on eligible requests.
6. Express looks up the session.

Example cookie settings:

```typescript
res.cookie("sessionId", sessionId, {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/",
});
```

The actual session implementation should use a session middleware and a shared production session store rather than implementing session management manually.

### **Important security considerations**

| Security concern     | Protection                                          |
| -------------------- | --------------------------------------------------- |
| XSS                  | Output encoding, sanitization, CSP                  |
| CSRF                 | SameSite cookies and CSRF protection where required |
| Token theft          | Secure transport and safe token storage             |
| Unauthorized access  | Backend authorization                               |
| Expired access token | Controlled refresh flow                             |
| Session hijacking    | Secure cookies, rotation and expiration             |
| Password exposure    | Strong password hashing, such as Argon2id           |

A common web architecture is:

- Short-lived access token held in memory.
- Refresh token in an `HttpOnly`, `Secure`, appropriately configured `SameSite` cookie.
- Refresh-token rotation and server-side reuse detection.
- CSRF protection for cookie-authenticated endpoints where required.

**Authentication vs authorization:**

- Authentication: Who are you?
- Authorization: What are you allowed to do?

For example, a student-management administrator may create students, while a read-only user can only view them.

**Interview answer:** JWT is useful for signed token-based authentication, while sessions provide server-managed authentication state. I select based on application requirements and implement secure token/session lifecycle, authorization, CSRF and XSS protections.

## **10. How would you update React state without refetching the complete student list?**

Suppose React currently has 20 students.

A user adds one more student.

Instead of calling GET `/api/students` again, use the student returned by the POST response.

### **Approach 1: Local React state**

```typescript
const [students, setStudents] = useState<Student[]>([]);

async function handleCreateStudent(input: StudentInput) {
  const response = await fetch("/api/students", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Unable to create student");
  }

  const result = await response.json();

  setStudents((current) => [...current, result.student]);
}
```

React receives the new array and renders the new student.

### **Approach 2: TanStack Query**

If the application uses TanStack Query, update the existing cache.

```typescript
const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: createStudent,

  onSuccess: (newStudent) => {
    queryClient.setQueryData<Student[]>(["students"], (old = []) => [
      ...old,
      newStudent,
    ]);
  },
});
```

For paginated lists, be careful: the new student may change page membership or sorting. Invalidate the relevant query instead of blindly appending if the cache structure or server ordering requires it.

### **Approach 3: Optimistic update**

Display the student immediately, before the server confirms creation.

```typescript
const mutation = useMutation({
  mutationFn: createStudent,

  onMutate: async (input) => {
    await queryClient.cancelQueries({
      queryKey: ["students"],
    });

    const previousStudents = queryClient.getQueryData<Student[]>(["students"]);

    const optimisticStudent: Student = {
      id: -Date.now(),
      ...input,
    };

    queryClient.setQueryData<Student[]>(["students"], (old = []) => [
      ...old,
      optimisticStudent,
    ]);

    return { previousStudents };
  },

  onError: (_error, _input, context) => {
    if (context?.previousStudents) {
      queryClient.setQueryData(["students"], context.previousStudents);
    }
  },

  onSuccess: (newStudent) => {
    queryClient.setQueryData<Student[]>(["students"], (old = []) =>
      old.map((student) =>
        student.id < 0 && student.email === newStudent.email
          ? newStudent
          : student,
      ),
    );
  },

  onSettled: () => {
    queryClient.invalidateQueries({
      queryKey: ["students"],
    });
  },
});
```

This is an illustrative pattern. In a production application, use a unique client-side temporary ID rather than relying on a negative timestamp, and handle concurrent optimistic mutations carefully. A simple snapshot rollback can overwrite another mutation's successful cache update.

### **Which approach should you choose?**

| Situation           | Approach                                       |
| ------------------- | ---------------------------------------------- |
| Small component     | `useState`                                     |
| Shared client state | Context or Zustand                             |
| Server-owned data   | TanStack Query                                 |
| Immediate feedback  | Optimistic update                              |
| Paginated list      | Update the relevant page or invalidate queries |

**Interview answer:** I update the existing state or server cache using the newly created student returned by the API. I use optimistic updates only when the UX benefit justifies rollback and concurrency complexity.

## **11. How do you handle concurrent updates to the same student?**

### **Problem: Lost update**

Suppose two administrators open the same student record.

Initial database value:

```json
{
  "id": 10,
  "name": "Rahul",
  "course": "React"
}
```

Two users make changes:

```plaintext
Admin A                     Admin B
   |                            |
   | Read version 1             |
   |                            | Read version 1
   |                            |
   | Change course to Node.js   |
   |                            | Change name to Rahul S
   |                            |
   | Save                       |
   |--------------------------->|
   |                            |
   |                            | Save old version
   |                            |
   |                       Admin A's update lost
```

The second update can overwrite the first update.

### **Solution A: Optimistic locking**

Add a version column:

```sql
ALTER TABLE students
ADD COLUMN version INT NOT NULL DEFAULT 1;
```

When reading the student, return its version:

```json
{
  "id": 10,
  "name": "Rahul",
  "course": "React",
  "version": 1
}
```

When updating, include the version in the WHERE condition:

```sql
UPDATE students
SET
  name = ?,
  course = ?,
  version = version + 1
WHERE
  id = ?
  AND version = ?;
```

Backend:

```typescript
const [result] = await db.execute(
  `UPDATE students
   SET name = ?, course = ?, version = version + 1
   WHERE id = ? AND version = ?`,
  [name, course, studentId, expectedVersion],
);

const updateResult = result as { affectedRows: number };

if (updateResult.affectedRows === 0) {
  return res.status(409).json({
    success: false,
    message: "Student was modified by another user. Refresh and try again.",
  });
}
```

How it works:

```plaintext
Initial version = 1

Admin A updates:
WHERE version = 1
SUCCESS
New version = 2

Admin B updates:
WHERE version = 1
FAILURE

Admin B must reload and reconcile changes.
```

This is called optimistic concurrency control.

### **Solution B: Pessimistic locking**

Use a database transaction and lock the row:

```sql
START TRANSACTION;

SELECT *
FROM students
WHERE id = 10
FOR UPDATE;

UPDATE students
SET course = 'Node.js'
WHERE id = 10;

COMMIT;
```

`SELECT ... FOR UPDATE` locks the selected row until the transaction completes.

Use the same connection for all transaction statements.

### **Optimistic vs pessimistic locking**

| Factor            | Optimistic                        | Pessimistic            |
| ----------------- | --------------------------------- | ---------------------- |
| Locking           | No long-held row lock             | Locks rows             |
| Conflict handling | Detect at update                  | Wait for lock          |
| Best for          | Infrequent conflicts              | High contention        |
| Performance       | Often better under low contention | Can reduce concurrency |
| Complexity        | Retry/reconciliation              | Deadlock management    |

**Interview answer:** I generally prefer optimistic locking for ordinary CRUD applications because conflicts are relatively uncommon. For highly contended operations, I consider pessimistic locking and short transactions.

## **12. How would you test the complete feature from React to MySQL?**

I would use multiple testing layers rather than depending on a single end-to-end test.

### **Testing architecture**

**React component tests**

Form validation • Loading • Error • Success

**API integration tests**

Express routes • Middleware • Validation • Status codes

**Database integration tests**

SQL • Constraints • Transactions • Concurrency

**End-to-end tests**

React → Express → MySQL → React

### **A. React component test**

Tools: Vitest + React Testing Library.

```typescript
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, test, expect } from "vitest";
import AddStudent from "./AddStudent";

test("shows validation error for empty form", async () => {
  render(<AddStudent onCreated={vi.fn()} />);

  fireEvent.click(
    screen.getByRole("button", { name: "Add Student" })
  );

  // Assert the expected validation message.
});
```

Test:

- Empty form.
- Invalid email.
- Valid submission.
- Loading state.
- API error.
- Duplicate email.
- Successful creation.

### **B. Backend API integration test**

Tools: Jest or Vitest + Supertest.

```typescript
import request from "supertest";
import { app } from "../app";

test("creates a student", async () => {
  const response = await request(app).post("/api/students").send({
    name: "Rahul",
    course: "React",
    email: "rahul@example.com",
  });

  expect(response.status).toBe(201);

  expect(response.body.success).toBe(true);

  expect(response.body.student.name).toBe("Rahul");
});
```

This tests the Express application through its HTTP interface.

For a real database integration test, configure the application to use a dedicated test MySQL database.

### **C. Database integration test**

Verify:

1. Student record is inserted.
2. Auto-increment ID is generated.
3. Duplicate email is rejected.
4. Required columns cannot be null.
5. Rollback works.
6. Concurrent inserts preserve uniqueness.

Use an isolated test database or container. Don't run destructive tests against development or production data.

### **D. End-to-end test**

Tool: Playwright.

```typescript
import { test, expect } from "@playwright/test";

test("user can add a student", async ({ page }) => {
  await page.goto("/students");

  await page.getByPlaceholder("Student name").fill("Rahul");

  await page.getByPlaceholder("Course").fill("React");

  await page.getByPlaceholder("Email").fill("rahul@example.com");

  await page
    .getByRole("button", {
      name: "Add Student",
    })
    .click();

  await expect(page.getByText("Rahul")).toBeVisible();
});
```

For this to be a genuine full-stack E2E test:

- Start the actual Express server.
- Connect it to a test MySQL database.
- Use controlled test data.
- Ensure the student list is loaded from the backend.
- Verify the record exists in MySQL after creation.
- Clean up test data.

### **E. Complete test scenarios**

| Scenario                    | Expected result                |
| --------------------------- | ------------------------------ |
| Valid student               | 201 Created                    |
| Empty name                  | 400 Bad Request                |
| Invalid email               | 400 Bad Request                |
| Duplicate email             | 409 Conflict                   |
| Missing token               | 401 Unauthorized               |
| Insufficient permission     | 403 Forbidden                  |
| Database unavailable        | Appropriate 5xx response       |
| Repeated idempotency key    | Same logical operation         |
| Concurrent duplicate insert | Only one succeeds              |
| Concurrent update           | Version conflict detected      |
| Response lost after commit  | Retry doesn't create duplicate |
| Large student list          | Pagination works               |

### **F. CI/CD pipeline**

```plaintext
Developer pushes code
        |
        v
TypeScript + ESLint
        |
        v
React unit tests
        |
        v
Backend unit tests
        |
        v
MySQL integration tests
        |
        v
Playwright E2E tests
        |
        v
Build application
        |
        v
Deploy to staging
        |
        v
Smoke tests
        |
        v
Production deployment
```

**Interview answer:** I use component tests for React behavior, API integration tests for Express, database integration tests for SQL and constraints, and Playwright for the complete user journey. I also test concurrency, duplicate requests and failure recovery.

# **Final interview revision: 12 questions**

| #   | Question                        | Important concept                      |
| --- | ------------------------------- | -------------------------------------- |
| 1   | Same POST twice                 | Idempotency                            |
| 2   | Response lost after DB save     | Unknown outcome and safe retry         |
| 3   | Frontend and backend validation | Defense in depth                       |
| 4   | Why connection pool?            | Resource reuse                         |
| 5   | SQL injection                   | Parameterized queries                  |
| 6   | Concurrent duplicate email      | UNIQUE constraint                      |
| 7   | Pool exhausted                  | Backpressure and connection management |
| 8   | Pagination for 100K records     | Offset vs cursor                       |
| 9   | JWT vs sessions                 | Authentication and authorization       |
| 10  | Update React without refetch    | Cache updates and optimistic UI        |
| 11  | Concurrent student updates      | Optimistic/pessimistic locking         |
| 12  | Complete feature testing        | Unit, integration and E2E              |

## **What makes an answer senior-level?**

A junior-level answer often explains the happy path:

```plaintext
React → API → Database → Response
```

A senior-level answer explains what happens when things fail:

```plaintext
Duplicate request
      |
      v
Idempotency

Network timeout
      |
      v
Unknown operation outcome

Concurrent insert
      |
      v
Database constraint

Concurrent update
      |
      v
Version checking

Database overload
      |
      v
Bounded concurrency

Application failure
      |
      v
Monitoring + recovery
```

**The key principle:** A full-stack feature is not complete just because it successfully saves a record. It is complete when it handles concurrency, security, failures, consistency and recovery correctly.

Frontend Bugs You Can't See: 10 Senior React Testing Scenarios
The important shift is this:

Responsive design is not just about whether a page fits the screen. It is about whether users can complete their tasks on different devices, viewport sizes and interaction states.

A desktop checkout can work perfectly while mobile users cannot complete payment because:

- The keyboard covers the Pay Now button.
- A sticky header overlaps the form.
- Validation messages are clipped.
- A modal extends beyond the viewport.
- Horizontal scrolling hides important controls.
  These are functional bugs, even though the application doesn't crash.

Let's approach this from a senior frontend developer and testing perspective.

1. Why is responsive testing a functional testing requirement rather than just visual testing?
   Consider a checkout journey:
   Desktop vs mobile checkout
   Desktop
   Payment button visible

Mobile

Payment button inaccessible

The business operation is the same, but the interaction environment is different.

A responsive bug can prevent:

- Form submission.
- Error correction.
- Navigation.
- Modal confirmation.
- Payment completion.
- Accessibility interactions.
  Example
  .checkout-button {
  position: fixed;
  bottom: 0;
  width: 100%;
  }

This might work on desktop but overlap the mobile keyboard or browser controls.

Interview answer: Responsive testing is functional testing because layout behavior directly affects user interaction and task completion. I verify that users can complete important workflows across viewport sizes, orientations and input states. 2. How would you test a mobile checkout journey when the keyboard opens?
This is one of the most important mobile testing scenarios.
Expected journey
Open checkout
|
v
Focus address field
|
v
Keyboard opens
|
v
Enter address
|
v
Scroll to payment
|
v
Review order
|
v
Complete payment

What should you verify?

1. Focused input remains visible.
2. Keyboard doesn't permanently cover required controls.
3. User can scroll the form.
4. Validation errors remain visible.
5. Submit button can be reached.
6. Layout returns to normal when keyboard closes.
   Playwright example
   test("mobile user can complete checkout", async ({ page }) => {
   await page.setViewportSize({
   width: 390,
   height: 844,
   });

await page.goto("/checkout");

const address = page.getByLabel("Address");

await address.focus();

await address.fill("Test Address");

await expect(address).toBeVisible();

const payButton = page.getByRole("button", {
name: "Pay now",
});

await payButton.scrollIntoViewIfNeeded();

await expect(payButton).toBeInViewport();
});

This checks viewport geometry, but it does not prove that a real mobile operating-system keyboard is open. Playwright's device emulation does not reproduce every native keyboard behavior.

For that, use real-device testing or a real-device cloud platform. 3. How do you detect when CSS overflow: hidden clips validation messages?
Consider:
.form-container {
height: 400px;
overflow: hidden;
}

If an input displays an error message below the container boundary, the message may be clipped.

The form looks normal until validation fails.
Problematic component

<div className="form-container">
  <input aria-label="Email" />

{error && (
<p role="alert">{error}</p>
)}

</div>

Test the error message
test("validation message is visible on mobile", async ({ page }) => {
await page.setViewportSize({
width: 375,
height: 667,
});

await page.goto("/signup");

await page.getByRole("button", {
name: "Create account",
}).click();

const error = page.getByRole("alert");

await expect(error).toBeVisible();
await expect(error).toBeInViewport();
});

What should you investigate?

- Parent overflow: hidden.
- Fixed heights.
- Incorrect max-height.
- Absolute positioning.
- Nested scroll containers.
- z-index and stacking contexts.
  Important: Don't automatically remove overflow: hidden. It may be required for a carousel, image crop or animation. Fix the specific layout constraint causing the clipping.

4. How would you test a sticky header that blocks an important button?
   Suppose a user scrolls down a long checkout page.

A sticky header overlaps the Continue button.

The button exists in the DOM, but the user cannot interact with it properly.
Example CSS
.header {
position: sticky;
top: 0;
z-index: 100;
}

Common problems

- Header height is not accounted for.
- Scroll position places controls underneath the header.
- Sticky elements overlap error messages.
- Multiple sticky elements use incorrect stacking order.
  Playwright test
  test("continue button is not blocked by sticky header", async ({ page }) => {
  await page.setViewportSize({
  width: 390,
  height: 844,
  });

  await page.goto("/checkout");

  const button = page.getByRole("button", {
  name: "Continue",
  });

  await button.scrollIntoViewIfNeeded();

  await expect(button).toBeInViewport();

  const isClickable = await button.evaluate(element => {
  const rect = element.getBoundingClientRect();

      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      const topElement = document.elementFromPoint(x, y);

      return topElement === element ||
        element.contains(topElement);

  });

  expect(isClickable).toBe(true);
  });

This is a useful diagnostic for a simple button. For production tests, account for nested elements, partially covered buttons and overlays.

Senior-level consideration: A button being visible is not equivalent to being usable. Verify that it is visible, enabled, reachable and clickable. 5. How do you test a modal that is taller than the mobile viewport?
A desktop modal might use:
.modal {
width: 600px;
height: 700px;
}

On a smaller screen, it can extend beyond the available viewport.
Better responsive approach
.modal {
width: min(600px, calc(100% - 32px));

max-height: calc(100vh - 32px);

overflow-y: auto;
}

@supports (height: 100dvh) {
.modal {
max-height: calc(100dvh - 32px);
}
}

100dvh accounts for dynamic viewport changes on browsers that support it. Safe-area insets may also need to be considered on devices with display cutouts.
What should you test?

- Modal fits within the available viewport.
- Header and close button remain accessible.
- Modal content can scroll.
- Footer actions remain reachable.
- Background page does not scroll unexpectedly.
- Keyboard focus remains inside the modal.
- Escape closes it when appropriate.
- Focus returns to the triggering element.
  Playwright example
  test("modal content is usable on mobile", async ({ page }) => {
  await page.setViewportSize({
  width: 375,
  height: 667,
  });

  await page.goto("/settings");

  await page.getByRole("button", {
  name: "Open preferences",
  }).click();

  const dialog = page.getByRole("dialog");

  await expect(dialog).toBeVisible();

  const dimensions = await dialog.evaluate(element => ({
  height: element.getBoundingClientRect().height,
  viewportHeight: window.innerHeight,
  }));

  expect(dimensions.height).toBeLessThanOrEqual(
  dimensions.viewportHeight
  );

  await dialog.getByRole("button", {
  name: "Save",
  }).scrollIntoViewIfNeeded();

  await expect(
  dialog.getByRole("button", { name: "Save" })
  ).toBeInViewport();
  });

1. How do you detect unexpected horizontal scrolling?
   Horizontal overflow is especially dangerous on checkout, banking and financial dashboard screens.

Users may not realize that additional content exists outside the visible area.
Common causes
.container {
width: 100vw;
padding: 24px;
}

The combination of 100vw and padding can create overflow depending on box sizing and scrollbar behavior.

Other causes include:

- Fixed-width tables.
- Long unbroken text.
- Images without responsive constraints.
- Flex items that cannot shrink.
- Absolute-positioned elements.
- Incorrect grid minimum widths.
  Global diagnostic test
  test("critical page has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({
  width: 375,
  height: 667,
  });

  await page.goto("/checkout");

  const hasOverflow = await page.evaluate(() => {
  return document.documentElement.scrollWidth >
  document.documentElement.clientWidth;
  });

  expect(hasOverflow).toBe(false);
  });

Important nuance
Some interfaces intentionally use horizontal scrolling:

- Data tables.
- Image galleries.
- Timelines.
- Carousels.
  Therefore, don't blindly enforce zero horizontal overflow across every element. Define where horizontal scrolling is acceptable and verify that critical controls remain accessible.
  CSS improvements
  _,
  _::before,
  \*::after {
  box-sizing: border-box;
  }

img {
max-width: 100%;
height: auto;
}

.flex-item {
min-width: 0;
}

.text-content {
overflow-wrap: anywhere;
}

Interview answer: I check document overflow, inspect the responsible elements, and test critical content at narrow widths. I distinguish accidental page-level overflow from intentional scrolling regions. 7. How do you detect layout shifts that break user interactions?
A layout shift happens when an element unexpectedly changes position.

Example:

1. User tries to click Pay Now.
2. An image loads above the button.
3. The button moves.
4. User clicks a different element.
   This can cause serious interaction problems.
   Common causes

- Images without explicit dimensions.
- Web fonts loading late.
- Dynamically inserted banners.
- API responses inserting content.
- Ads or third-party widgets.
- Incorrectly sized skeleton loaders.
  Prevention
  Reserve image space:
  <img
    src="/product.png"
    width="400"
    height="300"
    alt="Product"
  />

Or use CSS:
.product-image {
aspect-ratio: 4 / 3;
width: 100%;
object-fit: contain;
}

Monitor Cumulative Layout Shift
let totalCLS = 0;

const observer = new PerformanceObserver(list => {
for (const entry of list.getEntries()) {
if (!entry.hadRecentInput) {
totalCLS += entry.value;
}
}
});

observer.observe({
type: "layout-shift",
buffered: true,
});

The observer must be integrated into a controlled measurement session; the example illustrates the measurement approach rather than a complete production reporting implementation.
Web Vitals reference
Metric What it measures Good target
LCP Loading performance ≤ 2.5 seconds
INP Interaction responsiveness ≤ 200 ms
CLS Visual stability ≤ 0.1
These are Core Web Vitals good thresholds, evaluated at the 75th percentile.

Senior-level point: Layout stability is not merely aesthetic. It protects user interaction accuracy. 8. How do you test portrait and landscape orientation?
A mobile application can work in portrait and fail in landscape.

For example:

- A modal becomes too tall.
- A navigation menu occupies too much space.
- A form has insufficient vertical space.
- A fixed footer overlaps content.
  Playwright example
  test("checkout works in portrait and landscape", async ({ page }) => {
  await page.goto("/checkout");

  await page.setViewportSize({
  width: 390,
  height: 844,
  });

  await expect(
  page.getByRole("button", { name: "Pay now" })
  ).toBeVisible();

  await page.setViewportSize({
  width: 844,
  height: 390,
  });

  await expect(
  page.getByRole("button", { name: "Pay now" })
  ).toBeVisible();

  await page.getByRole("button", {
  name: "Pay now",
  }).scrollIntoViewIfNeeded();

  await expect(
  page.getByRole("button", { name: "Pay now" })
  ).toBeInViewport();
  });

What else should you test?

- Navigation menu.
- Dialog dimensions.
- Form fields.
- Sticky elements.
- Footer actions.
- Virtual keyboard behavior.
- Safe-area spacing.
  Important: Changing viewport dimensions simulates layout conditions, not a complete physical device orientation change. Test native browser behavior and device-specific interactions on actual devices too.

9. When should you use Playwright, BrowserStack and visual regression tools together?
   These tools cover different aspects of responsive verification.

Playwright

Automate user journeys, viewport sizes, navigation, interactions and API mocking.

Best for repeatable browser-based functional checks.
Playwright documentation

BrowserStack

Validate behavior on real mobile devices and browser combinations.

Best for device-specific behavior and real keyboard testing.
BrowserStack website

Percy

Compare screenshots and detect unexpected visual changes.

Best for detecting layout and styling regressions.
Percy website

Chromatic

Validate component appearance and visual changes in Storybook.

Best for isolated component visual review.
Chromatic website

Practical testing strategy
Test requirement Recommended approach
Mobile checkout journey Playwright
Multiple viewport sizes Playwright
Native keyboard behavior BrowserStack real devices
Browser-specific CSS issue BrowserStack
Unexpected spacing changes Percy
Component-level visual changes Chromatic
Real production interaction issues Observability
A screenshot comparison cannot prove that a button is clickable. Likewise, an E2E test cannot guarantee that every pixel is correct.

Use the tools together where their capabilities complement one another. 10. How would you design a responsive verification pipeline for a React application with 100 features?
I would combine responsive functional testing, real-device testing, visual regression and production monitoring.
Step 1: Define viewport coverage
Don't test only one desktop and one mobile size.

Example test matrix:
Device category Viewport Orientation
Small mobile 320 × 568 Portrait
Standard mobile 390 × 844 Portrait
Large mobile 430 × 932 Portrait
Tablet 768 × 1024 Portrait
Tablet 1024 × 768 Landscape
Desktop 1440 × 900 Landscape
Large desktop 1920 × 1080 Landscape
These are representative test viewports, not a substitute for actual device coverage.
Step 2: Identify critical responsive journeys
For example:
Journey Desktop Mobile Tablet
Signup Test Test Test
Login Test Test Test
Checkout Test Test Test
Payment Test Test Test
Reports Test Test Test
Prioritize based on business impact and actual user traffic.
Step 3: Organize responsive tests
tests/
│
├── journeys/
│ ├── signup.spec.ts
│ ├── login.spec.ts
│ ├── checkout.spec.ts
│ └── payment.spec.ts
│
├── responsive/
│ ├── mobile-navigation.spec.ts
│ ├── keyboard-interaction.spec.ts
│ ├── modal-overflow.spec.ts
│ ├── horizontal-scroll.spec.ts
│ └── orientation.spec.ts
│
├── visual/
│ ├── dashboard.visual.spec.ts
│ └── checkout.visual.spec.ts
│
├── fixtures/
│ ├── users.ts
│ └── orders.ts
│
└── helpers/
├── viewport.ts
└── accessibility.ts

Step 4: Reuse viewport configurations
import { test as base, expect } from "@playwright/test";

export const viewports = {
mobile: {
width: 390,
height: 844,
},

tablet: {
width: 768,
height: 1024,
},

desktop: {
width: 1440,
height: 900,
},
};

export { expect };
export const test = base;

You can then use these configurations in responsive tests.
Step 5: Create CI verification stages
Responsive CI pipeline

1. Static checks

   TypeScript, ESLint and production build.

2. Component tests

   Loading, empty, error and responsive component states.

3. Responsive E2E

   Signup, checkout, payment and navigation at selected viewports.

4. Visual regression

   Compare approved desktop, mobile and tablet screenshots.

5. Real-device validation

   Test important journeys on representative physical devices.

6. Deployment

   Release only when required checks pass.

7. Production monitoring

   Track conversion, errors, latency and user drop-offs by device category.

Step 6: Measure business impact
Don't measure only screenshot differences.

Monitor:

- Mobile checkout completion rate.
- Form submission success rate.
- Mobile versus desktop conversion.
- JavaScript errors by device.
- API failures.
- Core Web Vitals.
- Form abandonment.
- Payment failures.
- Responsive-specific support incidents.
  For example, if desktop checkout completion remains stable but mobile checkout completion drops after a CSS deployment, investigate the responsive changes.
  Final senior-level revision
  Ten questions and expected concepts

# Scenario Core concept

1 Responsive vs visual testing Functional usability
2 Keyboard covers CTA Mobile viewport behavior
3 Clipped validation message Overflow and container sizing
4 Sticky header overlaps button Hit testing and stacking
5 Modal exceeds viewport Dynamic viewport and scrolling
6 Horizontal scrolling CSS overflow diagnosis
7 Unexpected layout shift CLS and layout stability
8 Portrait vs landscape Orientation testing
9 Testing tools Functional vs real-device vs visual
10 100-feature application Risk-based responsive pipeline
Five rules to remember

1. Test the complete user journey at different screen sizes.
2. Test with the keyboard open, not just with an empty viewport.
3. Verify controls are clickable, not merely visible.
4. Test failure messages, modals, scrolling and sticky elements.
5. Combine browser automation with real-device testing.
   Practical senior developer exercise
   Imagine a React financial application with:

- Login and authentication.
- Portfolio dashboard.
- 50,000 transaction records.
- Search, filters and sorting.
- Transaction details modal.
- Investment form.
- Payment confirmation.
  A desktop user can complete everything successfully.

But mobile users report:

- Search input is covered by the keyboard.
- Transaction table causes horizontal overflow.
- Error messages are clipped.
- Investment modal cannot scroll.
- Submit button is covered by the sticky footer.
  Your task is to design the regression test strategy.

I would expect a senior developer to cover:

- Mobile and desktop user journeys.
- Keyboard-open interaction.
- Portrait and landscape.
- Scrollable transaction tables.
- Modal focus and scrolling.
- Validation and error recovery.
- Visual regression.
- Real-device verification.
- Performance and layout stability.
- Actual transaction completion.
  The most important takeaway:

A responsive application isn't one that merely adjusts its CSS to fit different screens.

It's an application where users can successfully complete their tasks, regardless of the device they use.
