***script.md***

```js
const form = document.getElementById('bmiForm');

// Adds event listener to the form for the submit event
form.addEventListener('submit', function (event) {
  // Prevents the default form submission behavior
  event.preventDefault();

  // Get the input values
  const height = parseFloat(document.getElementById('height').value);
  const weight = parseFloat(document.getElementById('weight').value);

  // Checks if height and weight are valid numbers
  if (!isNaN(height) && !isNaN(weight)) {
    // Calculate BMI
    const bmi = calculateBMI(height, weight);

    // Display BMI result
    displayBMI(bmi);
  } else {
    alert('Please enter valid height and weight values.');
  }
});

// Function to calculate BMI
function calculateBMI(height, weight) {
  // BMI Formula: weight (kg) / (height (m) *height (m))
  const heightInMeters = height / 100; // Convert height to meters
  return (weight / (heightInMeters* heightInMeters)).toFixed(2);
}

// Function to display BMI
function displayBMI(bmi) {
  const resultContainer = document.getElementById('result');
  const bmiValueElement = document.getElementById('bmiValue');

  // Display BMI value
  bmiValueElement.textContent = bmi;

  // Show the result container
  resultContainer.style.display = 'block';
}


```

# **React conversion: BMI Calculator**

Your vanilla JavaScript application collects height and weight, calculates BMI, and displays the result.

Let's convert it into React using **controlled components,&#x20;**`useState`**, form validation, and derived calculations**.

## **1. Understand the existing functionality**

| Function         | Responsibility                  |
| ---------------- | ------------------------------- |
| Form submit      | Handles user submission         |
| Height input     | Reads height in centimeters     |
| Weight input     | Reads weight in kilograms       |
| `calculateBMI()` | Calculates BMI                  |
| `displayBMI()`   | Displays the result             |
| Validation       | Checks whether inputs are valid |

Formula:

\\[ BMI = \frac{Weight(kg)}{Height(m)^2} \\]

## **2. React implementation**

```javascript

import { useState } from "react";

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function calculateBMI(heightCm, weightKg) {
    const heightMeters = heightCm / 100;

    return weightKg / (heightMeters * heightMeters);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const heightValue = Number(height);
    const weightValue = Number(weight);

    if (
      !Number.isFinite(heightValue) ||
      !Number.isFinite(weightValue) ||
      height.trim() === "" ||
      weight.trim() === "" ||
      heightValue <= 0 ||
      weightValue <= 0
    ) {
      setError("Please enter valid positive values.");
      setResult(null);
      return;
    }

    const bmi = calculateBMI(heightValue, weightValue);

    setResult(bmi.toFixed(2));
    setError("");
  }

  function handleReset() {
    setHeight("");
    setWeight("");
    setResult(null);
    setError("");
  }

  return (
    <div className="bmi-calculator">
      <h2>BMI Calculator</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="height">
            Height (cm)
          </label>

          <input
            id="height"
            type="number"
            min="0"
            step="any"
            value={height}
            onChange={e => setHeight(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="weight">
            Weight (kg)
          </label>

          <input
            id="weight"
            type="number"
            min="0"
            step="any"
            value={weight}
            onChange={e => setWeight(e.target.value)}
          />
        </div>

        <button type="submit">
          Calculate
        </button>

        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </form>

      {error && (
        <p role="alert">{error}</p>
      )}

      {result !== null && (
        <div role="status">
          <h3>BMI Result</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

```

## **3. What changed from vanilla JavaScript?**

| Vanilla JavaScript   | React                      |
| -------------------- | -------------------------- |
| `getElementById()`   | Controlled input           |
| `addEventListener()` | `onSubmit`                 |
| `preventDefault()`   | Still used in form handler |
| `parseFloat()`       | `Number()` with validation |
| `calculateBMI()`     | Pure calculation function  |
| `textContent`        | JSX rendering              |
| `style.display`      | Conditional rendering      |
| `alert()`            | React error state          |

## **4. Senior-level observations**

**1. Why store height and weight as strings?**

Number inputs can temporarily contain an empty value while the user is editing. Keeping the raw input as a string avoids converting incomplete input prematurely.

