# **Error Messages That Preserve Dignity — Senior React Developer Explanation**

This cheatsheet describes an important frontend engineering principle:

**An error message is not just a notification. It is part of the application's recovery workflow.**

A good error experience answers three questions:

1. What happened?
2. What happened to my data?
3. What should I do next?

Let's connect this to real React applications, backend APIs, production scenarios and senior-level interview questions.

## **1. The 3-question test**

Consider a financial dashboard where a user updates their bank account details.

A generic error:

```plaintext
Something went wrong.
```

The user doesn't know:

- Whether the information was saved.
- Whether the old information is still available.
- Whether retrying is safe.

A better message:

```plaintext
We couldn't update your bank account details.
Your previous details are unchanged.
Check your information and try again.
```

However, only say the previous details are unchanged if the backend can confirm that.

### **Technical implementation**

Separate technical errors from user-facing messages.

```typescript
type AppError = {
  code: string;
  message: string;
  retryable: boolean;
  recoveryAction: "retry" | "edit" | "login" | "contact-support";
};
```

Example:

```typescript
const error: AppError = {
  code: "PROFILE_UPDATE_FAILED",
  message: "We couldn't save your profile.",
  retryable: true,
  recoveryAction: "retry",
};
```

The backend error code helps the frontend select an appropriate message and recovery action. Avoid showing raw backend exception messages to users.

## **2. The error message formula**

## **Error message structure**

**WHAT HAPPENED**

We couldn't upload your document.

**WHAT WAS SAVED**

Your existing documents are still available.

**WHAT TO DO NEXT**

Check your connection and upload again.

This formula should adapt to the actual outcome.

For example, an API timeout does not necessarily mean the operation failed. The server may have completed it even though the browser never received the response.

In that case, use:

```plaintext
We couldn't confirm whether your payment completed.
Check your transaction status before trying again.
```

This avoids accidentally encouraging duplicate payments.

## **3. Translate technical errors into user-friendly messages**

A senior React developer should build a centralized error-handling strategy rather than writing unrelated error messages in every component.

| Technical error | User-facing message                               | Recovery                      |
| --------------- | ------------------------------------------------- | ----------------------------- |
| HTTP 400        | Some information is missing or invalid.           | Review the highlighted fields |
| HTTP 401        | Your session has expired.                         | Sign in again                 |
| HTTP 403        | You don't have permission to perform this action. | Contact your administrator    |
| HTTP 404        | We couldn't find this project.                    | Return to projects            |
| HTTP 409        | This record has changed.                          | Refresh and review            |
| HTTP 422        | Please correct the highlighted information.       | Edit fields                   |
| HTTP 429        | Too many requests.                                | Wait and retry                |
| HTTP 500        | We couldn't complete your request.                | Retry if safe                 |
| Network error   | We couldn't connect to the server.                | Check your connection         |
| Timeout         | We couldn't confirm the result.                   | Check the operation status    |

Important distinctions:

- `401` generally means authentication is missing or invalid.
- `403` means the server understood the request but denied access.
- `409` often represents a state conflict.
- `500` does not tell you whether a business operation was committed before the failure.

Never assume every `500` or timeout is safe to retry.

## **4. Protect the user's work**

This is one of the most important frontend engineering responsibilities.

Imagine a profile form:

```plaintext
Name: Sudhir
Email: example@email.com
Phone: 1234567890
```

The user submits it, but the API fails.

Bad behavior:

- Clear the form.
- Remove entered values.
- Force the user to start again.

Better behavior:

- Preserve form state.
- Display the error near the form.
- Allow correction or retry.
- Prevent duplicate submissions where appropriate.

### **React implementation**

```typescript
import { useState } from "react";

type Profile = {
  name: string;
  email: string;
};

export function ProfileForm() {
  const [form, setForm] = useState<Profile>({
    name: "",
    email: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("PROFILE_SAVE_FAILED");
      }

      setError("");
    } catch {
      setError(
        "We couldn't save your profile. Your entered information is still available. Try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name
        <input
          value={form.name}
          onChange={e =>
            setForm(prev => ({
              ...prev,
              name: e.target.value
            }))
          }
        />
      </label>

      <label>
        Email
        <input
          value={form.email}
          onChange={e =>
            setForm(prev => ({
              ...prev,
              email: e.target.value
            }))
          }
        />
      </label>

      {error && (
        <p role="alert">
          {error}
        </p>
      )}

      <button disabled={loading}>
        {loading ? "Saving..." : "Save profile"}
      </button>
    </form>
  );
}
```

