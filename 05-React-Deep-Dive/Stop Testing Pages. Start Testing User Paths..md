# **Stop Testing Pages. Start Testing User Paths.**

This is an important shift in senior frontend testing.

**Page-based testing verifies individual screens. Path-based testing verifies whether users can achieve their goals across multiple screens, APIs, and application states.**

A page can work perfectly in isolation while the complete customer journey is broken.

Let's explore this through 10 senior React testing scenarios.

## **1. Why is page-based testing insufficient for validating a product?**

Imagine an application has a signup page, verification page, login page and dashboard.

All four pages render successfully.

But the actual workflow is:

```plaintext
Signup
   |
   v
Create account API
   |
   v
Send verification email
   |
   v
Verify email
   |
   v
Login
   |
   v
Create session
   |
   v
Dashboard
   |
   v
Complete first task
```

Potential failures:

- Signup succeeds, but verification email is never sent.
- Verification link expires.
- Login succeeds, but session isn't persisted.
- Redirect sends the user back to login.
- Dashboard API fails.
- Retry loses the user's progress.

Individual page tests may not detect these failures.

**Solution:** Test complete user journeys, including successful and unsuccessful paths.

**Interview answer:** Page tests validate individual UI behavior. User-path tests validate end-to-end business outcomes, including navigation, API interactions, authentication, failure recovery and state persistence.

## **2. How would you design a user journey test for a new user signing up?**

Start with the expected business outcome.

**Goal:** A new user successfully creates an account, verifies their email, logs in and reaches the dashboard.

## **New user journey**

1. Open signup page
2. Enter name, email and password
3. Submit registration
4. Receive verification email
5. Verify email
6. Log in
7. Reach dashboard
8. Success

   Complete the first meaningful action

### **Playwright implementation**

```typescript
test("new user completes signup journey", async ({ page }) => {
  const email = `user-${crypto.randomUUID()}@example.com`;

  await page.goto("/signup");

  await page.getByLabel("Name").fill("Test User");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("TestPassword123!");

  await page
    .getByRole("button", {
      name: "Create account",
    })
    .click();

  await expect(page).toHaveURL(/verify-email/);

  // Test environment provides a verification link.
  const verificationLink = await getVerificationLink(email);

  await page.goto(verificationLink);

  await expect(page.getByText("Email verified")).toBeVisible();

  await page.goto("/login");

  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("TestPassword123!");

  await page
    .getByRole("button", {
      name: "Login",
    })
    .click();

  await expect(page).toHaveURL("/dashboard");

  await expect(
    page.getByRole("heading", {
      name: "Dashboard",
    }),
  ).toBeVisible();
});
```

`getVerificationLink` represents a test-environment helper connected to a controlled email inbox or test email service.

### **What else should you test?**

- Existing email address.
- Invalid email.
- Expired verification link.
- Verification link already used.
- Network failure during registration.
- Duplicate submission.
- Login before verification.
- Session persistence after refresh.

**Senior-level point:** The test should validate the actual business outcome, not simply that the user reached the dashboard URL.

## **3. How do you test failure recovery within a user journey?**

A good user journey must handle failures without losing progress.

Consider:

```plaintext
User enters registration details
           |
           v
       Submit form
           |
           v
       API failure
           |
           v
    Display error message
           |
           v
     User retries
           |
           v
     Registration succeeds
```

### **Example**

```typescript
function SignupForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setLoading(true);
    setError("");

    try {
      await signupService.createAccount({ email });
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <input
        aria-label="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <button
        disabled={loading}
        onClick={handleSubmit}
      >
        {loading ? "Submitting..." : "Create account"}
      </button>

      {error && <p role="alert">{error}</p>}
    </>
  );
}
```

### **Playwright test**

```typescript
test("user can recover from signup API failure", async ({ page }) => {
  let attempts = 0;

  await page.route("**/api/signup", async (route) => {
    attempts++;

    if (attempts === 1) {
      await route.fulfill({
        status: 503,
        json: { message: "Service unavailable" },
      });
      return;
    }

    await route.fulfill({
      status: 201,
      json: { success: true },
    });
  });

  await page.goto("/signup");

  await page.getByLabel("Email").fill("test@example.com");

  await page
    .getByRole("button", {
      name: "Create account",
    })
    .click();

  await expect(page.getByRole("alert")).toBeVisible();

  await expect(page.getByLabel("Email")).toHaveValue("test@example.com");

  await page
    .getByRole("button", {
      name: "Create account",
    })
    .click();

  await expect(page.getByText("Account created")).toBeVisible();
});
```

**Important:** For a real signup API, a retry after a timeout must account for the possibility that the original request already created the account. Use server-side idempotency or a safe duplicate-account response.

