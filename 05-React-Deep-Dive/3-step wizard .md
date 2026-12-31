***3-step wizard .md***

# Event Creation Wizard (React + Zod + useActionState)

This challenge is essentially a **3-step wizard** with:

```text
✅ Separate form per step
✅ Separate action per step
✅ Zod validation
✅ Persisted values
✅ Conditional navigation
✅ Online → Skip Location Step
✅ Offline → Require Location Step
✅ Success Page
✅ Back Navigation
```

---

mplement a multi-step form (3 steps) for event creation, with Zod validation, conditional navigation, and persistent form values between steps.

Requirements
Turn the provided static UI into a working multi-step wizard (3 steps).
Only the active step should be visible.
Persist user input when navigating Back/Next (do not clear values when going back).
Each step uses its own form and its own action (one action per step).
Use the provided Zod schemas for validation (Event, Location, DateAndSettings).
Use the provided ActionState<T> type and the helper createStepAction<T> to manage form state, errors, and data.
Actions return { ok, errors, values, data? }.
Show a success message (data-testid="success-message") when the last step is successfully submitted.
Navigation logic:
Step 1 → Step 2 if isOnline is false, otherwise Step 3.
Step 2 → Step 3.
Step 3 → Success.
Show validation errors under each input with appropriate aria attributes and data-testid.
Notes
Tests expect specific data-testid strings for error messages and buttons; keep them unchanged.
FormData.get() returns string | File | null; cast safely:
const name = formData.get("name")?.toString() ?? ""
For checkbox: const isOnline = formData.get("isOnline") === "on".
Tests
renders the app title
renders all required fields in step 1
shows validation errors in step 1
goes to step 2 after submitting step 1 when onlie event is false
shows validation errors in step 2
shows US postal code format error in step 2
goes directly to step 3 when event is online
goes to step 3 after completing step 2
shows success message after completing step 3
shows validation errors in step 3
returns to step 1 when going back from step 3 for online events
returns to step 2 when going back from step 3 for offline events

## Overall State

```tsx
const [step, setStep] = useState(1);

const [eventData, setEventData] = useState({});

const [locationData, setLocationData] = useState({});

const [settingsData, setSettingsData] = useState({});

const [success, setSuccess] = useState(false);
```

---

# Step 1 Action

```tsx
const eventAction = createStepAction(
  EventSchema,
  async (prevState, formData) => {
    const name = formData.get("name")?.toString() ?? "";

    const description = formData.get("description")?.toString() ?? "";

    const isOnline = formData.get("isOnline") === "on";

    const result = EventSchema.safeParse({
      name,
      description,
      isOnline,
    });

    if (!result.success) {
      return {
        ok: false,
        errors: result.error.flatten().fieldErrors,
        values: {
          name,
          description,
          isOnline,
        },
      };
    }

    return {
      ok: true,
      errors: {},
      values: result.data,
      data: result.data,
    };
  },
);
```

---

# Step 2 Action

```tsx
const locationAction = createStepAction(
  LocationSchema,
  async (prevState, formData) => {
    const address = formData.get("address")?.toString() ?? "";

    const city = formData.get("city")?.toString() ?? "";

    const postalCode = formData.get("postalCode")?.toString() ?? "";

    const result = LocationSchema.safeParse({
      address,
      city,
      postalCode,
    });

    if (!result.success) {
      return {
        ok: false,
        errors: result.error.flatten().fieldErrors,
        values: {
          address,
          city,
          postalCode,
        },
      };
    }

    return {
      ok: true,
      errors: {},
      values: result.data,
      data: result.data,
    };
  },
);
```

---

# Step 3 Action

```tsx
const settingsAction = createStepAction(
  DateAndSettingsSchema,
  async (prevState, formData) => {
    const date = formData.get("date")?.toString() ?? "";

    const capacity = Number(formData.get("capacity"));

    const result = DateAndSettingsSchema.safeParse({
      date,
      capacity,
    });

    if (!result.success) {
      return {
        ok: false,
        errors: result.error.flatten().fieldErrors,
        values: {
          date,
          capacity,
        },
      };
    }

    return {
      ok: true,
      errors: {},
      values: result.data,
      data: result.data,
    };
  },
);
```