This example preserves the form values after a request failure. In production, also distinguish validation errors, authentication errors, conflicts, timeouts and uncertain operation outcomes.

## **5. Give users a recovery path**

Different errors require different recovery actions.

**Retry**

Temporary network or service failure.

**Edit**

Invalid or missing user input.

**Sign in again**

Session expired.

**Go back**

Invalid navigation or unavailable resource.

**Contact support**

A problem requires human assistance.

**Save draft**

Long workflows where losing progress would be costly.

### **Important retry distinction**

| Operation         | Retry strategy                            |
| ----------------- | ----------------------------------------- |
| GET project list  | Usually safe                              |
| GET profile       | Usually safe                              |
| POST create order | Use idempotency key                       |
| POST payment      | Use same idempotency key and check status |
| PUT profile       | Depends on concurrency and API semantics  |
| DELETE resource   | Depends on API semantics and idempotency  |

A disabled button prevents some duplicate clicks, but it does not guarantee backend idempotency.

## **6. Think beyond the message: Error state architecture**

A robust frontend should model request states explicitly.

For example:

```typescript
type RequestState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "validation-error"; errors: Record<string, string> }
  | { status: "failure"; message: string; retryable: boolean }
  | { status: "unknown-outcome"; operationId: string };
```

Why have an `unknown-outcome` state?

Consider this sequence:

```plaintext
React Application
      |
      | POST /payment
      v
Node.js Backend
      |
      v
Payment Provider
      |
      v
Payment Completed
      |
      X
Browser connection lost
```

The payment may have succeeded even though React received a timeout.

The frontend must not display a false message such as:

```plaintext
Payment failed. Try again.
```

Instead:

```plaintext
We couldn't confirm your payment status.
Check your transaction history before attempting another payment.
```

The backend should provide an operation-status endpoint, idempotency support and reconciliation where necessary.

## **7. Accessibility: Error messages must be understandable**

A message can be technically correct but inaccessible.

### **Inline validation**

```typescript
<label htmlFor="email">
  Email address
</label>

<input
  id="email"
  type="email"
  aria-invalid={Boolean(error)}
  aria-describedby={
    error ? "email-error" : undefined
  }
/>

{error && (
  <p id="email-error" role="alert">
    Enter a valid email address.
  </p>
)}
```

### **Accessibility checklist**

- Associate validation messages with their input.
- Use `aria-invalid` for invalid fields.
- Use `role="alert"` for important dynamically displayed errors.
- Avoid announcing the same error repeatedly.
- Move focus appropriately after failed form submission.
- Don't communicate errors using color alone.
- Ensure retry buttons are keyboard accessible.
- Provide a useful page-level error summary for long forms.

For non-urgent status updates, `role="status"` or a polite live region may be more appropriate than an assertive alert.

## **8. Test the unhappy path**

A senior developer should test the user's ability to recover, not merely whether an exception was caught.

| Scenario             | Expected behavior                            |
| -------------------- | -------------------------------------------- |
| Successful submit    | Show confirmation                            |
| Network failure      | Preserve entered values                      |
| HTTP 400             | Show field-specific validation               |
| HTTP 401             | Handle session expiration                    |
| HTTP 500             | Show safe recovery message                   |
| Timeout              | Represent uncertain outcome where applicable |
| Partial success      | Explain exactly what succeeded               |
| Retry succeeds       | Update UI and clear relevant error           |
| Retry fails again    | Preserve input and explain next step         |
| Duplicate submission | Avoid duplicate business operations          |

### **Playwright example**

```typescript
import { test, expect } from "@playwright/test";

test("preserves profile input after server failure", async ({ page }) => {
  await page.route("**/api/profile", (route) =>
    route.fulfill({
      status: 500,
      body: JSON.stringify({
        code: "PROFILE_SAVE_FAILED",
      }),
    }),
  );

  await page.goto("/profile");

  await page.getByLabel("Name").fill("Sudhir");

  await page.getByRole("button", { name: "Save profile" }).click();

  await expect(page.getByRole("alert")).toContainText("couldn't save");

  await expect(page.getByLabel("Name")).toHaveValue("Sudhir");
});
```

This tests two important things:

1. The error message is displayed.
2. The user's entered information remains available.