## **4. How do you verify that user progress is preserved across navigation and refresh?**

This is particularly important for multi-step forms, onboarding and checkout.

Example:

```plaintext
Step 1: Personal details
         |
         v
Step 2: Address
         |
         v
Step 3: Preferences
         |
         v
Step 4: Confirmation
```

Suppose the user completes steps 1 and 2, refreshes the browser and loses everything.

The pages work, but the journey is broken.

### **Possible persistence strategies**

| Strategy          | Suitable use                       |
| ----------------- | ---------------------------------- |
| React state       | Temporary component state          |
| Context / Zustand | Shared client-side state           |
| URL parameters    | Shareable navigation state         |
| sessionStorage    | Temporary browser-session progress |
| Backend draft     | Durable multi-device progress      |

For important workflows, backend persistence is generally more reliable than keeping everything in React state.

### **Test with Playwright**

```typescript
test("form progress survives browser refresh", async ({ page }) => {
  await page.goto("/onboarding");

  await page.getByLabel("Full name").fill("Test User");

  await page
    .getByRole("button", {
      name: "Continue",
    })
    .click();

  await page.getByLabel("City").fill("Pune");

  await page.reload();

  await expect(page.getByLabel("Full name")).toHaveValue("Test User");

  await expect(page.getByLabel("City")).toHaveValue("Pune");
});
```

This assumes the application has implemented draft persistence.

### **Additional scenarios**

- Browser refresh.
- Back and forward navigation.
- Session expiration.
- Network disconnection.
- User opens the same workflow in another tab.
- User returns after several hours.
- Backend draft conflicts with local changes.

**Senior-level point:** Persistence requires an explicit ownership strategy. If both local state and backend state can change, define which version wins and how conflicts are resolved.

## **5. How would you test an authenticated user journey when the session expires?**

Consider a user working on an order.

```plaintext
Login
  |
  v
Open order
  |
  v
Edit order
  |
  v
Session expires
  |
  v
API returns 401
  |
  v
Refresh session or redirect
  |
  v
User resumes safely
```

### **What should be verified?**

1. Expired sessions are detected.
2. A valid refresh mechanism is attempted when configured.
3. The user isn't trapped in a redirect loop.
4. Unsaved work isn't silently discarded.
5. Invalid refresh credentials lead to a controlled login flow.
6. Sensitive actions aren't executed with invalid credentials.

### **Playwright example**

```typescript
test("expired session redirects user safely", async ({ page }) => {
  await page.goto("/orders/123");

  await page.route("**/api/orders/123", (route) =>
    route.fulfill({
      status: 401,
      json: { message: "Unauthorized" },
    }),
  );

  await page.reload();

  await expect(page).toHaveURL(/login/);

  await expect(page.getByText(/session expired/i)).toBeVisible();
});
```

This tests the unauthenticated fallback. If the application uses refresh-token rotation, add separate tests for successful refresh, failed refresh and concurrent requests receiving 401.

**Senior-level consideration:** Multiple API requests can fail with 401 simultaneously. The client should coordinate refresh attempts rather than sending many refresh requests at once.

## **6. How do you test a user journey that depends on multiple APIs?**

Consider an order checkout journey:

```plaintext
Select product
     |
     v
Cart API
     |
     v
Inventory API
     |
     v
Address API
     |
     v
Payment API
     |
     v
Order API
     |
     v
Order confirmation
```

A successful journey depends on multiple backend services.

### **Test scenarios**

| API       | Failure scenario      | Expected user experience    |
| --------- | --------------------- | --------------------------- |
| Cart      | 500 error             | Cart error and retry        |
| Inventory | Out of stock          | Product unavailable         |
| Address   | Timeout               | Preserve entered address    |
| Payment   | Timeout               | Show pending/unknown status |
| Order     | Failure after payment | Reconcile payment and order |

### **Important: Don't treat all API failures equally**

For example:

- Inventory unavailable: Don't allow an invalid order.
- Address lookup unavailable: Preserve entered information if possible.
- Payment timeout: Don't immediately claim payment failed.
- Notification failure: Order creation may still succeed.

### **How to test**

Use API interception for individual failure cases and controlled backend integration tests for the full journey.

A strong test verifies:

- Correct request payloads.
- Correct API call sequence where required.
- No duplicate payment.
- Correct order status.
- Correct UI recovery.
- No loss of customer progress.

**Interview answer:** I map the journey to its API dependencies, identify critical and optional services, and test both successful and partial-failure scenarios. I also validate business consistency across services.

## **7. How would you test navigation and redirect loops in a user journey?**

Redirect loops frequently occur in authentication and role-based routing.

