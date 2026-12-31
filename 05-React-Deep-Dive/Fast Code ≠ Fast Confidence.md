# **Fast Code ≠ Fast Confidence: Senior Frontend Verification Strategy**

The central idea is that **AI has reduced the time required to write code, but it has not reduced the responsibility to prove that the code works.**

For a senior React developer, the bottleneck is shifting from implementation speed to verification speed.

## **1. Understand the changing bottleneck**

## **Traditional development**

Developer writes code

Testing

Release

## **AI-assisted development**

AI generates code quickly

More features and integrations

More possible regression scenarios

**Verification becomes the bottleneck**

Release with evidence and confidence

For example, AI generates a new checkout feature. The code compiles and the page renders, but:

- Existing cart functionality might break.
- Payment failures might not be handled.
- Double-clicking might submit duplicate orders.
- Mobile layout might be broken.
- Keyboard accessibility might be missing.
- An API response with `null` might crash the component.

**Compilation proves that code can be built. It does not prove that the application behaves correctly.**

## **2. Understand the verification stack**

Each tool addresses a different testing problem.

### **Tool responsibilities**

[Playwright 101: An Introduction. This article serves as a comprehensive… | by Chaya Thilakumara | Chaya Thilakumara | Medium](https://images.openai.com/static-rsc-4/F5rN5e9g7czoZDE6rw_2bNOJnk2-jLtlCtHULvQ3hPE-NN5S9gNSPvtQqtqweZjcb8nl9eUCbSaiV3CW6MhXqq8LniQ-dB9xJNfO5eplsSFRN7-jsAjaZaHgGA-B4VUqoW41RbAKKy5CUDfwSs_a1ZyRP7NdzSjt8NfLbpZxe1w?purpose=inline)

**1. Playwright — End-to-end testing**

Tests complete user journeys in real browsers.

Example:

- Login.
- Add products to cart.
- Checkout.
- Verify order confirmation.

Best for cross-browser workflows, authentication, navigation and integration testing.

[Cypress.io (@Cypress_io) on X](https://images.openai.com/static-rsc-4/af-41JS4te605qqFNhHIIsctvhsVyELxlLs_GbUDu7B-5J6JEYEaxrCfvBnNEUeiBLmL2wBWwQ8GJRAwA21q_BK7Mzv6CXG1ywUzJUuPbmBRI8axlSHwoKfGdx_IVYjPLXEK_sZiX3TMgEGlY5lip1sRrRgwZT1vtHDPX5ZLNj8?purpose=inline)

**2. Cypress — Browser and component testing**

Tests application behavior interactively during development.

Example:

- Form validation.
- Button interactions.
- API mocking.
- Component behavior.

Cypress also supports end-to-end testing; it is not limited to developer testing.

[Warum wir Storybook nutzen](https://images.openai.com/static-rsc-4/_IwqoZicwNzx9eQ8jFzpGbZpBPPoqJIYEB6vSqMBnQm9cbJiNR9VAyE6HgBAHLIYebPT9NOpbWdpjdhpVnwFRAYXpBfAj4vMQDyiuI4a4_Ms0BgHt2m6IJJiEtqZYbYdwtOrwo3UJo9DOy_to_X7CLzqRJ85uJNm8z87UpKvAVg?purpose=inline)

**3. Storybook — Component isolation**

Develop and inspect components independently of the full application.

Example:

- Button default/loading/disabled states.
- Modal open/closed states.
- Empty, loading and error states.
- Responsive component variants.

Useful for component documentation and interaction testing.

[Chromatic for Designers: Visual Testing for Storybook Components | Hack Design](https://images.openai.com/static-rsc-4/ZJJxGf4bGz6iWUJbU4AxJmn_QsZbKa8wUYt1YCuG1ppL3Lk6yc3lDWqkHxUSRGwKtOWIEsRIxtfNDJtZA5veNKdPpbQ-NS9DZFF9tcFMGK5ed02X5e-2lygzpN0bPuwuHZYR__ozio-QNYCC2vGHdhEBmhHSfaKLUbdOZVDTnuY?purpose=inline)

**4. Chromatic — Visual regression testing**

Captures component screenshots and compares them against approved baselines.

Example: A CSS change unexpectedly moves a button or changes a modal's layout.

Chromatic can identify visual changes for review.

[Awesome Visual Testing with Percy!](https://images.openai.com/static-rsc-4/FTk7CZ4sYV2HA2P2v6UdpDROLakILjN4RwrwWq9jrKv_iL1_wuo6J1YUitx0FznVgOqhW5OdYxqryIUnRzlfzUvC9D7wEMKZL5NjZNsiNTPquaJOlaVYQU1CAuCGa6I0rBI0HIQy8wqQy2Uj0gUOWezooDyAV-s-O5uGuuQLcPc?purpose=inline)

**5. Percy — Visual regression testing**

Captures screenshots across configured browsers and viewports and compares changes with approved snapshots.

Useful for catching unexpected visual differences across pages.

[See OpenTelemetry: Project Status, How to Get Started and How to Drive Adoption at CNCF Cloud Native Tel Aviv](https://images.openai.com/static-rsc-4/igH4kB511MdWdmjN0p3kDqXk3Foqt8ntG65pxkseZhKY-hBcVcov96-B8Pviy6FULIZ5NYK9uzO18YaND0uURbLLm2dPCbexjxmYJS3EQTCdSuoVoNL1pGecPvUvQ2nHe8sSTVPOuCO96DE4IfaN4f7wlmrPWv_F85CUPIDF7Xk?purpose=inline)

**6. Observability — Production verification**

Helps understand what happens after deployment.

Monitor:

- JavaScript exceptions.
- API failures and latency.
- Core Web Vitals.
- User journey failures.
- Browser and device-specific problems.

Examples: OpenTelemetry, Sentry and Datadog.

**Important distinction:** Playwright and Cypress overlap significantly. You don't necessarily need both. Storybook, visual regression and production observability provide complementary coverage.

## **3. Where does Bug0 Passmark fit?**

Bug0 Passmark is presented as an AI-assisted frontend verification option in the infographic. I would evaluate it separately from established browser automation and visual-testing tools.

Before adopting it, verify:

- What application states it can exercise.
- Whether it generates reproducible test cases.
- How it detects functional versus visual defects.
- Whether it integrates with CI/CD.
- Whether failures include reliable reproduction evidence.

Do not treat AI-generated test results as proof of correctness without checking the underlying test coverage and results.

## **4. An important missing layer: Unit and integration testing**

The infographic starts with browser testing, but a complete frontend verification strategy should also include:

| Layer       | What it verifies                      | Example                            |
| ----------- | ------------------------------------- | ---------------------------------- |
| Unit        | Individual functions                  | Currency formatting                |
| Component   | Component behavior                    | Form validation                    |
| Integration | Multiple components/services together | Cart + API interaction             |
| E2E         | Complete user journey                 | Login → checkout                   |
| Visual      | Appearance and layout                 | Button alignment                   |
| Production  | Real-world behavior                   | JavaScript errors and API failures |

For React applications, a useful combination is:

- Vitest for unit tests.
- React Testing Library for component behavior.
- Playwright for end-to-end testing.
- Storybook for isolated UI development.
- Chromatic or Percy for visual regression.
- Sentry or OpenTelemetry-based tooling for production monitoring.

## **5. Practical example: Verify a React checkout feature**

Suppose AI generates a checkout feature.

The acceptance criteria are:

1. User can add products to the cart.
2. User can update quantities.
3. Total price is calculated correctly.
4. Empty cart cannot be submitted.
5. Duplicate submissions are prevented.
6. Payment failures show an appropriate error.
7. Successful checkout displays an order confirmation.

A Playwright test could verify the main journey:

```typescript
import { test, expect } from "@playwright/test";

test("customer completes checkout", async ({ page }) => {
  await page.goto("/products");

  await page
    .getByRole("button", {
      name: "Add to cart",
    })
    .click();

  await page
    .getByRole("link", {
      name: "Cart",
    })
    .click();

  await expect(page.getByText("Total")).toBeVisible();

  await page
    .getByRole("button", {
      name: "Checkout",
    })
    .click();

  await page.getByLabel("Email").fill("customer@example.com");

  await page
    .getByRole("button", {
      name: "Place order",
    })
    .click();

  await expect(page.getByText("Order confirmed")).toBeVisible();
});
```

This example assumes the application has accessible labels and the relevant routes. In a real test, configure a payment-provider mock or sandbox rather than performing a real payment.

### **What else should be tested?**

| Scenario                 | Verification                  |
| ------------------------ | ----------------------------- |
| Empty cart               | Checkout disabled or rejected |
| API returns 500          | Error state appears           |
| API is slow              | Loading state appears         |
| Double-click checkout    | Only one order is created     |
| Refresh after checkout   | Order state remains correct   |
| Mobile viewport          | Layout remains usable         |
| Keyboard-only navigation | All actions remain accessible |

The important point is that a successful happy-path test does not prove that all the other states work.

## **6. Build a verification pipeline for every pull request**

Here is a practical CI/CD sequence:

1. **Code quality**

   ESLint, TypeScript and formatting checks.

2. **Unit tests**

   Validate utility functions and business logic.

3. **Component tests**

   Validate rendering, interactions and error states.

4. **Build**

   Verify that the production application compiles.

5. **E2E smoke tests**

   Verify critical journeys using Playwright.

6. **Visual regression**

   Review unexpected visual differences.

7. **Deployment**

   Deploy only after required checks pass.

8. **Production monitoring**

   Monitor errors, latency and user-facing failures.

Not every test needs to run on every pull request. A sensible strategy is to run fast checks first, critical E2E tests before merging, and broader regression suites on a schedule or before release.

## **7. How to use AI coding tools safely**

Don't ask AI only:

> Implement this feature.

Give it a verification responsibility as well:

**Before implementation**

- Understand existing architecture.
- Identify affected components and services.
- Identify existing tests.
- List potential regression scenarios.

**During implementation**

- Add unit and component tests.
- Add loading, error and empty states.
- Preserve existing behavior.
- Avoid unnecessary architectural changes.

**After implementation**

- Run lint and TypeScript checks.
- Run relevant tests.
- Run production build.
- Run critical E2E tests.
- Review the diff for unintended changes.
- Report what passed, what failed and what was not tested.

AI should never claim a test passed unless it actually ran and observed the result.

## **8. Where Bug0 Passmark fits**

A useful distinction from the infographic: Passmark is an AI-assisted browser regression-testing library built on Playwright, rather than a separate replacement for all testing tools.

Its published approach includes:

- Natural-language test steps.
- Playwright-based browser actions.
- Caching successful actions for subsequent runs.
- Re-resolving actions when UI changes.
- AI-assisted assertions.

You can explore the [Passmark project](https://ai.bug0.com/?utm_source=chatgpt.com) and its [product explanation](https://bug0.com/p/passmark?utm_source=chatgpt.com).&#x20;

[image](https://www.google.com/s2/favicons?domain=https://ai.bug0.com&sz=32)

ai.bug0.com+1

AI-assisted tests can reduce test-authoring and maintenance effort, but they still need human review. A self-healing test must not silently accept an incorrect user journey.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.infoq.com&sz=32)

InfoQ+1

## **9. Senior React interview questions**

1. Why does a successful production build not guarantee application correctness?
2. What is the difference between component testing and E2E testing?
3. When would you choose Playwright over Cypress?
4. Why can visual regression tests produce false positives?
5. How would you test a React component with loading, success, empty and error states?
6. How do you prevent flaky E2E tests?
7. How would you test a feature that depends on multiple APIs?
8. How do you verify that an AI-generated change hasn't broken existing functionality?
9. What should block a production deployment?
10. How would you design a verification pipeline for an application with 100 features?

**The most important interview takeaway:**

Fast coding increases the amount of change a team can introduce. Engineering maturity is the ability to detect incorrect changes quickly, reproduce failures reliably, and release only when there is sufficient evidence that critical behavior still works.

**Fast implementation creates output. Fast, reliable verification creates release confidence.**

# **Fast Code ≠ Fast Confidence: 10 Senior React Testing Scenarios**

The central idea is that **a successful build proves that the application can be compiled, not that the application behaves correctly.**

With AI-assisted development, code can be generated quickly, but every change can affect existing components, API contracts, routing, authentication, state management and user workflows.

A senior developer needs a verification strategy that catches regressions at multiple levels.

## **1. Why does a successful production build not guarantee application correctness?**

A production build generally verifies that the application can be compiled and bundled. It does not prove that every user workflow works correctly.

### **What a successful build checks**

- Syntax and compilation.
- Module resolution.
- Type checking, if configured.
- Asset bundling.
- Some static analysis.

### **What it does not necessarily check**

- API integration failures.
- Incorrect business logic.
- Broken navigation.
- Authentication and authorization problems.
- Runtime exceptions.
- Incorrect UI states.
- Accessibility problems.
- Visual regressions.
- Race conditions.

**Example:**

```typescript
function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(setUser);
  }, []); // Bug: missing userId dependency

  return <div>{user?.name}</div>;
}
```

This may compile successfully, but changing `userId` will not trigger a new request.

### **How to verify correctness**

Production build

Unit and component tests

Integration and E2E tests

Visual and accessibility checks

Production monitoring

**Interview answer:** A build validates compilation, whereas application correctness requires validating runtime behavior, business rules, integrations and user workflows. I combine static checks, automated tests and production observability.

## **2. What is the difference between component testing and E2E testing?**

They validate different levels of application behavior.

### **Component testing**

Tests an individual component in isolation or with controlled dependencies.

Example: Testing a login form.

```typescript
it("shows validation error for empty email", async () => {
  render(<LoginForm onSubmit={vi.fn()} />);

  await userEvent.click(
    screen.getByRole("button", { name: /login/i })
  );

  expect(
    screen.getByText(/email is required/i)
  ).toBeInTheDocument();
});
```

You can verify:

- Rendering.
- User interactions.
- Validation.
- Loading, success and error states.
- Accessibility semantics.
- Component-specific business behavior.

### **E2E testing**

Tests a complete user journey through the application.

Example using Playwright:

```typescript
test("user can log in", async ({ page }) => {
  await page.goto("/login");

  await page.getByLabel("Email").fill("user@example.com");
  await page.getByLabel("Password").fill("test-password");

  await page
    .getByRole("button", {
      name: "Login",
    })
    .click();

  await expect(page).toHaveURL("/dashboard");

  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
});
```

This verifies the interaction between:

- Browser.
- React application.
- Routing.
- Authentication.
- Backend APIs.
- Session handling.

### **Comparison**

| Component testing             | E2E testing                                                         |
| ----------------------------- | ------------------------------------------------------------------- |
| Tests a component             | Tests a complete workflow                                           |
| Fast                          | Usually slower                                                      |
| Dependencies can be mocked    | Often uses real integrated services or controlled test environments |
| Easier to isolate failures    | Detects integration failures                                        |
| High test volume is practical | Focus on critical journeys                                          |

**Senior-level point:** Don't replace component tests with E2E tests. E2E tests are more expensive to run and diagnose. Use each at the appropriate level.

## **3. When would you choose Playwright over Cypress?**

Both are capable E2E testing frameworks. The decision depends on browser requirements, test architecture, debugging needs and team experience.

[Playwright 101: An Introduction. This article serves as a comprehensive… | by Chaya Thilakumara | Chaya Thilakumara | Medium](https://images.openai.com/static-rsc-4/F5rN5e9g7czoZDE6rw_2bNOJnk2-jLtlCtHULvQ3hPE-NN5S9gNSPvtQqtqweZjcb8nl9eUCbSaiV3CW6MhXqq8LniQ-dB9xJNfO5eplsSFRN7-jsAjaZaHgGA-B4VUqoW41RbAKKy5CUDfwSs_a1ZyRP7NdzSjt8NfLbpZxe1w?purpose=inline)

**Playwright**

- Chromium, Firefox and WebKit.
- Multiple browser contexts.
- Cross-browser testing.
- Parallel workers.
- API testing support.

[Premiers pas avec Cypress](https://images.openai.com/static-rsc-4/oxOP4MEb1Vvn14l0cUfP8erDBe_EQJCkQ5EuCsmimtPFa3tBbIhl0NzUEk3BLIjnseA6AiOhYNGiwYA2z_5qi8Cv7eyWLpRuaYHzH4a0YPZiFzvJNAVo7daJsbD8N_BGtOZV_J7EPojhxkunqIc7K-F4D_NAGVZ32OzmqNX9YQc?purpose=inline)

**Cypress**

- Interactive test runner.
- Time-travel debugging.
- Component testing.
- Network interception.
- Convenient developer feedback.

### **Choose Playwright when:**

1. You need Chromium, Firefox and WebKit coverage.
2. You need multiple isolated browser contexts.
3. You test multiple users or roles simultaneously.
4. You need browser automation across several projects.
5. You want parallel execution and built-in tracing.

### **Choose Cypress when:**

1. Your team prefers its interactive developer test runner.
2. You want convenient component testing and E2E workflows.
3. You benefit from its command snapshots and debugging experience.
4. Your browser requirements fit its supported environment.

### **Example: Multiple user sessions**

Playwright:

```typescript
test("admin and customer have different access", async ({ browser }) => {
  const adminContext = await browser.newContext();
  const customerContext = await browser.newContext();

  const adminPage = await adminContext.newPage();
  const customerPage = await customerContext.newPage();

  await adminPage.goto("/admin");
  await customerPage.goto("/admin");

  await expect(adminPage).toHaveURL("/admin");

  await expect(customerPage).toHaveURL(/login|forbidden/);

  await adminContext.close();
  await customerContext.close();
});
```

**Important:** Neither tool automatically makes tests reliable. Poor selectors, shared test data and timing assumptions can make tests flaky in either framework.

**Interview answer:** I would choose Playwright when cross-browser coverage, isolated contexts and parallel E2E execution are important. Cypress is a strong choice when interactive debugging and developer-focused workflows are the priority.

## **4. Why can visual regression tests produce false positives?**

Visual regression testing compares a screenshot of the current UI against an approved baseline.

A test reports a difference when the screenshots do not match within the configured tolerance.

But not every difference is a real defect.

[Visual review agent | BrowserStack Docs](https://images.openai.com/static-rsc-4/-WB81-lCM9gaiAscudpuEFmbAs691Ta0sJnjZY9hjmzwe6tai8N2DB01un17zrHLYljvWITd6cftQkY1wr5J57RI9RRnKdMpWA8YmzL0dugjZ2LQ-En79-PFkoyZIrqPOyvBpSMEqwimMWSDn3DA6cmJb3L-zXsw7i-fblGwdP4?purpose=inline)

[Putting Pets in Pajamas with Chromatic’s E2E integrations](https://images.openai.com/static-rsc-4/bFPCMMfQl_eF63BN6xFQ1IQHn4SpFKRE__L9k6VCZyuowhpdL6Nhfs60A-ewpyzLNhCqaAgT-whb2PGHwsvYHOQ88nP70bW0dEhGeOY_AgceTupgNoUJLULcPZ5CsZ1MzxruDI-cGYk6j1IiSchbrcDM95WB3Wz8BPaaf75cGsQ?purpose=inline)

[Updating visual baselines and models in mabl](https://images.openai.com/static-rsc-4/DAuoH8k_jWqSL3US1CXCRSF17pSjQP8ObmubA8aXyKN8GQ6PH8O9b1lJIlLGZQX45zbUNszGQ_zaf6MWShNl2QUDpIqIw3ZcUibAUJzFnUiuKF6UqygeTAuBUnAJJFdd0Hg7EwoU0H6RHs4kjChP4yUVMAiFD5773x-y6x_GLgU?purpose=inline)

11

### **Common causes**

| Cause               | Example                                         |
| ------------------- | ----------------------------------------------- |
| Dynamic content     | Current date or random username                 |
| Animations          | Element captured at a different animation frame |
| Fonts               | Font loaded after screenshot                    |
| Browser differences | Different rendering engines                     |
| Screen dimensions   | Different viewport sizes                        |
| Images              | Remote image changes                            |
| Time zones          | Different date formatting                       |
| Antialiasing        | Small pixel differences                         |

### **Example**

A dashboard displays:

```typescript
<p>Last updated: {new Date().toLocaleString()}</p>
```

The screenshot may differ every time the test runs.

### **How to reduce false positives**

**1. Freeze time**

Use a fixed date in tests.

**2. Use deterministic test data**

Avoid random values and uncontrolled API responses.

**3. Wait for fonts and images**

Ensure the UI is ready before capturing a screenshot.

**4. Disable animations**

```css
.visual-test *,
.visual-test *::before,
.visual-test *::after {
  animation: none !important;
  transition: none !important;
  caret-color: transparent !important;
}
```

**5. Use consistent environments**

Keep browser version, viewport, operating system and fonts consistent.

**6. Use sensible visual thresholds**

A small antialiasing difference should not necessarily fail the entire suite.

**Important:** Don't hide large regions of the UI from visual testing just to make tests pass. That can conceal genuine regressions.

**Interview answer:** Visual regression tests can produce false positives because screenshots are sensitive to environmental and dynamic differences. I make test data, time, browser and rendering conditions deterministic, then use carefully selected thresholds.

## **5. How would you test a React component with loading, success, empty and error states?**

**Key concept: Test every meaningful UI state, not only the successful response.**

Consider a user list component.

### **Component**

```typescript
type User = {
  id: number;
  name: string;
};

type UserListProps = {
  users: User[];
  loading: boolean;
  error: Error | null;
};

function UserList({
  users,
  loading,
  error,
}: UserListProps) {
  if (loading) {
    return <p role="status">Loading users...</p>;
  }

  if (error) {
    return <p role="alert">Unable to load users</p>;
  }

  if (users.length === 0) {
    return <p>No users found</p>;
  }

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

### **Test all four states**

```typescript
describe("UserList", () => {
  it("shows loading state", () => {
    render(
      <UserList
        users={[]}
        loading={true}
        error={null}
      />
    );

    expect(
      screen.getByRole("status")
    ).toHaveTextContent("Loading users...");
  });

  it("shows users", () => {
    render(
      <UserList
        users={[{ id: 1, name: "John" }]}
        loading={false}
        error={null}
      />
    );

    expect(
      screen.getByText("John")
    ).toBeInTheDocument();
  });

  it("shows empty state", () => {
    render(
      <UserList
        users={[]}
        loading={false}
        error={null}
      />
    );

    expect(
      screen.getByText("No users found")
    ).toBeInTheDocument();
  });

  it("shows error state", () => {
    render(
      <UserList
        users={[]}
        loading={false}
        error={new Error("API failed")}
      />
    );

    expect(
      screen.getByRole("alert")
    ).toBeInTheDocument();
  });
});
```

### **Additional senior-level test cases**

Don't stop at four states.

Consider:

- Loading followed by success.
- Loading followed by error.
- Empty response versus null response.
- Duplicate records.
- Long names and large datasets.
- Retry after failure.
- Component unmount during request.
- Stale response after changing filters.
- Refresh while old data is visible.

**Important:** For a component connected to TanStack Query, also test the hook's behavior and API interaction separately. Avoid testing all server-state behavior through one giant component test.

**Interview answer:** I use state-based component tests to verify loading, success, empty and error rendering. I then test transitions, retries, cancellation, stale responses and accessibility behavior.

## **6. How do you prevent flaky E2E tests?**

**Key concept: Make tests deterministic and independent.**

A flaky test sometimes passes and sometimes fails without a meaningful code change.

### **Common causes**

1. Fixed sleeps such as `waitForTimeout(5000)`.
2. Unstable CSS selectors.
3. Shared test data between parallel tests.
4. Network timing differences.
5. Animations and asynchronous rendering.
6. Tests depending on execution order.
7. Incomplete cleanup.
8. Race conditions.

### **Problematic example**

```typescript
await page.click("#submit");

await page.waitForTimeout(5000);

await expect(page.locator(".success")).toBeVisible();
```

This waits five seconds regardless of whether the application has finished.

### **Better approach**

```typescript
await page
  .getByRole("button", {
    name: "Submit",
  })
  .click();

await expect(page.getByRole("alert")).toHaveText("Saved successfully");
```

Playwright automatically retries supported assertions until they pass or time out.

### **Eight practices for reliable tests**

| Practice               | Implementation                                |
| ---------------------- | --------------------------------------------- |
| Stable selectors       | Use roles, labels and test IDs                |
| Auto-waiting           | Wait for actual conditions                    |
| Isolated data          | Create unique test records                    |
| Independent tests      | Avoid execution-order dependencies            |
| Controlled APIs        | Mock unreliable dependencies when appropriate |
| Cleanup                | Remove test data                              |
| Consistent environment | Fix viewport and browser configuration        |
| Debugging              | Capture traces, screenshots and logs          |

### **Playwright configuration**

```typescript
import { defineConfig } from "@playwright/test";

export default defineConfig({
  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 4 : undefined,

  use: {
    baseURL: "http://localhost:5173",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
});
```

**Important senior-level point:** Retries can help identify flaky tests, but they don't fix the underlying issue. Track the flaky-test rate and investigate tests that pass only after retries.

**Interview answer:** I prevent flakiness through deterministic data, isolated test environments, condition-based waiting, stable selectors and independent tests. I use retries for diagnostics, not as a permanent solution.

## **7. How would you test a feature that depends on multiple APIs?**

**Key concept: Test both individual API behavior and the complete integration.**

Consider a dashboard that depends on three APIs:

```plaintext
Dashboard
    |
    |---- User API
    |
    |---- Transaction API
    |
    |---- Notification API
```

The dashboard should handle each dependency independently where possible.

### **Step 1: Define API contracts**

Example:

```typescript
type DashboardData = {
  user: User;
  transactions: Transaction[];
  notifications: Notification[];
};
```

Define expected behavior for:

- Successful response.
- Empty response.
- Failed response.
- Invalid response shape.
- Slow response.
- Timeout.
- Partial failure.

### **Step 2: Test independent API calls**

```typescript
const results = await Promise.allSettled([
  userService.getUser(),
  transactionService.getTransactions(),
  notificationService.getNotifications(),
]);
```

`Promise.allSettled` allows successful results to remain available even if another request fails.

But whether partial success is acceptable depends on the product requirements.

For example:

- User API failure: Dashboard may not be usable.
- Transaction API failure: Show an error in the transaction widget.
- Notification API failure: Other dashboard sections can remain available.

### **Step 3: Test API combinations**

| User API | Transaction API | Notification API | Expected behavior         |
| -------- | --------------- | ---------------- | ------------------------- |
| Success  | Success         | Success          | Full dashboard            |
| Success  | Failure         | Success          | Transaction error         |
| Success  | Empty           | Success          | Empty transaction state   |
| Failure  | Success         | Success          | Dashboard-level error     |
| Success  | Slow            | Success          | Transaction loading state |
| Success  | Success         | Failure          | Notification error        |

### **Step 4: Use Playwright API mocking**

```typescript
test("dashboard handles transaction API failure", async ({ page }) => {
  await page.route("**/api/transactions", (route) =>
    route.fulfill({
      status: 500,
      json: {
        message: "Server error",
      },
    }),
  );

  await page.route("**/api/user", (route) =>
    route.fulfill({
      status: 200,
      json: {
        id: 1,
        name: "John",
      },
    }),
  );

  await page.goto("/dashboard");

  await expect(page.getByText("John")).toBeVisible();

  await expect(page.getByText(/unable to load transactions/i)).toBeVisible();
});
```

### **Step 5: Test real integration separately**

Mocking is useful for deterministic failure scenarios, but it cannot prove that real backend integrations work.

Add integration tests that validate:

- API contracts.
- Authentication.
- Response schemas.
- Backend compatibility.
- Database behavior.

**Senior-level consideration:** Test race conditions too. If the user changes a date filter while three APIs are loading, an older response must not overwrite the latest dashboard state.

**Interview answer:** I test individual APIs, their combinations, partial failures and the complete dashboard workflow. I use controlled mocks for deterministic scenarios and integration tests to verify actual API contracts.

## **8. How do you verify that an AI-generated change hasn't broken existing functionality?**

**Key concept: Treat AI-generated code like code written by any developer.**

AI can generate working code that unintentionally changes existing behavior.

For example, an AI-generated dashboard optimization might:

- Change a query key.
- Remove an effect dependency.
- Modify shared component behavior.
- Break authentication.
- Introduce a race condition.
- Change API request parameters.
- Remove an accessibility attribute.

### **Recommended verification process**

1. **Understand the change**

   Identify modified files, dependencies and affected features.

2. **Review the diff**

   Check logic, side effects, API contracts and component behavior.

3. **Run static checks**

   TypeScript, ESLint, formatting and production build.

4. **Run targeted tests**

   Unit and component tests for modified functionality.

5. **Run regression tests**

   Validate dependent features and existing user journeys.

6. **Run E2E and visual checks**

   Verify critical workflows and important UI changes.

7. **Monitor after deployment**

   Check errors, latency and business metrics.

### **Example: AI changes a shared Button component**

Suppose the AI modifies:

```typescript
function Button({
  disabled,
  loading,
  children,
}: ButtonProps) {
  return (
    <button disabled={disabled || loading}>
      {loading ? "Loading..." : children}
    </button>
  );
}
```

You should investigate:

- Do existing buttons still work?
- Is keyboard interaction preserved?
- Are forms submitting correctly?
- Are loading states accessible?
- Do all variants still render correctly?
- Has the component's API changed?
- Are buttons inside dialogs affected?

### **Use an impact-based test strategy**

| Change              | Required verification                       |
| ------------------- | ------------------------------------------- |
| Text or styling     | Component + visual tests                    |
| Shared UI component | Component + dependent feature tests         |
| API service         | Service + integration tests                 |
| Authentication      | Auth + protected-route E2E tests            |
| Routing             | Navigation + deep-link E2E tests            |
| State management    | State transition + regression tests         |
| Payment or checkout | Business logic + integration + critical E2E |

### **Example CI commands**

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run test:component
npm run build
npm run test:e2e
```

**Additional senior-level practices:**

- Review the complete diff, not only the new code.
- Ask AI to identify affected dependencies and possible regressions.
- Compare behavior before and after the change.
- Require tests for changed business logic.
- Use feature flags for risky changes.
- Deploy gradually and monitor.
- Keep a rollback strategy.

**Interview answer:** I don't trust AI-generated code simply because it compiles or its new feature works. I review the diff, identify impacted features, run targeted and regression tests, validate critical user journeys and monitor production behavior.

## **9. What should block a production deployment?**

**Key concept: Release gates should be based on risk and impact.**

A deployment should be blocked when there is evidence that it could cause unacceptable security, correctness, reliability or business problems.

### **Recommended deployment gates**

| Gate              | Deployment-blocking condition             |
| ----------------- | ----------------------------------------- |
| Compilation       | Production build fails                    |
| Type checking     | Type errors in required checks            |
| Linting           | Configured critical violations            |
| Unit tests        | Required tests fail                       |
| Integration tests | Important contracts fail                  |
| E2E tests         | Critical user journeys fail               |
| Security          | Critical or unacceptable vulnerabilities  |
| Accessibility     | Agreed critical accessibility checks fail |
| Visual tests      | Unapproved important visual regressions   |
| Performance       | Important agreed budgets exceeded         |

### **Example: CI pipeline**

```plaintext
Pull Request
    |
    v
Install Dependencies
    |
    v
Lint + TypeScript
    |
    v
Unit Tests
    |
    v
Component Tests
    |
    v
Production Build
    |
    v
Integration Tests
    |
    v
E2E Tests
    |
    v
Security + Accessibility Checks
    |
    v
Deployment Approval
    |
    v
Staging
    |
    v
Production
```

### **What about flaky tests?**

Not every flaky test should permanently block every deployment.

However:

- Critical user journey failures should block.
- Known flaky tests should be tracked and quarantined with ownership.
- Quarantining must not silently hide genuine regressions.
- Security and data-integrity failures should have strict release policies.

### **Production rollout**

Use progressive deployment when possible:

1. Deploy to a small percentage of users.
2. Monitor error rates and latency.
3. Compare against the baseline.
4. Increase rollout if healthy.
5. Automatically pause or roll back when defined thresholds are exceeded.

### **Example release thresholds**

These are illustrative; actual thresholds should be based on service objectives.

```plaintext
HTTP 5xx rate increases significantly
    → Stop rollout

Critical checkout E2E fails
    → Block release

Authentication regression detected
    → Block release

p95 latency exceeds agreed budget
    → Pause rollout
```

**Senior-level point:** A successful CI pipeline is not a guarantee against all production failures. It reduces known risks. Progressive rollout and observability address risks that testing cannot fully eliminate.

**Interview answer:** I would block releases for critical test failures, security vulnerabilities, broken contracts, unacceptable performance regressions and failures in business-critical workflows. I would combine CI gates with gradual rollout and production monitoring.

## **10. How would you design a verification pipeline for an application with 100 features?**

**Key concept: Risk-based testing, automation and ownership.**

You cannot realistically run every possible test combination for 100 features on every code change.

You need a layered strategy that balances speed, coverage, confidence and maintenance cost.

### **Step 1: Classify the features**

Example:

| Feature category | Examples                      | Risk                |
| ---------------- | ----------------------------- | ------------------- |
| Critical         | Login, payments, checkout     | Very high           |
| Business         | Orders, transactions, reports | High                |
| Shared UI        | Modal, table, dropdown        | Medium              |
| Supporting       | Tooltips, labels, themes      | Low                 |
| Experimental     | New beta functionality        | Depends on exposure |

Risk should also account for usage, change frequency, dependency reach and failure impact.

### **Step 2: Establish a testing pyramid**

**E2E**

Few critical journeys

**Integration**

API and feature integration

**Component**

UI behavior and states

**Unit**

Many fast isolated tests

Conceptual distribution: more isolated tests, fewer expensive end-to-end tests.

### **Step 3: Create a layered CI strategy**

| Pipeline stage | Tests                              | When                              |
| -------------- | ---------------------------------- | --------------------------------- |
| Stage 1        | Lint, typecheck, unit              | Every PR                          |
| Stage 2        | Component tests                    | Every PR                          |
| Stage 3        | Affected feature integration tests | Every PR                          |
| Stage 4        | Critical E2E journeys              | Every PR or merge gate            |
| Stage 5        | Full E2E suite                     | Scheduled and release             |
| Stage 6        | Visual regression                  | UI-related changes                |
| Stage 7        | Security and performance           | PR and release, according to cost |
| Stage 8        | Production smoke tests             | After deployment                  |

### **Step 4: Implement affected-feature testing**

Imagine the application has:

```plaintext
src/
  features/
    auth/
    dashboard/
    orders/
    payments/
    reports/
    notifications/
    profile/
    settings/
```

If you modify `payments`, don't run only payment tests.

Also identify dependent features:

```plaintext
Payments
   |
   |---- Orders
   |
   |---- Dashboard
   |
   |---- Reports
   |
   |---- Notifications
```

A change to payment status may affect all four.

Build a dependency map using:

- Imports and module boundaries.
- API contracts.
- Shared state.
- Events.
- Route dependencies.
- Business workflows.

Use affected-feature testing to choose the fast targeted suite, but retain a broader scheduled or release suite to catch dependency gaps.

### **Step 5: Use Storybook for UI isolation**

[Testing component interactions | Storybook Tutorials](https://images.openai.com/static-rsc-4/0pa5Ofd6GZnPLfkQlKn2A7u4zw0uxbFhGJA93XOw-FvHDc0HApJ_Y5ney9uaRj81lrjVM0R6xG1VtfITIqbJ1Qa6DMv970b_L_406jbIVtfQCGDL_klpClaOW3xl34LR3SE9CaIMo4A8TIwQygk7xHjpuvdPEXf8RjZI4z7xJZc?purpose=inline)

[How we develop the Apify platform locally](https://images.openai.com/static-rsc-4/zBrzfertsr9X002NHjLjtrgTtbIJCXCcNPX0yzIDryDzCgE2zkk_rsrSgfd37dq2xSbgLanHoW2Byj-PT9MRJvHBn-eTTEEtzvGq2DGyMlhYrGE5dEOaPxCOUbXO_AZCsR7WJo2uxdeKb3rhU_CXydTnlh7OdeF760nj8EJzdo4?purpose=inline)

[How we maintain the quality of your academy | Easy LMS](https://images.openai.com/static-rsc-4/cLbjNTOYj7xxmHnPHDsHqQ_bVD5ECaoPu5KapKWMwa5EFE9voRSZCCfObDXS0KesDyw8fV0EebskW40oivId03kxVn-wVoH-IzE2xgcl-eBISJ654olsRafON4Dej-D5sR4UhffFNSx2aFf9Qdu5atW_RrTEHOIcjU3rPbKjGIo?purpose=inline)

14

Create stories for important states:

```typescript
export const Default = {
  args: {
    loading: false,
    disabled: false,
  },
};

export const Loading = {
  args: {
    loading: true,
  },
};

export const Disabled = {
  args: {
    disabled: true,
  },
};
```

Storybook helps developers inspect components independently of the full application.

Add interaction tests and visual regression checks for important stories.

### **Step 6: Add observability**

Testing happens before deployment. Observability helps determine whether the application is behaving correctly after deployment.

Monitor:

- JavaScript runtime errors.
- API failures.
- HTTP 4xx/5xx rates.
- Core Web Vitals.
- p95/p99 latency.
- Feature-specific business metrics.
- User workflow completion.
- Error rates by release version.

### **Step 7: Use progressive deployment**

For risky features:

```plaintext
Feature disabled
      |
      v
Internal users
      |
      v
Small user percentage
      |
      v
Expanded rollout
      |
      v
Full release
```

If monitoring detects a regression, stop rollout or disable the feature flag.

Remember that disabling a flag cannot automatically reverse database changes or undo external side effects.

### **Step 8: Measure verification effectiveness**

Don't measure success only by the number of tests.

Track:

| Metric                     | What it measures                    |
| -------------------------- | ----------------------------------- |
| Test execution time        | Feedback speed                      |
| Flaky-test rate            | Test reliability                    |
| Escaped defects            | Bugs reaching production            |
| Regression rate            | Existing features broken by changes |
| Mean time to detect        | How quickly failures are discovered |
| Mean time to recover       | How quickly service is restored     |
| Critical workflow coverage | Protection of business operations   |

**Interview answer:** For 100 features, I would build a risk-based verification pipeline using unit, component, integration, E2E, visual and production monitoring layers. I would use dependency-based test selection for fast PR feedback, while running broader regression suites on scheduled builds and releases.

# **Final senior-level revision**

## **Which tool solves which problem?**

| Tool                   | Primary responsibility                   |
| ---------------------- | ---------------------------------------- |
| Vitest / Jest          | Unit testing                             |
| React Testing Library  | Component behavior testing               |
| Playwright             | E2E and browser automation               |
| Cypress                | E2E and component testing                |
| Storybook              | Isolated UI development                  |
| Chromatic              | Storybook visual testing and review      |
| Percy                  | Visual regression testing                |
| Observability platform | Production behavior and error monitoring |

These tools complement each other. For example, Storybook does not replace E2E testing, and E2E testing does not replace production observability.

## **Ten interview questions: Core concepts**

| #   | Question               | Expected concept                 |
| --- | ---------------------- | -------------------------------- |
| 1   | Build vs correctness   | Static vs runtime verification   |
| 2   | Component vs E2E       | Testing scope                    |
| 3   | Playwright vs Cypress  | Tool selection                   |
| 4   | Visual false positives | Deterministic screenshots        |
| 5   | Four component states  | State-based testing              |
| 6   | Flaky tests            | Determinism and isolation        |
| 7   | Multiple APIs          | Integration and partial failures |
| 8   | AI-generated code      | Regression verification          |
| 9   | Deployment blockers    | Release gates                    |
| 10  | 100 features           | Risk-based test architecture     |

## **Practical senior developer exercise**

Imagine you have a React financial dashboard containing:

- 100 features.
- 20 shared components.
- 15 API integrations.
- Authentication and role-based access.
- 50,000 transactions.
- Real-time updates.
- AI-generated code changes every day.

**Scenario:** An AI tool modifies the shared DataTable component to improve rendering performance.

What would you verify?

1. Existing sorting and filtering still work.
2. Pagination and virtualization remain correct.
3. Keyboard navigation and accessibility remain intact.
4. Loading, empty and error states still work.
5. Large datasets render correctly.
6. Existing feature screens using DataTable have no regressions.
7. Visual snapshots contain no unexpected changes.
8. Performance actually improves under representative workloads.
9. No memory or event-listener leaks are introduced.
10. Production monitoring confirms the change is healthy.

**The most important senior-level takeaway:**

Fast implementation is useful, but fast and reliable verification is what allows a team to release frequently without losing confidence in existing functionality.