For a production test suite, also test a successful retry, repeated failure and uncertain payment outcomes.

# **9. Ten senior-level interview scenarios**

These are useful follow-up questions based on this cheatsheet.

1. The backend returns HTTP 500 after saving data. How do you determine whether the operation completed?
2. A user clicks Submit five times because the application appears frozen. How do you prevent duplicate operations?
3. A form has 20 fields, and only two fail validation. How do you preserve the other 18 fields?
4. The server returns validation errors with field names that don't match React form field names. How do you map them?
5. An API request times out, but the server continues processing it. How should the UI behave?
6. Three API calls are executed in parallel, and only one succeeds. How do you represent partial success?
7. A session expires while the user is editing a long form. How do you preserve their work during reauthentication?
8. The same error appears in both a toast and an inline message. How do you prevent duplicate notifications?
9. How would you design a reusable error-handling system for 50 React components?
10. How would you measure whether error recovery is improving the user experience?

## **10. What interviewers expect from a senior developer**

| Junior-level answer    | Senior-level answer                                   |
| ---------------------- | ----------------------------------------------------- |
| Display an error toast | Model the complete failure and recovery flow          |
| Catch exceptions       | Classify errors by type and operation outcome         |
| Show Retry button      | Check whether retry is safe                           |
| Clear form on failure  | Preserve user input                                   |
| Display HTTP status    | Translate technical errors into actionable language   |
| Use Error Boundary     | Handle render, async, API and event errors separately |
| Test error message     | Test the entire recovery journey                      |
| Log console errors     | Correlate frontend errors with backend traces         |

**One important distinction:** React Error Boundaries catch rendering-related errors in descendant components. They do not automatically handle API failures, event-handler exceptions or ordinary asynchronous errors. Those need their own error-handling paths.

## **Final principle**

# **Design for recovery, not just failure.**

A production-ready error experience should provide:

- Clear explanation.
- Accurate operation status.
- Preserved user work.
- Safe recovery action.
- Accessible feedback.
- Observable failure and recovery metrics.

For senior React interview preparation, the most valuable next exercise is implementing a reusable `useApiMutation` hook with typed errors, retry policies, idempotency support, preserved form state and partial-success handling.

# **10 Senior React + Node.js Error-Handling Scenarios**

These scenarios test more than displaying error messages. They test **data consistency, idempotency, concurrency, recovery, API design and observability**.

The central principle is:

> Never assume that an unsuccessful HTTP response means the business operation failed.

## **1. Backend returns HTTP 500 after saving data. How do you determine whether the operation completed?**

**Scenario:**

A user submits an order.

```plaintext
React
  |
  | POST /api/orders
  v
Node.js Backend
  |
  v
Database saves order
  |
  v
Backend encounters an error
  |
  v
HTTP 500 returned
```

The database operation may have succeeded even though the client received an error.

### **Solution: Idempotency + operation status**

Generate an idempotency key for the logical operation.

```typescript
const idempotencyKey = crypto.randomUUID();

await fetch("/api/orders", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": idempotencyKey,
  },
  body: JSON.stringify(order),
});
```

The backend should:

1. Reserve the idempotency key.
2. Associate it with the request payload.
3. Process the operation.
4. Persist the result and operation status.
5. Return the stored result for duplicate requests with the same key.

Example operation states:

```typescript
type OperationStatus = "PROCESSING" | "SUCCEEDED" | "FAILED" | "UNKNOWN";
```

The client can query:

```http
GET /api/operations/{operationId}
```

### **Important database consideration**

For a database-only operation, store the business change and idempotency result in the same transaction where possible.

For an external payment provider, use a durable operation record, provider idempotency support, webhooks and reconciliation. A database transaction cannot atomically commit an external provider operation.

**Interview answer:** I would not immediately retry with a new request. I would check the operation status using its idempotency key or operation ID. This prevents duplicate business operations.

## **2. User clicks Submit five times. How do you prevent duplicate operations?**

Use multiple layers of protection.

### **Layer 1: Frontend request lock**

```typescript
import { useState } from "react";

function SubmitButton() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (loading) return;

    setLoading(true);

    try {
      await submitOrder();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button disabled={loading} onClick={handleSubmit}>
      {loading ? "Submitting..." : "Submit"}
    </button>
  );
}
```

However, React state updates are not a synchronous lock. Two rapid invocations can occur before the next render.