Example:

```plaintext
/dashboard
    |
    v
Auth check
    |
    v
/login
    |
    v
Auth check
    |
    v
/dashboard
    |
    v
/login
```

### **Common causes**

- Incorrect auth state initialization.
- Token refresh race conditions.
- Incorrect route guards.
- Role mismatch.
- Invalid return URL.
- Incorrect handling of loading states.

### **Playwright test**

```typescript
test("authenticated user can access dashboard", async ({ page }) => {
  await loginAs(page, "customer");

  await page.goto("/dashboard");

  await expect(page).toHaveURL("/dashboard");

  await expect(
    page.getByRole("heading", {
      name: "Dashboard",
    }),
  ).toBeVisible();
});
```

Also test:

```typescript
test("unauthenticated user is redirected to login", async ({ page }) => {
  await page.goto("/dashboard");

  await expect(page).toHaveURL(/login/);
});
```

```typescript
test("user cannot access admin route", async ({ page }) => {
  await loginAs(page, "customer");

  await page.goto("/admin");

  await expect(page).toHaveURL(/forbidden|dashboard/);
});
```

### **Senior-level edge cases**

- Refresh on a protected nested route.
- Open a deep link in a new tab.
- Expired access token.
- Invalid refresh token.
- Role changes while a session is active.
- Redirect URL containing query parameters.
- Browser back after logout.

**Important:** Frontend route guards improve UX but are not security boundaries. The backend must enforce authorization independently.

## **8. How do you verify that users reach the actual business outcome?**

This is where user-path testing becomes more valuable than page testing.

Suppose the goal is not merely to place an order but to complete a successful order.

A page-based test might verify:

```typescript
await expect(page.getByText("Order submitted")).toBeVisible();
```

But this may only prove that a success message appeared.

A stronger test verifies the actual result.

### **Example**

```typescript
test("customer completes an order journey", async ({ page }) => {
  await loginAs(page, "customer");

  await page.goto("/products");

  await page
    .getByRole("button", {
      name: "Add to cart",
    })
    .first()
    .click();

  await page.goto("/checkout");

  await page.getByLabel("Address").fill("Test Address");

  await page
    .getByRole("button", {
      name: "Place order",
    })
    .click();

  await expect(
    page.getByRole("heading", {
      name: "Order confirmed",
    }),
  ).toBeVisible();

  const orderId = await page.getByTestId("order-id").textContent();

  expect(orderId).toBeTruthy();

  // Verify durable backend state using a test helper.
  const order = await testApi.getOrder(orderId!);

  expect(order.status).toBe("CONFIRMED");
});
```

The backend verification helper is an example of a test-environment integration, not a browser action.

### **Business outcomes to validate**

| Journey           | Actual outcome                        |
| ----------------- | ------------------------------------- |
| Signup            | Account created and verified          |
| Login             | Authenticated session established     |
| Checkout          | Correct order created                 |
| Payment           | Authoritative payment result recorded |
| Profile update    | Data persisted                        |
| Document upload   | File stored and accessible            |
| Report generation | Report generated and downloadable     |

**Senior-level point:** UI confirmation and backend business confirmation are different things. Validate the authoritative result for critical workflows.

## **9. How do you prioritize which user journeys should be automated first?**

You cannot automate every possible combination immediately.

Prioritize by business impact, frequency, failure probability and recovery cost.

### **Example prioritization**

| User journey         | Business impact | Priority |
| -------------------- | --------------- | -------- |
| Signup and login     | Critical        | P0       |
| Checkout and payment | Critical        | P0       |
| Password reset       | High            | P1       |
| Order cancellation   | High            | P1       |
| Profile update       | Medium          | P2       |
| Theme selection      | Low             | P3       |

### **Risk-based prioritization**

One simple conceptual model:

\\[ Risk = Impact \times Likelihood \\]

You can expand this with exposure, detectability and recovery cost.

### **Suggested testing strategy**

- P0: Every pull request or required release gate.
- P1: Every relevant pull request and release suite.
- P2: Affected-feature tests and scheduled regression.
- P3: Component tests and targeted checks.

The exact frequency should depend on execution time and risk.

### **Don't forget negative journeys**

For each critical journey, consider:

- What happens when the API fails?
- What happens when the user retries?
- What happens when the session expires?
- What happens when the user navigates backward?
- What happens when the user submits twice?
- What happens when the browser refreshes?

**Interview answer:** I prioritize journeys based on business criticality, user frequency, likelihood of failure and potential impact. I automate critical end-to-end paths first, then add recovery and edge-case coverage.

## **10. How would you build a user-path testing architecture for a React application with 100 features?**