**2. Why use conditional rendering?**

```javascript
{result !== null && <p>{result}</p>}
```

React automatically displays the result when state changes. No manual DOM visibility management is required.

**3. Why validate&#x20;**`Number.isFinite()`**?**

It rejects `NaN` and infinite values, which can otherwise produce invalid calculations.

**4. Why keep the calculation function separate?**

A pure calculation function is easier to unit test and reuse independently of React.

**5. Why not use&#x20;**`useEffect()`**?**

The calculation happens in response to a form submission. It is an event-driven action, not synchronization with an external system. Therefore, `useEffect` is unnecessary.

## **5. Senior React interview questions**

1. Why use controlled inputs instead of `document.getElementById()`?
2. Why should BMI calculation be a pure function?
3. Why should we use `useState` instead of directly modifying the result DOM element?
4. How would you validate height and weight without showing errors on every keystroke?
5. How would you implement a reusable `useBMICalculator` custom hook?
6. How would you avoid unnecessary component re-renders?
7. How would you write unit tests for the BMI calculation?
8. How would you implement a reset button without manually clearing DOM elements?
9. How would you handle invalid or incomplete input?
10. How would you make this calculator accessible using semantic HTML and ARIA?

## **6. Advanced challenge – Enterprise health assessment application**

Imagine a health assessment application with these requirements:

1. Users enter height and weight.
2. The application supports multiple measurement units.
3. Users can save assessment records.
4. Previous assessments can be viewed.
5. Multiple users can access the same assessment with different permissions.
6. Assessment data synchronizes with a backend.
7. Network failures must not create duplicate records.
8. Users can edit previous records.
9. Old API responses must not overwrite newer records.
10. All changes must be auditable.

**Interview question:** How would you design the React component architecture, API integration, validation, data persistence, concurrency control, and audit history?

*Note: BMI is a screening measurement, not a complete assessment of an individual's health, and it should not be used alone to judge health or body composition.*

# **Senior React interview – BMI Calculator**

Let's cover the 10 interview questions first, then design the enterprise application using React, Node.js, and MongoDB.

## **Part 1: Answers to the 10 senior React questions**

### **1. Why use controlled inputs instead of&#x20;**`document.getElementById()`**?**

Controlled inputs keep the input value synchronized with React state.

```javascript
const [height, setHeight] = useState("");

<input
  value={height}
  onChange={e => setHeight(e.target.value)}
/>
```

Advantages:

- Single source of truth.
- Easier validation.
- Predictable rendering.
- Easier reset functionality.
- Better component testing.

**Interview answer:** Controlled components follow React's declarative approach and prevent React state and DOM values from becoming inconsistent.

### **2. Why should BMI calculation be a pure function?**

A pure function:

- Takes inputs.
- Produces an output.
- Does not modify external state.
- Produces the same output for the same inputs.

```javascript
function calculateBMI(heightCm, weightKg) {
  const heightMeters = heightCm / 100;

  return weightKg / (heightMeters * heightMeters);
}
```

It is easy to test independently.

### **3. Why use&#x20;**`useState`**&#x20;instead of directly modifying the DOM?**

React renders UI based on state.

```javascript
const [result, setResult] = useState(null);

return (
  <div>
    {result !== null && <p>{result}</p>}
  </div>
);
```

Calling `setResult()` schedules a React render.

Directly modifying `textContent` bypasses React's rendering model and can cause inconsistent UI.

### **4. How would you validate without displaying errors on every keystroke?**

Use `touched` or `submitted` state.

```javascript
const [height, setHeight] = useState("");
const [touched, setTouched] = useState(false);

const heightError =
  height.trim() === "" || Number(height) <= 0
    ? "Enter a valid height."
    : "";

const showError = touched && Boolean(heightError);
```

```javascript
<input
  value={height}
  onChange={e => setHeight(e.target.value)}
  onBlur={() => setTouched(true)}
  aria-invalid={showError}
/>

{showError && <p>{heightError}</p>}
```

For a form with multiple fields, a validation schema using Zod can centralize the rules.

### **5. How would you implement a reusable&#x20;**`useBMICalculator`**&#x20;hook?**

