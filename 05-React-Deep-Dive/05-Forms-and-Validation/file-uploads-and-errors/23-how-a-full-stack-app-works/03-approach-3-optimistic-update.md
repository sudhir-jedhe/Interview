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