### **Layer 2: Synchronous lock using&#x20;**`useRef`

```typescript
import { useRef, useState } from "react";

function SubmitButton() {
  const inFlight = useRef(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (inFlight.current) return;

    inFlight.current = true;
    setLoading(true);

    try {
      await submitOrder();
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }

  return (
    <button disabled={loading} onClick={handleSubmit}>
      {loading ? "Submitting..." : "Submit"}
    </button>
  );
}
```

### **Layer 3: Backend idempotency**

Frontend protection is not sufficient because:

- Users can refresh.
- Multiple tabs can submit.
- Network retries can duplicate requests.
- Clients can call the API directly.

The backend must enforce idempotency.

**Three layers of duplicate protection**

**React:** Prevent repeated user submissions.

**API:** Reuse the same idempotency key for retries.

**Database:** Enforce uniqueness and atomic state transitions.

**Interview answer:** I use a synchronous frontend lock for UX and backend idempotency for correctness. Disabling a button alone cannot guarantee exactly-once business execution.

## **3. A form has 20 fields, and only two fail validation. How do you preserve the other 18 fields?**

**Scenario:** A user completes a 20-field profile form. The backend rejects two fields.

Bad implementation:

```typescript
catch {
  setForm(initialValues);
}
```

This destroys all entered information.

### **Solution: Separate form values from validation errors**

```typescript
type FormValues = {
  name: string;
  email: string;
  phone: string;
  address: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const [values, setValues] = useState<FormValues>({
  name: "",
  email: "",
  phone: "",
  address: "",
});

const [errors, setErrors] = useState<FormErrors>({});
```

When the server returns validation errors:

```typescript
const serverErrors: FormErrors = {
  email: "Email address is already registered.",
  phone: "Phone number is invalid.",
};

setErrors(serverErrors);
```

Only the error state changes. The original form values remain intact.

### **Reusable field component**

```typescript
type FieldProps = {
  name: keyof FormValues;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

function FormField({
  name,
  label,
  value,
  error,
  onChange
}: FieldProps) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        onChange={e => onChange(e.target.value)}
      />

      {error && (
        <p id={`${name}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
```

### **Senior-level considerations**

- Don't clear the entire form after server validation.
- Clear an individual field error when that field changes.
- Preserve values when switching between steps.
- Keep server errors separate from client validation errors.
- For long workflows, consider draft persistence.
- Never assume client-side validation replaces backend validation.

**Interview answer:** I separate form values, client validation errors and server validation errors. Updating errors should never unnecessarily reset valid user input.

## **4. Server returns validation errors with field names that don't match React form field names. How do you map them?**

**Scenario:**

Frontend:

```typescript
const form = {
  firstName: "",
  emailAddress: "",
};
```

Backend:

```json
{
  "errors": {
    "first_name": "First name is required.",
    "email": "Invalid email address."
  }
}
```

Directly assigning the backend response to React state won't work because the names differ.

### **Solution: Use an explicit mapping layer**

```typescript
type FormField = "firstName" | "emailAddress";

const fieldMapping: Record<string, FormField> = {
  first_name: "firstName",
  email: "email",
};

function mapServerErrors(
  serverErrors: Record<string, string>,
): Partial<Record<FormField, string>> {
  const result: Partial<Record<FormField, string>> = {};

  for (const [serverField, message] of Object.entries(serverErrors)) {
    const frontendField = fieldMapping[serverField];

    if (frontendField) {
      result[frontendField] = message;
    }
  }

  return result;
}
```

Usage:

```typescript
const errors = mapServerErrors({
  first_name: "First name is required.",
  email: "Invalid email address.",
});

setErrors(errors);
```

### **What about unknown fields?**

Don't silently discard everything.

You can:

- Log unknown field names for developers.
- Display a generic form-level validation message.
- Track mapping failures in monitoring.
- Keep the mapping centralized.

### **Better API contract**

Ask backend developers to return a consistent validation structure:

```json
{
  "code": "VALIDATION_ERROR",
  "errors": [
    {
      "field": "email",
      "code": "INVALID_FORMAT",
      "message": "Enter a valid email address."
    }
  ]
}
```

**Interview answer:** I create a centralized API-to-form error mapper. This prevents backend naming conventions from leaking into every React component.

## **5. API request times out, but the server continues processing it. How should the UI behave?**

This is a critical distributed-systems scenario.

**Scenario:**

```plaintext
React                  Node.js
  |                       |
  |---- POST /payment --->|
  |                       |
  |                  Processing
  |                       |
  |     Timeout           |
  X                       |
                          |
                    Payment completes