Move calculation and form state into a custom hook.

```javascript
function useBMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);

  function calculate() {
    const h = Number(height);
    const w = Number(weight);

    if (
      !height.trim() ||
      !weight.trim() ||
      !Number.isFinite(h) ||
      !Number.isFinite(w) ||
      h <= 0 ||
      w <= 0
    ) {
      setResult(null);
      return false;
    }

    setResult(w / ((h / 100) ** 2));
    return true;
  }

  function reset() {
    setHeight("");
    setWeight("");
    setResult(null);
  }

  return {
    height,
    setHeight,
    weight,
    setWeight,
    result,
    calculate,
    reset
  };
}
```

The component handles presentation; the hook handles reusable interaction logic.

### **6. How would you avoid unnecessary component re-renders?**

Use component separation and optimize only where necessary.

- Keep state close to the components using it.
- Avoid putting unrelated state in a large context.
- Use `React.memo` for expensive child components when profiling justifies it.
- Use `useMemo` for expensive calculations.
- Use `useCallback` when stable callback identity is useful.
- Avoid updating state with identical values.

A small BMI calculator generally does not need aggressive memoization.

### **7. How would you write unit tests?**

Test the pure calculation separately from React.

```javascript
describe("calculateBMI", () => {
  it("calculates BMI correctly", () => {
    expect(calculateBMI(200, 80)).toBe(20);
  });

  it("rejects invalid height", () => {
    expect(() => calculateBMI(0, 80))
      .toThrow();
  });
});
```

For this test, the production function should explicitly validate its inputs and throw on invalid values.

React Testing Library can test:

- Form submission.
- Validation messages.
- Result rendering.
- Reset behavior.
- Keyboard interaction.

### **8. How would you implement reset?**

Reset React state instead of manipulating DOM elements.

```javascript
function handleReset() {
  setHeight("");
  setWeight("");
  setResult(null);
  setError("");
}
```

React automatically updates the controlled inputs and result display.

### **9. How would you handle invalid or incomplete input?**

Use separate validation rules for each field.

Examples:

- Empty height.
- Empty weight.
- Non-finite values.
- Zero or negative values.
- Unsupported measurement units.
- Values outside the application's accepted input range.

Keep input values as strings during editing, and validate before calculation or submission.

### **10. How would you make it accessible?**

Use semantic HTML and meaningful labels.

```javascript
<label htmlFor="height">Height in centimeters</label>

<input
  id="height"
  type="number"
  aria-invalid={Boolean(heightError)}
  aria-describedby="height-error"
/>

{heightError && (
  <p id="height-error" role="alert">
    {heightError}
  </p>
)}
```

Also:

- Use real buttons.
- Support keyboard navigation.
- Associate errors with inputs.
- Announce updated results with an appropriate live region.
- Do not communicate validation errors through color alone.

# **Part 2: Enterprise health assessment architecture**

The central design principle:

**Separate assessment data, user permissions, calculation logic, and audit history.**

React should not be responsible for enforcing access control or deciding which saved assessment is authoritative.

## **1. High-level architecture**

**React application**

Assessment form · History · Details · Permissions UI

**Node.js / Express API**

Authentication · Authorization · Validation · Idempotency · OCC

**Assessment Service**

Create, edit, retrieve

**Authorization Service**

Roles and resource access

**MongoDB**

Assessment records

**Audit Service**

Immutable change history

## **2. React component architecture**

```plaintext
HealthAssessment
│
├── AssessmentProvider
│
├── AssessmentForm
│   ├── HeightInput
│   ├── WeightInput
│   ├── UnitSelector
│   └── ValidationMessages
│
├── AssessmentSummary
│
├── AssessmentHistory
│   ├── AssessmentList
│   └── AssessmentDetails
│
├── PermissionGuard
│
└── AssessmentActions
    ├── Save
    ├── Edit
    └── Cancel
```

Recommended custom hooks:

