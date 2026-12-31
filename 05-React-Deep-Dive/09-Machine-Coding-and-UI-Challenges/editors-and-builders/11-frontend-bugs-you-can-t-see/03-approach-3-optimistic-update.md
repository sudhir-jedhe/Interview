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