```

The browser timed out, but the server may have completed the operation.

### **Solution: Represent an unknown outcome**

Don't show:

```plaintext
Payment failed. Try again.
```

Instead:

```plaintext
We couldn't confirm your payment status.
Check your transaction history before trying again.
```

### **Model the states**

```typescript
type PaymentState = "IDLE" | "PROCESSING" | "SUCCEEDED" | "FAILED" | "UNKNOWN";
```

Example:

```typescript
async function submitPayment() {
  setPaymentState("PROCESSING");

  try {
    const result = await createPayment();

    setPaymentState(result.success ? "SUCCEEDED" : "FAILED");
  } catch (error) {
    if (isTimeout(error)) {
      setPaymentState("UNKNOWN");
    } else {
      setPaymentState("FAILED");
    }
  }
}
```

For the `UNKNOWN` state:

1. Keep the operation ID or idempotency key.
2. Query the backend operation-status endpoint.
3. Poll with bounded backoff if necessary.
4. Use server notifications or webhooks for eventual updates.
5. Allow a retry only with the same logical operation identity.

### **Important distinction: AbortController**

```typescript
const controller = new AbortController();

fetch("/api/payment", {
  method: "POST",
  signal: controller.signal,
});
```

Aborting the browser request does not guarantee that the backend stopped processing the payment.

**Interview answer:** A timeout means the client did not receive a response within the expected time. It does not prove that the operation failed. I would represent the outcome as unknown and reconcile it with the backend.

## **6. Three API calls run in parallel, and only one succeeds. How do you represent partial success?**

**Scenario:** A dashboard loads:

- User profile.
- Account balance.
- Recent transactions.

The profile succeeds, but balance and transactions fail.

Using `Promise.all()` can make it difficult to handle individual results because it rejects when one promise rejects.

### **Solution: Promise.allSettled()**

```typescript
const results = await Promise.allSettled([
  fetchProfile(),
  fetchBalance(),
  fetchTransactions(),
]);

const [profile, balance, transactions] = results;
```

Process each result independently:

```typescript
if (profile.status === "fulfilled") {
  setProfile(profile.value);
} else {
  setProfileError("Couldn't load your profile.");
}

if (balance.status === "fulfilled") {
  setBalance(balance.value);
} else {
  setBalanceError("Couldn't load your balance.");
}

if (transactions.status === "fulfilled") {
  setTransactions(transactions.value);
} else {
  setTransactionsError("Couldn't load transactions.");
}
```

### **Expected UI**

## **Account dashboard**

**Profile**

Loaded

Profile information is available.

**Account balance**

Failed

We couldn't load your balance. Retry.

**Recent transactions**

Failed

We couldn't load your transactions. Retry.

### **Senior-level considerations**

- Each widget should own its loading, success and error state.
- Avoid blocking the entire dashboard for one failed API.
- Retry only the failed requests.
- Preserve previously loaded data when appropriate.
- Consider whether some widgets depend on other API results.
- Use request cancellation when the user changes dashboard context.

**Interview answer:** I use `Promise.allSettled()` when independent operations can succeed or fail separately. I represent each result independently and let the user recover without reloading everything.

## **7. Session expires while the user is editing a long form. How do you preserve their work during reauthentication?**

**Scenario:**

A user spends 20 minutes completing an application. Their authentication session expires before submission.

Bad behavior:

- Redirect immediately.
- Destroy the form.
- Force the user to enter everything again.

### **Solution: Draft persistence + authentication recovery**

Architecture:

```plaintext
User edits form
      |
      v
Keep form state in React
      |
      v
Persist draft periodically
      |
      v
Session expires
      |
      v
Reauthenticate
      |
      v
Restore draft
      |
      v
Validate and submit
```

### **Draft persistence example**

```typescript
const DRAFT_KEY = "application-draft";

function saveDraft(values: FormValues) {
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(values));
}