| Hook                       | Responsibility             |
| -------------------------- | -------------------------- |
| `useAssessment`            | Current assessment state   |
| `useAssessmentForm`        | Form values and validation |
| `useAssessmentHistory`     | Previous records           |
| `useAssessmentPermissions` | UI permission visibility   |
| `useAssessmentMutation`    | Save and update operations |
| `useAssessmentSync`        | Server synchronization     |

For server state, I would use TanStack Query or RTK Query instead of manually managing every API lifecycle with `useEffect`.

## **3. Measurement units and validation**

Support multiple measurement systems.

| Measurement | Unit          |
| ----------- | ------------- |
| Height      | cm, m, inches |
| Weight      | kg, lb        |

Convert inputs into a canonical representation before calculation or storage.

For example:

```javascript
function convertHeightToMeters(value, unit) {
  switch (unit) {
    case "cm":
      return value / 100;

    case "m":
      return value;

    case "in":
      return value * 0.0254;

    default:
      throw new Error("Unsupported height unit");
  }
}

function convertWeightToKg(value, unit) {
  switch (unit) {
    case "kg":
      return value;

    case "lb":
      return value * 0.45359237;

    default:
      throw new Error("Unsupported weight unit");
  }
}
```

Store both the original entered value/unit and normalized values when auditability requires it.

The BMI formula should use normalized values:

\\[ BMI = \frac{Weight\_{kg}}{Height_m^2} \\]

For a real health application, validation rules and interpretation should be clinically reviewed and age-appropriate. The calculator should not make diagnoses or provide body-weight targets.

## **4. MongoDB data model**

I would separate assessments, permissions, and audit records.

**Assessment document**

```javascript
{
  _id: "assessment-101",

  subjectId: "user-101",

  createdBy: "doctor-101",

  revision: 5,

  measurements: {
    height: {
      value: 175,
      unit: "cm"
    },

    weight: {
      value: 70,
      unit: "kg"
    }
  },

  normalized: {
    heightMeters: 1.75,
    weightKg: 70
  },

  status: "COMPLETED",

  createdAt: new Date(),
  updatedAt: new Date()
}
```

**Audit record**

```javascript
{
  auditId: "audit-101",

  assessmentId: "assessment-101",

  actorId: "doctor-101",

  action: "ASSESSMENT_UPDATED",

  previousRevision: 4,

  newRevision: 5,

  changedFields: [
    "measurements.weight"
  ],

  timestamp: new Date()
}
```

In a production application, use schema validation, indexes, tenant/organization scoping where applicable, and strict access controls.

## **5. Role-based and resource-level authorization**

Example:

| Role    | View              | Create            | Edit                  |
| ------- | ----------------- | ----------------- | --------------------- |
| Patient | Own records       | Own records       | Permitted fields only |
| Doctor  | Assigned patients | Assigned patients | Assigned patients     |
| Admin   | Based on policy   | Based on policy   | Based on policy       |

Important distinction:

- RBAC determines what actions a role may perform.
- Resource-level authorization determines which particular assessment the user may access.

For example, being a doctor does not automatically mean access to every patient's assessment.

Backend authorization must be checked on every request. Hiding an Edit button in React is only a user-experience feature, not security enforcement.

## **6. API architecture**

| Method | Endpoint                    | Purpose                     |
| ------ | --------------------------- | --------------------------- |
| POST   | `/assessments`              | Create assessment           |
| GET    | `/assessments/:id`          | Fetch assessment            |
| PATCH  | `/assessments/:id`          | Update assessment           |
| GET    | `/subjects/:id/assessments` | Retrieve assessment history |
| GET    | `/assessments/:id/audit`    | Retrieve audit history      |

Example create request:

```javascript
{
  subjectId: "user-101",

  measurements: {
    height: {
      value: 175,
      unit: "cm"
    },

    weight: {
      value: 70,
      unit: "kg"
    }
  }
}
```

The backend must validate and normalize the values independently of frontend validation.

## **7. Prevent duplicate records using idempotency**

Consider:

1. User submits an assessment.
2. Backend saves it.
3. Response is lost due to a network timeout.
4. React retries the request.
5. Without protection, the backend may create a duplicate assessment.

Solution: use an idempotency key.

```javascript
{
  idempotencyKey: "assessment-submit-123",
  payload: {
    subjectId: "user-101",
    height: 175,
    weight: 70
  }
}
```