---

# Step Navigation Logic

### Step 1 Submit

```tsx
if (eventState.ok) {
  setEventData(eventState.data);

  if (eventState.data.isOnline) {
    setStep(3);
  } else {
    setStep(2);
  }
}
```

Required:

```text
Online  → Step 3

Offline → Step 2
```

---

### Step 2 Submit

```tsx
if (locationState.ok) {
  setLocationData(locationState.data);

  setStep(3);
}
```

---

### Step 3 Submit

```tsx
if (settingsState.ok) {
  setSettingsData(settingsState.data);

  setSuccess(true);
}
```

---

# Back Button Logic

### From Step 3

```tsx
function handleBack() {
  if (eventData.isOnline) {
    setStep(1);
  } else {
    setStep(2);
  }
}
```

Required by:

```text
Online Event
Step3 → Step1

Offline Event
Step3 → Step2
```

---

### Step 2 Back

```tsx
setStep(1);
```

---

# Step Rendering

```tsx
{
  step === 1 && <EventForm />;
}

{
  step === 2 && <LocationForm />;
}

{
  step === 3 && <SettingsForm />;
}
```

Only one step visible.

---

# Persist Values

Values are stored separately:

```tsx
eventData;
locationData;
settingsData;
```

Used as:

```tsx
defaultValue={
  eventState.values.name
}
```

or

```tsx
defaultValue={
  eventData.name
}
```

This guarantees:

```text
Next
Back
Next

previous values remain
```

---

# Error Rendering

```tsx
<input aria-invalid={!!state.errors.name} />;

{
  state.errors.name && <p data-testid="name-error">{state.errors.name}</p>;
}
```

Required for all fields.

---

# Success Screen

```tsx
{
  success && (
    <div data-testid="success-message">Event created successfully</div>
  );
}
```

---

# Test Mapping

| Test                     | Logic                      |
| ------------------------ | -------------------------- |
| Step 1 fields            | EventForm                  |
| Step 1 errors            | EventSchema                |
| Offline → Step 2         | `isOnline === false`       |
| Online → Step 3          | `isOnline === true`        |
| Step 2 postal validation | LocationSchema             |
| Step 2 → Step 3          | successful location submit |
| Step 3 validation        | DateAndSettings            |
| Success message          | final submit               |
| Step3 → Step1            | online back                |
| Step3 → Step2            | offline back               |
| Persisted values         | stored state               |

---

# Senior Interview Answer

> I model the wizard as a finite state flow where each step owns its own form, action, validation schema, and action state. Successful actions persist validated data into parent state and drive navigation. Conditional branching is determined by the event type (`isOnline`). Values are preserved across navigation by storing validated data outside individual forms. This approach keeps validation isolated, makes each step independently testable, and scales well to larger multi-step workflows.

Your 3-step Event Creation Wizard is a good senior-level React machine-coding problem. It tests more than form handling: it evaluates **state management, form validation, conditional workflows, data persistence, React Actions, and navigation design**.

Your proposed architecture is sensible, but there are some important implementation details to correct before using it in an interview or coding assessment.

# **1. Understand the wizard flow**

There are two possible navigation paths.

**Step 1: Event Details**

Name · Description · Online/Offline

**Online**

Skip location

**Offline**

Location required

**Step 3**

Date & Settings

**Step 2**

Location Details

**Step 3**

Date & Settings

**Success**

Event created successfully

# **2. Important corrections in your approach**

### **A.&#x20;**`useActionState`**&#x20;needs to be wired into each form**

Your note mentions `useActionState`, but doesn't show how it connects to the form.

The React API looks like this:

```typescript
const [state, formAction, isPending] = useActionState(
  action,
  initialState
);
```

Then:

```typescript
<form action={formAction}>
  <input name="name" />
  <button type="submit" disabled={isPending}>
    Next
  </button>
</form>
```

Here:

- `state`: action result containing validation errors and values.
- `formAction`: function passed to the form's `action` attribute.
- `isPending`: indicates whether the action is pending.