function restoreDraft(): FormValues | null {
  const draft = sessionStorage.getItem(DRAFT_KEY);

  return draft ? JSON.parse(draft) : null;
}
```

In a production application, validate restored data against a schema and handle malformed or outdated drafts.

### **Important security considerations**

For sensitive financial, identity or personal information:

- Don't blindly store data in browser storage.
- Prefer a server-side draft associated with the authenticated user.
- Use an appropriate draft expiry.
- Protect draft access with authorization.
- Avoid persisting passwords, access tokens or payment secrets.
- Ensure one user's draft cannot appear after another user signs in.

### **Refresh token handling**

If the application supports refresh tokens:

1. Attempt silent session renewal.
2. If successful, resume the pending request safely.
3. If unsuccessful, preserve the draft and request sign-in.
4. Restore the workflow after authentication.
5. Handle conflicts if the server-side draft changed.

**Interview answer:** I preserve the user's work independently of authentication state, use secure draft persistence and restore the workflow after successful reauthentication.

## **8. Same error appears in both toast and inline message. How do you prevent duplicate notifications?**

**Scenario:**

A user submits a form.

The field displays:

```plaintext
Invalid email address.
```

At the same time, a toast displays:

```plaintext
Something went wrong.
```

This creates duplicate and sometimes contradictory feedback.

### **Solution: Define error presentation ownership**

| Error type                         | Preferred presentation            |
| ---------------------------------- | --------------------------------- |
| Field validation                   | Inline field message              |
| Form validation                    | Form-level summary                |
| Network failure                    | Toast or form-level message       |
| Authentication expiry              | Global session notification       |
| Critical operation outcome unknown | Persistent operation-status panel |
| Background refresh failure         | Non-blocking status indicator     |

The same error should generally have one primary presentation location.

### **Central notification deduplication**

```typescript
type Notification = {
  id: string;
  message: string;
  type: "error" | "success" | "info";
};

const notifications = new Map<string, Notification>();

function showError(code: string, message: string) {
  if (notifications.has(code)) {
    return;
  }

  notifications.set(code, {
    id: code,
    message,
    type: "error",
  });

  renderNotification(message);
}
```

This is a simplified example. A real notification manager should remove entries when dismissed or expired, handle simultaneous requests and scope deduplication appropriately.

### **Additional considerations**

- Use stable error codes rather than message text as deduplication keys.
- Don't suppress a new occurrence indefinitely.
- Avoid global toasts for errors already explained inline.
- Allow critical alerts to bypass ordinary deduplication.
- Don't show raw technical details.

**Interview answer:** I define error presentation rules centrally. Field validation belongs near fields, while global notifications are reserved for application-level failures. I use stable error codes to avoid duplicate alerts.

## **9. How would you design a reusable error-handling system for 50 React components?**

I would use layered error handling rather than placing API-specific logic in every component.

### **Architecture**

**React Components**

Forms · Tables · Dashboard widgets · Checkout

**Custom Hooks / Query Layer**

Loading · Mutation · Retry · Cache · Error state

**Central API Client**

HTTP · Authentication · Timeout · Response parsing

**Error Normalization**

HTTP status → Application error code → User-friendly recovery

**UI Recovery**

Inline · Toast · Retry · Draft

**Observability**

Logs · Traces · Metrics

### **Suggested folder structure**

```plaintext
src/
├── api/
│   ├── apiClient.ts
│   ├── normalizeError.ts
│   └── errorCodes.ts
│
├── hooks/
│   ├── useApiQuery.ts
│   └── useApiMutation.ts
│
├── components/
│   ├── ErrorMessage.tsx
│   ├── ErrorSummary.tsx
│   └── ErrorBoundary.tsx
│
├── notifications/
│   └── NotificationProvider.tsx
│
├── features/
│   ├── profile/
│   ├── checkout/
│   └── dashboard/
│
└── observability/
    └── errorReporter.ts