Backend design:

- Store the idempotency key.
- Add a unique database constraint in the appropriate user/operation scope.
- Store the payload hash and original response.
- Same key and same payload: return the original result.
- Same key with a different payload: reject with `409 Conflict`.

A retry of the same logical submission must reuse the same key.

## **8. Prevent old API responses overwriting newer records**

Example:

1. Request A fetches revision 5.
2. User edits and saves revision 6.
3. Request B returns revision 6.
4. Request A returns later with revision 5.

The frontend must not replace revision 6 with revision 5.

```javascript
function applyAssessment(current, incoming) {
  if (
    current &&
    incoming.revision <= current.revision
  ) {
    return current;
  }

  return incoming;
}
```

This is a frontend safeguard. The backend remains authoritative.

Use optimistic concurrency control for writes too.

```javascript
const result = await Assessment.updateOne(
  {
    _id: assessmentId,
    revision: expectedRevision
  },
  {
    $set: validatedChanges,
    $inc: { revision: 1 }
  }
);

if (result.modifiedCount === 0) {
  throw new Error("ASSESSMENT_VERSION_CONFLICT");
}
```

Return `409 Conflict` or `412 Precondition Failed` when the submitted revision is stale.

The client should fetch the latest record and reconcile the user's changes rather than blindly retrying the old update.

## **9. Audit history**

Every meaningful modification should produce an audit record.

Capture:

- Actor ID.
- Assessment ID.
- Action.
- Previous and new revisions.
- Changed fields.
- Timestamp.
- Request or correlation ID.
- Relevant authorization context.

For reliability, write the assessment update and audit event in the same database transaction.

If events must be sent to an external audit platform, use a transactional outbox.

Audit records should be append-only through the application's normal interfaces, with strict access controls and appropriate retention policies.

## **10. React API integration**

Example using TanStack Query:

```javascript
function useAssessment(assessmentId) {
  return useQuery({
    queryKey: ["assessment", assessmentId],

    queryFn: async () => {
      const response = await api.get(
        `/assessments/${assessmentId}`
      );

      return response.data;
    },

    enabled: Boolean(assessmentId)
  });
}
```

Update mutation:

```javascript
function useUpdateAssessment(assessmentId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ changes, revision }) => {
      const response = await api.patch(
        `/assessments/${assessmentId}`,
        {
          ...changes,
          expectedRevision: revision
        }
      );

      return response.data;
    },

    onSuccess: updatedAssessment => {
      queryClient.setQueryData(
        ["assessment", assessmentId],
        updatedAssessment
      );

      queryClient.invalidateQueries({
        queryKey: ["assessment-history"]
      });
    },

    onError: error => {
      if (error.response?.status === 409 ||
          error.response?.status === 412) {
        queryClient.invalidateQueries({
          queryKey: ["assessment", assessmentId]
        });
      }
    }
  });
}
```

The real API contract should transmit the expected revision in a validated request field or an `If-Match` header.

# **Part 3: Complete enterprise workflow**