**Important:** `useActionState` is available in React 19. If the assessment uses React 18, this exact implementation won't work without another approach.

### **B. Don't rely only on action state for persistence**

When navigating between steps, a form component may unmount.

Its local state and `useActionState` state should not be your only source of persisted values.

Keep a parent-level source of truth:

```typescript
interface WizardData {
  event: EventFormValues;
  location: LocationFormValues;
  settings: SettingsFormValues;
}
```

For example:

```typescript
const [wizardData, setWizardData] = useState<WizardData>({
  event: {
    name: "",
    description: "",
    isOnline: false,
  },
  location: {
    address: "",
    city: "",
    postalCode: "",
  },
  settings: {
    date: "",
    capacity: 0,
  },
});
```

Each successful step updates its corresponding part of this object.

This also avoids losing data when a step component unmounts.

### **C. Use validated action data for navigation**

Your navigation logic is correct, but it should only execute after successful validation.

```typescript
if (!eventState.ok) {
  return;
}

setWizardData((prev) => ({
  ...prev,
  event: eventState.data,
}));

setStep(eventState.data.isOnline ? 3 : 2);
```

Don't navigate based on the checkbox value before validation succeeds.

### **D. Be careful with&#x20;**`defaultValue`

`defaultValue` only initializes an uncontrolled input. It does not update the displayed value when its prop changes after mounting.

For this wizard, there are two valid approaches:

- Use controlled inputs with `value` and `onChange`.
- Use uncontrolled inputs with `defaultValue`, while saving submitted values to parent state and remounting or resetting deliberately.

For a predictable multi-step wizard, controlled inputs are often easier to reason about.

# **3. Important Zod and form validation details**

Your action examples correctly use `safeParse()`, which is preferable to throwing validation exceptions for expected user input errors.

However, two fields deserve special attention.

### **A. Postal code validation**

If the requirement specifically expects US ZIP codes, validate the expected format.

```typescript
import { z } from "zod";

const LocationSchema = z.object({
  address: z.string().trim().min(1, "Address is required"),
  city: z.string().trim().min(1, "City is required"),
  postalCode: z
    .string()
    .trim()
    .regex(
      /^\d{5}(-\d{4})?$/,
      "Enter a valid US ZIP code"
    ),
});
```

This accepts:

- `10001`
- `90210`
- `10001-1234`

It rejects incomplete or incorrectly formatted ZIP codes.

### **B. Number conversion for capacity**

Your current code:

```typescript
const capacity = Number(formData.get("capacity"));
```

There is a subtle issue: `Number("")` returns `0`, and `Number(null)` also returns `0`.

Therefore, an empty input can accidentally become zero.

A safer extraction is:

```typescript
const capacityValue =
  formData.get("capacity")?.toString().trim() ?? "";

const capacity =
  capacityValue === "" ? NaN : Number(capacityValue);
```

Then your Zod schema can validate it:

```typescript
const DateAndSettingsSchema = z.object({
  date: z.string().min(1, "Date is required"),
  capacity: z
    .number()
    .int("Capacity must be a whole number")
    .positive("Capacity must be greater than zero"),
});
```

If your provided schema uses a different number type or coercion strategy, keep the action extraction consistent with that schema.

# **4. Correct error rendering and accessibility**

Zod's `flatten().fieldErrors` returns arrays of messages, not single strings.

For example:

```typescript
{
  name: ["Name is required"],
  description: ["Description must be at least 10 characters"]
}
```

So render the first message explicitly:

```typescript
const nameError = state.errors.name?.[0];

<input
  id="name"
  name="name"
  value={values.name}
  onChange={handleChange}
  aria-invalid={Boolean(nameError)}
  aria-describedby={nameError ? "name-error" : undefined}
/>

{nameError && (
  <p
    id="name-error"
    role="alert"
    data-testid="name-error"
  >
    {nameError}
  </p>
)}
```

Apply the same pattern to every field, using the exact `data-testid` strings expected by the assessment.

Also, give every input an associated `<label>`.

# **5. Recommended component structure**

For a maintainable implementation, separate the wizard shell, forms, schemas, and actions.