```

### **Central error model**

```typescript
type ApiError = {
  code: string;
  status?: number;
  message: string;
  retryable: boolean;
  outcome: "known-success" | "known-failure" | "unknown";
  fieldErrors?: Record<string, string>;
  requestId?: string;
};
```

### **Error normalization**

```typescript
function normalizeError(error: unknown): ApiError {
  if (error instanceof TypeError) {
    return {
      code: "NETWORK_ERROR",
      message: "We couldn't connect to the server.",
      retryable: true,
      outcome: "unknown",
    };
  }

  return {
    code: "UNKNOWN_ERROR",
    message: "Something went wrong. Please try again.",
    retryable: false,
    outcome: "unknown",
  };
}
```

This is only a starting point. A production normalizer should distinguish HTTP errors, validation failures, timeouts, aborts, authentication failures and business-operation outcomes rather than treating every `TypeError` as a network failure.

### **Responsibilities**

| Layer                     | Responsibility                             |
| ------------------------- | ------------------------------------------ |
| API client                | HTTP and response handling                 |
| Error normalizer          | Convert technical errors into typed errors |
| Custom hook/query library | Manage request lifecycle                   |
| Form component            | Display field-specific validation          |
| Notification provider     | Display global errors                      |
| Error Boundary            | Recover from rendering errors              |
| Observability             | Capture diagnostic context                 |

**Senior-level consideration:** Don't build one enormous global error handler. Error handling should be centralized where behavior is shared, but recovery decisions should remain close to the business workflow.

## **10. How would you measure whether error recovery is improving the user experience?**

This is where frontend engineering connects to product analytics and observability.

A decrease in error count does not necessarily mean the user experience improved. Users might simply stop attempting the operation.

### **Measure the complete recovery journey**

Example:

```plaintext
Operation Started
       |
       v
Operation Failed
       |
       v
Recovery Action Displayed
       |
       v
User Retries
       |
       v
Operation Succeeds
```

### **Important metrics**

| Metric                     | What it measures                            |
| -------------------------- | ------------------------------------------- |
| Operation success rate     | Percentage of successful operations         |
| Recovery success rate      | Failed operations later recovered           |
| Retry success rate         | Percentage of retries that succeed          |
| Abandonment rate           | Users leaving after an error                |
| Time to recovery           | Time from failure to successful completion  |
| Duplicate operation rate   | Duplicate business operations               |
| Validation correction rate | Users successfully correcting invalid input |
| Support contact rate       | Errors requiring human assistance           |

### **Example analytics events**

```typescript
type ErrorAnalyticsEvent = {
  event:
    | "operation_failed"
    | "recovery_started"
    | "recovery_succeeded"
    | "recovery_abandoned";

  operation: string;
  errorCode: string;
  recoveryAction?: string;
  durationMs?: number;
};
```

Example:

```typescript
trackEvent({
  event: "recovery_succeeded",
  operation: "checkout",
  errorCode: "NETWORK_TIMEOUT",
  recoveryAction: "check_operation_status",
  durationMs: 4200,
});
```

### **Compare before and after**

Illustrative recovery success rate

Example comparison before and after improving error recovery.

0%25%50%75%100%BeforeAfter

An improvement from 55% to 82% would be encouraging, but I would also check:

- Whether overall operation success improved.
- Whether users are submitting duplicates.
- Whether abandonment decreased.
- Whether the measurement population is comparable.
- Whether support requests decreased.

Never log sensitive form values, authentication tokens or payment details in analytics.

**Interview answer:** I measure recovery success, abandonment, retry success and time to recovery, not just the number of exceptions. I correlate frontend events with backend operation IDs to understand the complete journey.

# **Final senior-level revision**

| #   | Scenario                 | Main engineering solution                    |
| --- | ------------------------ | -------------------------------------------- |
| 1   | HTTP 500 after save      | Idempotency + operation status               |
| 2   | Multiple Submit clicks   | Ref lock + backend idempotency               |
| 3   | Two invalid fields       | Preserve form values; update errors          |
| 4   | Different field names    | Centralized field mapping                    |
| 5   | Timeout while processing | Unknown outcome + reconciliation             |
| 6   | Partial API failure      | `Promise.allSettled()`                       |
| 7   | Session expires          | Secure draft persistence + reauthentication  |
| 8   | Duplicate error messages | Error presentation ownership + deduplication |
| 9   | 50 components            | Layered error-handling architecture          |
| 10  | Measure recovery         | Recovery analytics + user journey metrics    |

## **Five concepts worth mastering for senior interviews**

1. **Idempotency:** Prevent duplicate business operations.
2. **Unknown outcome:** A timeout does not prove failure.
3. **State preservation:** Never unnecessarily destroy user input.
4. **Error normalization:** Separate backend technical errors from frontend recovery decisions.
5. **Observability:** Measure whether users successfully recover.

The strongest senior-level answer is not simply, "I catch the error and show a message."

It is:

**"I identify the operation's actual outcome, preserve the user's work, provide a safe recovery path, prevent duplicate execution and measure whether recovery succeeds."**