Audit ServiceMongoDBNode.js APIReactUserAudit ServiceMongoDBNode.js APIReactUser#chatgpt-mermaid-\_r_keu\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_keu\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_keu\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_keu\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_keu\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_keu\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_keu\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_keu\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_keu\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_keu\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_keu\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_keu\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_keu\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_keu\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_keu\_ p{margin:0;}#chatgpt-mermaid-\_r_keu\_ .actor{stroke:rgb(83, 154, 248);fill:rgb(222, 234, 251);stroke-width:1;}#chatgpt-mermaid-\_r_keu\_ rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_keu\_ rect.note[data-look="neo"]{stroke:rgb(107, 198, 127);fill:rgb(243, 243, 243);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_keu\_ text.actor>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_keu\_ .actor-line{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_keu\_ .innerArc{stroke-width:1.5;stroke-dasharray:none;}#chatgpt-mermaid-\_r_keu\_ .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_keu\_ .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_keu\_ [id$="-arrowhead"] path{fill:rgb(97, 97, 97);stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_keu\_ .sequenceNumber{fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_keu\_ [id$="-sequencenumber"]{fill:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_keu\_ [id$="-crosshead"] path{fill:rgb(97, 97, 97);stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_keu\_ .messageText{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_keu\_ .labelBox{stroke:rgba(0, 0, 0, 0.1);fill:rgb(252, 252, 252);filter:none;}#chatgpt-mermaid-\_r_keu\_ .labelText,#chatgpt-mermaid-\_r_keu\_ .labelText>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_keu\_ .loopText,#chatgpt-mermaid-\_r_keu\_ .loopText>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_keu\_ .sectionTitle,#chatgpt-mermaid-\_r_keu\_ .sectionTitle>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_keu\_ .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:rgba(0, 0, 0, 0.1);fill:rgba(0, 0, 0, 0.1);}#chatgpt-mermaid-\_r_keu\_ .note{stroke:rgb(107, 198, 127);fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_keu\_ .noteText,#chatgpt-mermaid-\_r_keu\_ .noteText>tspan{fill:rgb(13, 13, 13);stroke:none;font-weight:normal;}#chatgpt-mermaid-\_r_keu\_ .activation0{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_keu\_ .activation1{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_keu\_ .activation2{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_keu\_ .actorPopupMenu{position:absolute;}#chatgpt-mermaid-\_r_keu\_ .actorPopupMenuPanel{position:absolute;fill:rgb(222, 234, 251);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#chatgpt-mermaid-\_r_keu\_ .actor-man circle,#chatgpt-mermaid-\_r_keu\_ line{fill:rgb(222, 234, 251);stroke-width:2px;}#chatgpt-mermaid-\_r_keu\_ g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_keu\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_keu\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_keu\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_keu\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_keu\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_keu\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_keu\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_keu\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Enter assessment valuesValidate inputsSubmit assessmentPOST + Idempotency KeyAuthenticate and authorizeValidate and normalizeSave assessment + audit + outboxCommit successfulAssessment + revisionUpdate React Query cachePublish audit eventEvent processed

# **Part 4: Testing strategy**

| Test category | Important test cases                      |
| ------------- | ----------------------------------------- |
| Unit          | Unit conversion and calculation           |
| Validation    | Empty, invalid, unsupported units         |
| Component     | Form submission and reset                 |
| API           | Create, fetch, edit                       |
| Authorization | Unauthorized access rejected              |
| Idempotency   | Duplicate request creates one record      |
| Concurrency   | Stale revision update rejected            |
| Audit         | Every committed update has an audit event |
| Integration   | React and API synchronization             |
| Security      | Cross-user assessment access denied       |

# **Part 5: Senior interview answer**

> I would build the application using React for the frontend and Node.js with MongoDB for the backend.
>
> On the frontend, I would separate form state from server state and use reusable hooks for assessment management, validation, and API integration. I would normalize measurement units before calculations and keep the calculation logic pure.
>
> On the backend, I would enforce role-based and resource-level authorization, validate every request, and store assessment records with revision numbers.
>
> To prevent duplicate submissions, I would use idempotency keys with database uniqueness constraints. To prevent stale updates, I would use optimistic concurrency control with revision checks.
>
> Every committed modification would create an audit record in the same database transaction. For reliable external event publishing, I would use the transactional outbox pattern.
>
> Finally, React Query would manage server caching, while revision checks and conflict handling would prevent older responses from overwriting newer assessment data.

## **Part 6: Next senior-level challenge**

**Scenario: Two doctors edit the same assessment simultaneously.**

- Doctor A opens assessment revision 10.
- Doctor B opens assessment revision 10.
- Doctor A updates height and saves revision 11.
- Doctor B updates weight using revision 10.
- Doctor B's update reaches the backend after Doctor A's update.
- Doctor B must not accidentally overwrite Doctor A's change.
- Both doctors should be able to preserve their independent changes where the business rules permit it.
- All modifications must remain auditable.

**Interview question:** How would you design field-level optimistic concurrency, conflict resolution, audit history, and atomic database updates to allow safe independent edits without losing data?

This is an excellent next step because it tests the difference between document-level versioning and field-level concurrency control.