```plaintext
src/
│
├── components/
│   ├── EventWizard.tsx
│   ├── EventForm.tsx
│   ├── LocationForm.tsx
│   ├── SettingsForm.tsx
│   └── SuccessMessage.tsx
│
├── schemas/
│   └── eventSchemas.ts
│
├── actions/
│   └── wizardActions.ts
│
├── types/
│   └── wizard.types.ts
│
└── App.tsx
```

Suggested responsibilities:

| Component        | Responsibility                               |
| ---------------- | -------------------------------------------- |
| `EventWizard`    | Shared data, active step, navigation         |
| `EventForm`      | Event fields and EventSchema validation      |
| `LocationForm`   | Address fields and LocationSchema validation |
| `SettingsForm`   | Date/capacity and settings validation        |
| `SuccessMessage` | Final confirmation                           |

Each form should have its own `useActionState` instance and its own action.

# **6. Example of the wizard's parent component**

This illustrates the overall architecture without assuming the exact implementation of your provided `createStepAction` helper.

```typescript
import { useState } from "react";

type Step = 1 | 2 | 3;

interface EventData {
  name: string;
  description: string;
  isOnline: boolean;
}

interface LocationData {
  address: string;
  city: string;
  postalCode: string;
}

interface SettingsData {
  date: string;
  capacity: number;
}

interface WizardData {
  event: EventData;
  location: LocationData;
  settings: SettingsData;
}

const initialData: WizardData = {
  event: {
    name: "",
    description: "",
    isOnline: false,
  },
  location: {
    address: "",
    city: "",
    postalCode: "",
  },
  settings: {
    date: "",
    capacity: 0,
  },
};

function EventWizard() {
  const [step, setStep] = useState<Step>(1);
  const [wizardData, setWizardData] =
    useState<WizardData>(initialData);
  const [success, setSuccess] = useState(false);

  function handleEventSuccess(data: EventData) {
    setWizardData((prev) => ({
      ...prev,
      event: data,
    }));

    setStep(data.isOnline ? 3 : 2);
  }

  function handleLocationSuccess(data: LocationData) {
    setWizardData((prev) => ({
      ...prev,
      location: data,
    }));

    setStep(3);
  }

  function handleSettingsSuccess(data: SettingsData) {
    setWizardData((prev) => ({
      ...prev,
      settings: data,
    }));

    setSuccess(true);
  }

  function handleBack() {
    if (step === 2) {
      setStep(1);
    } else if (step === 3) {
      setStep(wizardData.event.isOnline ? 1 : 2);
    }
  }

  if (success) {
    return (
      <div data-testid="success-message">
        Event created successfully!
      </div>
    );
  }

  return (
    <div>
      <h1>Create Event</h1>

      {step === 1 && (
        <EventForm
          initialValues={wizardData.event}
          onSuccess={handleEventSuccess}
        />
      )}

      {step === 2 && (
        <LocationForm
          initialValues={wizardData.location}
          onSuccess={handleLocationSuccess}
          onBack={handleBack}
        />
      )}

      {step === 3 && (
        <SettingsForm
          initialValues={wizardData.settings}
          onSuccess={handleSettingsSuccess}
          onBack={handleBack}
        />
      )}
    </div>
  );
}
```

Here, `EventForm`, `LocationForm`, and `SettingsForm` are responsible for their respective `useActionState` implementations.

The parent receives validated data through `onSuccess` callbacks. This keeps navigation separate from field validation.

One distinction: this parent state preserves values while navigating between steps, but it does not survive a browser refresh. If refresh persistence is required, you would need storage or backend persistence.

# **7. How&#x20;**`createStepAction`**&#x20;and&#x20;**`useActionState`**&#x20;work together**

The important distinction is:

- `createStepAction` is your provided helper, not a built-in React API.
- `useActionState` is the React API that manages the action's state and pending status.
- Zod validates the submitted values.
- The parent component manages the overall wizard navigation and persisted data.

The action contract should conceptually look like this:

```typescript
interface ActionState<T> {
  ok: boolean;
  errors: Record<string, string[]>;
  values: Partial<T>;
  data?: T;
}
```