The goal is to organize tests around product journeys while keeping lower-level tests around components and services.

### **Recommended architecture**

```plaintext
tests/
│
├── journeys/
│   ├── authentication/
│   │   ├── signup.spec.ts
│   │   ├── login.spec.ts
│   │   └── password-reset.spec.ts
│   │
│   ├── checkout/
│   │   ├── successful-checkout.spec.ts
│   │   ├── payment-failure.spec.ts
│   │   └── payment-timeout.spec.ts
│   │
│   ├── orders/
│   │   ├── create-order.spec.ts
│   │   └── cancel-order.spec.ts
│   │
│   └── dashboard/
│       ├── dashboard-load.spec.ts
│       └── partial-api-failure.spec.ts
│
├── components/
│   ├── modal.spec.tsx
│   ├── datatable.spec.tsx
│   └── form.spec.tsx
│
├── integration/
│   ├── auth-api.spec.ts
│   ├── payment-api.spec.ts
│   └── order-api.spec.ts
│
├── fixtures/
│   ├── users.ts
│   ├── orders.ts
│   └── test-data.ts
│
└── helpers/
    ├── authentication.ts
    ├── api.ts
    └── cleanup.ts
```

### **Design the journey around user goals**

For example, a financial dashboard might have:

## **Financial application journeys**

**Journey A: New customer**

Signup → Verify email → Login → Complete profile

P0

**Journey B: Investment**

Select investment → Review details → Confirm → Verify transaction

P0

**Journey C: Portfolio**

Login → Open portfolio → Load holdings → Filter → Export

P1

**Journey D: Account management**

Open profile → Edit details → Save → Verify persistence

P1

### **Build reusable journey helpers**

```typescript
async function loginAs(page: Page, user: TestUser) {
  await page.goto("/login");

  await page.getByLabel("Email").fill(user.email);
  await page.getByLabel("Password").fill(user.password);

  await page
    .getByRole("button", {
      name: "Login",
    })
    .click();

  await expect(page).toHaveURL("/dashboard");
}
```

Avoid turning helpers into opaque abstractions. A test should still make the user's journey understandable.

### **Pipeline design**

| Pipeline        | What runs                                   |
| --------------- | ------------------------------------------- |
| Developer local | Targeted component and unit tests           |
| Pull request    | Changed-feature tests and critical journeys |
| Main branch     | Broader integration and regression tests    |
| Nightly         | Full browser and cross-browser suite        |
| Pre-production  | Critical user paths and smoke tests         |
| Production      | Health checks and business monitoring       |

### **Production verification**

After deployment, monitor:

- Signup completion rate.
- Login success rate.
- Checkout completion rate.
- Payment success and unknown-outcome rates.
- User drop-off between journey steps.
- API failure rates.
- Frontend runtime errors.

A feature can pass automated tests and still fail for real users because of unexpected data, third-party outages or production-specific behavior.

# **Final revision: Page testing vs user-path testing**

| Dimension        | Page-based testing | User-path testing         |
| ---------------- | ------------------ | ------------------------- |
| Focus            | Individual screen  | User goal                 |
| Boundary         | Route/component    | Complete workflow         |
| API behavior     | Often mocked       | Integrated or controlled  |
| Navigation       | Individual route   | Multi-step journey        |
| Failure recovery | Local state        | Entire journey            |
| Persistence      | Component state    | Across navigation/session |
| Success criteria | UI renders         | Business outcome achieved |
| Best use         | UI correctness     | Product correctness       |

## **Five principles to remember**

1. **Start with the user goal**, not the React component.
2. **Test transitions**, not just static states.
3. **Test failure recovery**, not only successful flows.
4. **Verify persistence**, especially for important workflows.
5. **Verify business outcomes**, not merely success messages.

## **Practice: Senior developer interview challenge**

**Test your understanding**

0/4 answered

**1. A signup page passes every component test, but users cannot complete registration. What should you investigate first?**

CSS and styling

The complete signup journey and API/email verification integration

React.memo usage

**2. A payment request times out. What should the UI communicate?**

Payment definitely failed

Payment definitely succeeded

Payment status is being confirmed

**3. A user refreshes during a multi-step application form. What should your test verify?**

Only that the page renders

That entered progress is restored according to the persistence design

That React remounts the component

**4. What is the strongest evidence that checkout succeeded?**

The button was clicked

A success toast appeared

The authoritative order and payment states are correct

Check answers

**The key mindset:** Don't ask only, "Does this React page work?"

Ask: **"Can the user start, complete, recover from failure and achieve the outcome they came for?"**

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

1. How would you test a sticky header that blocks an important button?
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

1. When should you use Playwright, BrowserStack and visual regression tools together?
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