The actual type should match the assessment's supplied definition.

A typical action flow is:

**User submits form**

**useActionState invokes action**

**FormData extraction**

**Zod safeParse()**

**Invalid**

Return errors and values

**Valid**

Return validated data

**Update action state**

**Parent persists data and navigates**

One thing to verify in the assessment: whether `createStepAction` already performs schema validation. If it does, avoid duplicating the same validation inside each callback.

# **8. Testing strategy**

Your test list is good. I would add a few more edge cases.

| Scenario                   | Expected result                        |
| -------------------------- | -------------------------------------- |
| Submit empty Step 1        | Show required field errors             |
| Submit invalid Step 1      | Remain on Step 1                       |
| Submit valid online event  | Navigate directly to Step 3            |
| Submit valid offline event | Navigate to Step 2                     |
| Submit invalid ZIP code    | Show ZIP validation error              |
| Go back from Step 2        | Previously entered event values remain |
| Go back from Step 3        | Previous step depends on event type    |
| Change online to offline   | Location step becomes required         |
| Submit empty capacity      | Show validation error                  |
| Submit valid Step 3        | Display success message                |
| Submit multiple times      | Avoid duplicate event creation         |

For automated tests, use React Testing Library with `userEvent` to simulate actual form interactions.

Example:

```typescript
it("skips location for online events", async () => {
  const user = userEvent.setup();

  render(<EventWizard />);

  await user.type(
    screen.getByLabelText(/event name/i),
    "React Workshop"
  );

  await user.type(
    screen.getByLabelText(/description/i),
    "React development workshop"
  );

  await user.click(
    screen.getByLabelText(/online event/i)
  );

  await user.click(
    screen.getByRole("button", { name: /next/i })
  );

  expect(
    screen.getByLabelText(/event date/i)
  ).toBeInTheDocument();
});
```

Adapt labels and button names to the supplied UI and preserve all required test IDs.

# **9. Senior-level interview questions**

**Senior interview practice**

8/8

**Q1. Why use separate actions for each wizard step?**

Each step has an independent schema, validation lifecycle and submission responsibility. This keeps the implementation modular and easier to test.

**Q2. Why store wizard data in the parent?**

Individual step components may unmount during navigation. Parent state survives those unmounts and preserves submitted values.

**Q3. What is the difference between useActionState and useState?**

useState manages general component state. useActionState manages the state returned by an action, exposes a form-action dispatcher and provides pending status.

**Q4. What happens when a form action returns ok: false?**

The action state updates with validation errors and submitted values. The user remains on the current step and can correct the fields.

**Q5. How do you handle conditional navigation?**

After successful validation, inspect the validated isOnline value. Navigate to Step 3 for online events or Step 2 for offline events.

**Q6. How do you prevent users from skipping required validation?**

Only allow navigation through successful step actions. Validate each step independently and validate the complete payload again on the server before creating the event.

**Q7. Does parent state survive a page refresh?**

No. Component state only survives while its owning component remains mounted. Refresh persistence requires session storage, local storage or backend persistence.

**Q8. How would you scale this wizard to 10 steps?**

Use a step configuration or state-machine approach, centralize navigation rules, isolate schemas and actions, and keep form data in a shared state store or parent reducer.

Reset

# **10. Final interview-ready answer**

> I would implement the event creation wizard using three independent form components, each with its own Zod schema and React action.
>
> I would use `useActionState` to manage each form's submission state, validation errors and pending status.
>
> Once a step passes validation, I would send its validated data to the parent component, which maintains the complete wizard state.
>
> Navigation would depend on the event type. Online events skip the location step, whereas offline events must complete it.
>
> I would preserve form values in parent state, implement conditional back navigation, and display the success screen only after the final step passes validation.
>
> Finally, I would validate the complete event payload on the server before persisting it.

**My senior-level recommendation:** Understand the distinction between three types of state in this problem:

1. **Form state:** Current input values and validation errors.
2. **Wizard state:** Current step and navigation decisions.
3. **Application data:** Successfully validated values collected across all steps.

Keeping these responsibilities separate makes the wizard much easier to maintain, test and extend.
