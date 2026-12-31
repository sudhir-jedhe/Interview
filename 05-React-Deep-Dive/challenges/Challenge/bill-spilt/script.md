***script.md***

```js
const amount = document.getElementById('amount');
const tipButton = document.querySelectorAll('.btn');
const customTip = document.getElementById('customTip');
const noOfPeople = document.getElementById('person');
const generateBill = document.getElementById('generate-bill');
const tipValue = document.querySelector('.tipValue');
const totalValue = document.querySelector('.totalValue');
const eachPersonBill = document.querySelector('.bill');
const resetBtn = document.getElementById('reset');

let billValue = 0;
let tip = 0;
let people = 0;

function validateInput() {
  if (billValue > 0 && tip > 0 && people > 0) {
    generateBill.classList.add('active');
    generateBill.disabled = false;
    return true;
  } else {
    generateBill.classList.remove('active');
    generateBill.disabled = true;
    return false;
  }
}

function validateBill() {
  billValue = parseFloat(amount.value);
  tipButton.forEach((btn) => {
    if (billValue > 0) {
      btn.classList.add('true');
      btn.disabled = false;
      customTip.disabled = false;
      noOfPeople.disabled = false;
    } else {
      btn.classList.remove('true');
      btn.disabled = true;
      customTip.disabled = true;
      noOfPeople.disabled = true;
    }
  });

  validateInput();
}

function selectTip(e) {
  tipButton.forEach((btn) => {
    btn.classList.remove('active');
    if (e && e.target.innerHTML == btn.innerHTML) {
      btn.classList.add('active');
      tip = parseFloat(btn.innerHTML) / 100;
    }
  });
  customTip.value = '';
  validateInput();
}

function tipCustomValue() {
  if (customTip.value !== 0) {
    tip = parseFloat(customTip.value / 100);
    tipButton.forEach((btn) => {
      btn.classList.remove('active');
    });
  }
  validateInput();
}

function setPeopleValue() {
  people = parseFloat(noOfPeople.value);
  validateInput();
}

function calculate() {
  if (people >= 1) {
    let tipAmount = billValue * tip;
    let totalAmount = billValue + tipAmount;
    let divideBill = totalAmount / people;

    tipValue.innerHTML = '&#8377;' + tipAmount.toFixed(2);
    totalValue.innerHTML = '&#8377;' + totalAmount.toFixed(2);
    eachPersonBill.innerHTML = '&#8377;' + divideBill.toFixed(2);
    resetBtn.classList.add('active');
    resetBtn.disabled = false;
  }
}

function handleReset() {
  amount.value = '';
  validateBill();
  tipButton.forEach((btn) => {
    btn.classList.remove('true');
    btn.disabled = true;
  });
  tip = '';
  customTip.value = '';
  selectTip();
  noOfPeople.value = '';
  setPeopleValue();
  validateInput();
  generateBill.disabled = true
  tipValue.innerHTML = '';
  totalValue.innerHTML = '';
  eachPersonBill.innerHTML = '';
  resetBtn.classList.remove('active');
  resetBtn.disabled = true;
}

amount.addEventListener('input', validateBill);
generateBill.addEventListener('click', calculate);
customTip.addEventListener('input', tipCustomValue);
noOfPeople.addEventListener('input', setPeopleValue);
resetBtn.addEventListener('click', handleReset);
tipButton.forEach((btn) => {
  btn.addEventListener('click', selectTip);
});


```

This JavaScript implements a **Tip Calculator / Bill Splitter** using DOM manipulation and event listeners.

It calculates:

1. Total bill amount.
2. Tip percentage.
3. Total tip amount.
4. Total bill including tip.
5. Amount payable per person.
6. Reset functionality.

Let's convert it into React and then explore senior React interview scenarios.

# **1. Understand the existing JavaScript logic**

The application maintains three primary variables:

```javascript
let billValue = 0;
let tip = 0;
let people = 0;
```

| Variable    | Purpose                              |
| ----------- | ------------------------------------ |
| `billValue` | Original bill amount                 |
| `tip`       | Selected tip percentage as a decimal |
| `people`    | Number of people sharing the bill    |

### **Calculation formula**

\\[ TipAmount = BillAmount \times TipPercentage \\]

\\[ TotalBill = BillAmount + TipAmount \\]

\\[ PerPerson = \frac{TotalBill}{NumberOfPeople} \\]

**Example:**

**Bill calculation example**

| Input          | Value  |
| -------------- | ------ |
| Bill amount    | ₹2,000 |
| Tip percentage | 10%    |
| People         | 4      |
| Tip amount     | ₹200   |
| Total bill     | ₹2,200 |

Amount per person

# **₹550.00**

# **2. Problems in the original JavaScript**

There are some important issues to fix during the React conversion.

| Existing issue                             | Improvement                                   |
| ------------------------------------------ | --------------------------------------------- |
| Direct DOM manipulation                    | Use React state                               |
| `innerHTML` for output                     | Use JSX rendering                             |
| Tip buttons selected using text comparison | Use percentage values                         |
| Custom tip validation is incomplete        | Validate numeric input                        |
| `customTip.value !== 0`                    | Check the parsed numeric value                |
| Reset updates many DOM elements manually   | Reset one state object                        |
| Floating-point money calculations          | Use integer minor units or decimal arithmetic |
| No protection against invalid people count | Validate positive integer                     |

One particularly important bug:

```javascript
if (customTip.value !== 0)
```

An HTML input returns a string. An empty string is not equal to numeric zero, so this condition can behave unexpectedly.

# **3. React component architecture**

```plaintext

TipCalculator
│
├── BillInput
│
├── TipSelector
│   ├── PresetTipButtons
│   └── CustomTipInput
│
├── PeopleInput
│
├── BillSummary
│   ├── TipAmount
│   ├── TotalAmount
│   └── PerPersonAmount
│
└── ResetButton

```

# **4. Complete React implementation**

This example uses integer paise for the monetary calculation, avoiding ordinary floating-point money arithmetic.

```javascript

import React, { useMemo, useState } from "react";

const TIP_OPTIONS = [5, 10, 15, 20];

const initialState = {
  bill: "",
  selectedTip: 10,
  customTip: "",
  people: "1",
  result: null
};

function TipCalculator() {
  const [state, setState] = useState(initialState);

  const billValue = Number(state.bill);
  const tipValue =
    state.customTip !== ""
      ? Number(state.customTip)
      : Number(state.selectedTip);

  const people = Number(state.people);

  const isValid =
    state.bill.trim() !== "" &&
    Number.isFinite(billValue) &&
    billValue > 0 &&
    Number.isFinite(tipValue) &&
    tipValue >= 0 &&
    tipValue <= 100 &&
    Number.isInteger(people) &&
    people >= 1;

  const result = useMemo(() => {
    if (!isValid) return null;

    // Convert rupees to paise.
    const billPaise = Math.round(billValue * 100);

    const tipPaise = Math.round(
      billPaise * tipValue / 100
    );

    const totalPaise = billPaise + tipPaise;

    return {
      tipAmount: tipPaise / 100,
      totalAmount: totalPaise / 100,
      perPerson: totalPaise / 100 / people
    };
  }, [billValue, tipValue, people, isValid]);

  const updateField = (field, value) => {
    setState(previous => ({
      ...previous,
      [field]: value,
      result: null
    }));
  };

  const selectTip = percentage => {
    setState(previous => ({
      ...previous,
      selectedTip: percentage,
      customTip: "",
      result: null
    }));
  };

  const calculate = () => {
    if (!isValid) return;

    setState(previous => ({
      ...previous,
      result: result
    }));
  };

  const reset = () => {
    setState(initialState);
  };

  const formatCurrency = value =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR"
    }).format(value);

  return (
    <div className="tip-calculator">
      <h2>Tip Calculator</h2>

      <label>Bill Amount</label>

      <input
        type="number"
        min="0"
        step="0.01"
        value={state.bill}
        onChange={e => updateField("bill", e.target.value)}
        placeholder="Enter bill amount"
      />

      <label>Select Tip (%)</label>

      <div className="tip-options">
        {TIP_OPTIONS.map(option => (
          <button
            key={option}
            type="button"
            disabled={!state.bill || billValue <= 0}
            className={
              state.customTip === "" &&
              state.selectedTip === option
                ? "active"
                : ""
            }
            onClick={() => selectTip(option)}
          >
            {option}%
          </button>
        ))}
      </div>

      <label>Custom Tip (%)</label>

      <input
        type="number"
        min="0"
        max="100"
        step="0.1"
        value={state.customTip}
        disabled={!state.bill || billValue <= 0}
        onChange={e => updateField("customTip", e.target.value)}
        placeholder="Enter custom tip"
      />

      <label>Number of People</label>

      <input
        type="number"
        min="1"
        step="1"
        value={state.people}
        onChange={e => updateField("people", e.target.value)}
      />

      <button
        type="button"
        disabled={!isValid}
        onClick={calculate}
      >
        Generate Bill
      </button>

      {state.result && (
        <div className="bill-summary">
          <p>
            Tip: {formatCurrency(state.result.tipAmount)}
          </p>

          <p>
            Total: {formatCurrency(state.result.totalAmount)}
          </p>

          <h3>
            Per Person: {formatCurrency(state.result.perPerson)}
          </h3>
        </div>
      )}

      <button type="button" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

export default TipCalculator;

```

Note: This is a frontend learning example. The per-person amount can contain fractional paise when the total is not evenly divisible. A production bill-splitting system should define how to allocate the rounding remainder so that all shares add up exactly to the total.

# **5. Important React concepts demonstrated**

| React concept         | Application                        |
| --------------------- | ---------------------------------- |
| `useState`            | Bill, tip, people, result          |
| `useMemo`             | Derived bill calculation           |
| Controlled inputs     | Bill and custom tip                |
| Conditional rendering | Show result only after calculation |
| Functional updates    | Update state safely                |
| `.map()`              | Generate tip buttons               |
| Stable keys           | Tip percentage                     |
| Validation            | Amount, tip and people             |
| Reset                 | Restore initial state              |

**Important interview point:** `useMemo` is optional for this small calculation. It is useful when the derived computation is expensive, but it should not be used merely to make every calculation look optimized.

# **6. Senior React interview questions**

Here are 10 practical scenario-based questions based on this application.

1. Why should we use controlled components instead of directly accessing input values through `document.getElementById()`?
2. How would you prevent unnecessary recalculation when the user changes an unrelated field?
3. How would you implement dynamic tip options received from a REST API?
4. How would you validate custom tip percentages without displaying errors on every keystroke?
5. How would you handle a bill amount changing while the calculation is being generated asynchronously?
6. How would you implement a reusable `useTipCalculator` custom hook?
7. How would you handle currency precision for INR, USD, and currencies with different decimal scales?
8. How would you implement bill splitting when some people pay different percentages?
9. How would you persist calculator inputs after browser refresh without exposing sensitive information?
10. How would you write unit tests for the calculation logic and integration tests for the React component?

# **7. Advanced senior-level challenge**

Advanced React + distributed systems

## **Scenario: Collaborative group bill-splitting application**

Imagine a banking or expense-management application where four users share one bill.

Initial bill:

- Total bill: ₹10,000
- Tip: 10%
- Number of users: 4

Requirements:

1. User A changes the bill amount.
2. User B changes the tip percentage.
3. User C changes the number of participants.
4. User D changes their individual contribution.
5. All updates synchronize through WebSockets.
6. Multiple users can update simultaneously.
7. Network messages may arrive out of order.
8. Users can disconnect and reconnect.
9. The total contribution must always equal the final bill.
10. Old calculations must never overwrite newer calculations.

**Interview question:**

How would you design the React state architecture, backend APIs, WebSocket synchronization, calculation engine, concurrency control, and financial rounding strategy to guarantee that every participant sees a consistent bill?

Think about field-level versioning, immutable calculation snapshots, optimistic concurrency, idempotency, and reconciliation.

This is a good progression from basic React state management into senior-level full-stack system design.

# **Senior React interview – Tip calculator answers and collaborative bill-splitting architecture**

Let's solve the 10 React questions first, followed by the distributed architecture for four users editing the same bill.

## **Part 1: Answers to the 10 senior React questions**

### **1. Why use controlled components instead of&#x20;**`document.getElementById()`**?**

A controlled input has its value managed by React state.

```javascript
const [bill, setBill] = useState("");

<input
  value={bill}
  onChange={e => setBill(e.target.value)}
/>
```

Advantages:

- React controls the displayed value.
- Validation can happen consistently.
- Components remain predictable.
- Reset becomes straightforward.
- Testing becomes easier.

With direct DOM manipulation, React and the DOM can become two competing sources of truth.

**Interview answer:** Controlled components follow React's declarative rendering model and provide a single source of truth for form state.

### **2. How would you prevent unnecessary recalculation when an unrelated field changes?**

Keep derived calculation inputs separate from unrelated UI state.

```javascript
const result = useMemo(() => {
  return calculateBill(bill, tip, people);
}, [bill, tip, people]);
```

For example, changing a user's display name should not require recalculating the bill.

However, `useMemo` is a performance optimization, not a correctness mechanism. The calculation should remain pure and correct without it.

### **3. How would you implement dynamic tip options received from a REST API?**

Fetch the options using TanStack Query or RTK Query.

```javascript
const { data: tipOptions = [] } = useQuery({
  queryKey: ["tip-options"],
  queryFn: async () => {
    const response = await api.get("/tip-options");
    return response.data;
  }
});
```

Render dynamically:

```javascript
{tipOptions.map(option => (
  <button
    key={option.id}
    onClick={() => setTip(option.percentage)}
  >
    {option.percentage}%
  </button>
))}
```

Validate the selected percentage against the authoritative server-provided rules when submitting the bill.

### **4. How would you validate custom tip percentages without showing errors on every keystroke?**

Use three concepts:

- Input state: updates on every keystroke.
- Validation state: tracks the error.
- Touched/submitted state: controls when the error appears.

```javascript
const [tip, setTip] = useState("");
const [touched, setTouched] = useState(false);

const tipNumber = Number(tip);

const error =
  tip.trim() === "" ||
  !Number.isFinite(tipNumber) ||
  tipNumber < 0 ||
  tipNumber > 100
    ? "Enter a tip between 0 and 100."
    : "";

const showError = touched && Boolean(error);
```

```javascript
<input
  value={tip}
  onChange={e => setTip(e.target.value)}
  onBlur={() => setTouched(true)}
  aria-invalid={showError}
/>

{showError && <p>{error}</p>}
```

### **5. How would you handle the bill changing while calculation is generated asynchronously?**

Use a calculation version or request ID.

```javascript
const calculationIdRef = useRef(0);

async function generateBill(input) {
  const requestId = ++calculationIdRef.current;

  const result = await calculateBillAPI(input);

  if (requestId !== calculationIdRef.current) {
    return;
  }

  setResult(result);
}
```

If a newer calculation starts, an older response cannot overwrite it.

For server-side calculations, include the input revision in the request and response. The backend must also validate the revision before publishing the result.

### **6. How would you implement a reusable&#x20;**`useTipCalculator`**&#x20;hook?**

Separate calculation logic from UI.

```javascript
function useTipCalculator() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(10);
  const [people, setPeople] = useState(1);

  const result = useMemo(() => {
    return calculateBill({
      bill,
      tip,
      people
    });
  }, [bill, tip, people]);

  const reset = () => {
    setBill("");
    setTip(10);
    setPeople(1);
  };

  return {
    bill,
    setBill,
    tip,
    setTip,
    people,
    setPeople,
    result,
    reset
  };
}
```

Multiple calculator components can reuse the same business logic.

### **7. How would you handle currency precision for INR, USD, and other currencies?**

Do not assume all currencies have two decimal places.

Examples:

| Currency | Minor-unit digits |
| -------- | ----------------- |
| INR      | 2                 |
| USD      | 2                 |
| JPY      | 0                 |
| KWD      | 3                 |

Use currency metadata and integer minor units where appropriate.

```javascript
const currencyDigits = {
  INR: 2,
  USD: 2,
  JPY: 0,
  KWD: 3
};
```

For complex calculations, use decimal arithmetic and explicitly defined rounding rules.

`Intl.NumberFormat` handles display formatting, but it does not solve calculation precision.

### **8. How would you split a bill when participants pay different percentages?**

Store each participant's allocation percentage.

```javascript
const participants = [
  { id: "A", percentage: 40 },
  { id: "B", percentage: 30 },
  { id: "C", percentage: 20 },
  { id: "D", percentage: 10 }
];
```

Validate:

\\[ \sum\_{i=1}^{n} percentage_i = 100 \\]

Calculate each share in minor currency units, using a deterministic rounding-allocation algorithm so that:

\\[ \sum\_{i=1}^{n} share_i = totalBill \\]

Do not independently round each person's share and assume the totals will always match.

### **9. How would you persist calculator inputs after browser refresh?**

For non-sensitive drafts, use localStorage or IndexedDB.

```javascript
const [bill, setBill] = useState(() => {
  return localStorage.getItem("bill") || "";
});

useEffect(() => {
  localStorage.setItem("bill", bill);
}, [bill]);
```

For collaborative financial applications:

- Backend persistence should be authoritative.
- Local storage is only a temporary draft/cache.
- Include document revision and user/session scope.
- Clear sensitive cached data when access is revoked or the user logs out.
- Never store authentication secrets or sensitive financial records casually in browser storage.

### **10. How would you test the calculation logic and React component?**

Separate pure calculations from React.

```javascript
function calculateBill({ bill, tip, people }) {
  if (bill < 0 || tip < 0 || people < 1) {
    throw new Error("Invalid input");
  }

  const tipAmount = bill * tip / 100;
  const total = bill + tipAmount;

  return {
    tipAmount,
    total,
    perPerson: total / people
  };
}
```

Unit tests:

```javascript
describe("calculateBill", () => {
  it("calculates a shared bill", () => {
    const result = calculateBill({
      bill: 2000,
      tip: 10,
      people: 4
    });

    expect(result.total).toBe(2200);
    expect(result.perPerson).toBe(550);
  });

  it("rejects zero participants", () => {
    expect(() =>
      calculateBill({
        bill: 2000,
        tip: 10,
        people: 0
      })
    ).toThrow("Invalid input");
  });
});
```

Use React Testing Library for integration tests:

- Input changes.
- Tip selection.
- Custom tip validation.
- Generate bill.
- Reset.
- Error messages.
- Keyboard accessibility.

Use integration tests for API and WebSocket synchronization, and concurrency tests for simultaneous updates.

# **Part 2: Collaborative group bill-splitting architecture**

The key design principle is:

**Treat the shared bill as a versioned financial document, not as independent React component states.**

Each user can edit the document, but the backend decides which changes are committed and which calculation is authoritative.

## **1. High-level architecture**

**Four React clients**

User A · User B · User C · User D

Local state · Pending changes · Bill summary

REST API + WebSocket

**Node.js Collaboration Service**

Authentication · Validation · Version control · Conflict resolution

**Bill Calculation Engine**

Currency arithmetic · Allocation · Rounding · Validation

**Database + Transactional Outbox**

Shared bill · Participants · Revisions · Audit events

Responsibilities:

- React: presentation and local interaction.
- Node.js: business rules and collaboration.
- Database: authoritative state and concurrency control.
- WebSocket: real-time notifications.
- Calculation engine: deterministic financial calculations.

## **2. Design the shared bill data model**

Start with a versioned document.

```javascript
const bill = {
  billId: "bill-101",

  revision: 20,

  currency: "INR",

  inputs: {
    subtotal: {
      valueMinor: 1000000,
      version: 5
    },

    tipPercentage: {
      value: 10,
      version: 3
    },

    participantCount: {
      value: 4,
      version: 8
    }
  },

  participants: [
    {
      id: "A",
      allocationWeight: 25
    },
    {
      id: "B",
      allocationWeight: 25
    },
    {
      id: "C",
      allocationWeight: 25
    },
    {
      id: "D",
      allocationWeight: 25
    }
  ],

  calculation: {
    inputRevision: 20,
    status: "COMPLETED"
  }
};
```

Here, `valueMinor` means paise.

For ₹10,000:

\\[ 10000 \times 100 = 1000000\text{ paise} \\]

Why have both `revision` and individual field versions?

- Document revision identifies the complete document version.
- Field versions detect conflicting changes to individual fields.

This allows two users to modify different fields without unnecessarily rejecting both updates.

## **3. Define the calculation engine**

Initial values:

- Subtotal: ₹10,000
- Tip: 10%
- Participants: 4

**Initial bill calculation**

| Description  | Amount  |
| ------------ | ------- |
| Subtotal     | ₹10,000 |
| Tip (10%)    | ₹1,000  |
| Final total  | ₹11,000 |
| Participants | 4       |

Each participant pays

# **₹2,750**

Calculation:

\\[ Tip = 10000 \times \frac{10}{100} \\]

\\[ Total = 10000 + 1000 = 11000 \\]

\\[ Share = \frac{11000}{4}=2750 \\]

The calculation engine should be a pure, independently testable module.

```javascript
function calculateBill({
  subtotalMinor,
  tipPercentage,
  participantCount
}) {
  if (
    !Number.isSafeInteger(subtotalMinor) ||
    subtotalMinor < 0 ||
    !Number.isFinite(tipPercentage) ||
    tipPercentage < 0 ||
    !Number.isInteger(participantCount) ||
    participantCount < 1
  ) {
    throw new Error("Invalid bill inputs");
  }

  const tipMinor = Math.round(
    subtotalMinor * tipPercentage / 100
  );

  const totalMinor = subtotalMinor + tipMinor;

  return {
    subtotalMinor,
    tipMinor,
    totalMinor,
    participantCount
  };
}
```

The allocation engine then distributes `totalMinor` among participants.

## **4. Handle financial rounding correctly**

Suppose the final bill is ₹11,000 and three participants share it equally.

In paise:

\\[ 1100000 / 3 = 366666.666\ldots \\]

You cannot assign fractional paise.

Use the largest-remainder method:

1. Divide the total by the participant count.
2. Assign the integer quotient to everyone.
3. Distribute remaining paise deterministically.

For example:

| Participant | Allocation     |
| ----------- | -------------- |
| A           | ₹3,666.67      |
| B           | ₹3,666.67      |
| C           | ₹3,666.66      |
| **Total**   | **₹11,000.00** |

This ensures:

\\[ \sum Shares = TotalBill \\]

For percentage-based allocations, use the same principle: calculate exact proportional shares, take integer minor-unit floors, and distribute remaining minor units according to the largest fractional remainders, with a deterministic tie-breaker such as participant ID.

## **5. Handle simultaneous user updates**

Consider:

| User | Field                   | New value |
| ---- | ----------------------- | --------- |
| A    | Subtotal                | ₹12,000   |
| B    | Tip                     | 15%       |
| C    | Participant count       | 5         |
| D    | Individual contribution | ₹3,000    |

Each operation should have a unique ID and an expected field version.

Example request:

```javascript
{
  operationId: "op-101",

  billId: "bill-101",

  field: "subtotal",

  valueMinor: 1200000,

  expectedFieldVersion: 5,

  actorId: "user-A"
}
```

The backend performs:

1. Authentication.
2. Permission validation.
3. Field validation.
4. Duplicate operation detection.
5. Expected-version validation.
6. Atomic update.
7. Revision increment.
8. Event creation.

### **Different fields versus the same field**

**Case A: Different fields**

User A changes subtotal

Accepted

User B changes tip

Accepted

Both changes can be committed independently if their own field versions are current and all document invariants remain valid.

**Case B: Same field**

User A changes subtotal

Accepted

User B changes subtotal using old version

Conflict

The second user must reconcile against the latest subtotal rather than silently overwriting it.

For MongoDB, a conditional update can implement field-level optimistic concurrency control:

```javascript
const result = await Bill.updateOne(
  {
    _id: billId,
    "inputs.subtotal.version": expectedVersion
  },
  {
    $set: {
      "inputs.subtotal.valueMinor": newValue
    },
    $inc: {
      "inputs.subtotal.version": 1,
      revision: 1
    }
  }
);
```

For a complete implementation, update the bill and create its audit/outbox records in the same database transaction.

## **6. Special challenge: User D changes an individual contribution**

This is where the business rules become important.

Suppose the final bill is ₹11,000 and User D changes their contribution to ₹3,000.

What happens to the remaining ₹8,000?

There are two possible models.

**Model A – Percentage-based allocation**

Each participant has a percentage. If User D changes their share, the system must define how the remaining percentages are adjusted.

For example, the other three participants might share the remaining 70%.

**Model B – Fixed contribution allocation**

Each participant enters an amount. The backend validates:

\\[ A+B+C+D=11000 \\]

If the total does not match, the allocation is marked `UNBALANCED` and cannot be finalized.

For a strict requirement that the contributions always equal the bill, I would use either:

- An atomic allocation update that redistributes the remainder according to a defined rule, or
- A server-side allocation operation that commits the complete set of shares together.

I would never silently change another participant's contribution without an explicit, agreed allocation policy.

## **7. WebSocket synchronization and out-of-order messages**

Every committed change receives a monotonically increasing server revision.

Example event:

```javascript
{
  eventId: "event-105",

  billId: "bill-101",

  revision: 22,

  operationId: "op-101",

  field: "subtotal",

  valueMinor: 1200000,

  fieldVersion: 6
}
```

React tracks the last applied revision.

```javascript
function applyEvent(state, event) {
  if (event.revision <= state.revision) {
    return state;
  }

  if (event.revision !== state.revision + 1) {
    return {
      ...state,
      needsResync: true
    };
  }

  return {
    ...state,
    revision: event.revision
  };
}
```

The example shows the revision check; the real reducer must also apply the validated field change.

Rules:

- Ignore duplicate events.
- Ignore older revisions.
- Detect missing revisions.
- Request missing events or a fresh snapshot.
- Never trust message arrival order as the authoritative order.

WebSocket is a notification and synchronization mechanism, not the source of truth.

## **8. Ensure old calculations never overwrite newer calculations**

Consider:

1. Bill revision 20 starts calculation A.
2. User updates the tip; bill revision becomes 21.
3. Calculation B starts.
4. Calculation B completes first.
5. Calculation A completes later.

Calculation A must not overwrite B.

Include the input revision in every calculation request:

```javascript
{
  billId: "bill-101",
  calculationId: "calc-202",
  inputRevision: 21,
  inputs: {
    subtotalMinor: 1200000,
    tipPercentage: 15,
    participantCount: 5
  }
}
```

When the calculation completes, the backend checks:

```javascript
if (
  result.inputRevision !==
  currentBill.revision
) {
  return {
    status: "STALE_RESULT"
  };
}
```

For production, this comparison must be part of an atomic conditional database update.

Store each calculation result as an immutable record. Update the bill's current-result pointer only if the input revision still matches.

**Important:** Cancellation of an old calculation is useful for efficiency, but version checking is what protects correctness.

## **9. Offline support and reconnection**

Suppose User D disconnects and changes their contribution offline.

When reconnecting:

1. Fetch the latest bill snapshot.
2. Retrieve pending operations.
3. Compare expected field versions.
4. Reapply operations only if their preconditions remain valid.
5. Reject or ask for review when the same field changed elsewhere.
6. Recalculate from the latest accepted document.

Example pending operation:

```javascript
{
  operationId: "offline-op-101",

  field: "contribution-D",

  valueMinor: 300000,

  expectedFieldVersion: 2
}
```

Do not upload an old complete bill snapshot. Send individual operations.

An offline edit is only a proposed change until the server accepts it.

## **10. Undo and redo**

Use operation-based undo rather than restoring the entire previous document.

Example:

User A changes the subtotal from ₹10,000 to ₹12,000.

Store:

```javascript
{
  operationId: "op-101",
  actorId: "user-A",
  field: "subtotal",
  oldValueMinor: 1000000,
  newValueMinor: 1200000,
  resultingFieldVersion: 6
}
```

Undo creates a new operation:

```javascript
{
  operationId: "undo-op-101",
  originalOperationId: "op-101",
  field: "subtotal",
  valueMinor: 1000000,
  expectedFieldVersion: 6
}
```

If another user has since changed the subtotal, the undo must be rejected or explicitly reconciled.

Never erase committed audit history.

# **Part 3: React implementation architecture**

I would divide the frontend into these components and services:

```plaintext

CollaborativeBill
│
├── BillProvider
│   ├── ConfirmedBillStore
│   └── PendingOperationsStore
│
├── BillEditor
│   ├── SubtotalInput
│   ├── TipSelector
│   └── ParticipantEditor
│
├── ContributionEditor
│   ├── ParticipantA
│   ├── ParticipantB
│   ├── ParticipantC
│   └── ParticipantD
│
├── BillSummary
│   ├── TipAmount
│   ├── FinalTotal
│   └── IndividualShares
│
└── CollaborationStatus
    ├── ConnectionStatus
    ├── PendingChanges
    └── ConflictMessages

```

Recommended hooks:

| Hook                    | Responsibility                    |
| ----------------------- | --------------------------------- |
| `useSharedBill`         | Confirmed bill snapshot           |
| `useBillOperations`     | Pending edits and submission      |
| `useBillWebSocket`      | Real-time events                  |
| `useBillCalculation`    | Derived calculation               |
| `useBillHistory`        | Undo and redo                     |
| `useBillReconciliation` | Reconnect and conflict resolution |

## **Suggested API design**

| Method | Endpoint                             | Purpose                       |
| ------ | ------------------------------------ | ----------------------------- |
| GET    | `/bills/:id`                         | Fetch authoritative bill      |
| PATCH  | `/bills/:id/operations`              | Submit an edit operation      |
| GET    | `/bills/:id/events?afterRevision=20` | Recover missed events         |
| GET    | `/bills/:id/calculations/latest`     | Get latest valid calculation  |
| POST   | `/bills/:id/undo`                    | Submit compensating operation |
| POST   | `/bills/:id/recalculate`             | Request calculation           |

Use idempotency keys or unique operation IDs so retrying a request does not apply the same change twice.

## **Part 4: Testing strategy**

| Test                                 | Expected result                      |
| ------------------------------------ | ------------------------------------ |
| Four users open same bill            | Same initial revision                |
| Two users edit different fields      | Both accepted                        |
| Two users edit same field            | One conflict                         |
| Duplicate operation arrives          | Applied once                         |
| WebSocket events arrive out of order | Stale events ignored; gaps recovered |
| Old calculation finishes last        | Cannot replace current result        |
| User reconnects                      | Latest snapshot restored             |
| Offline operation has stale version  | Conflict surfaced                    |
| Three-person rounding                | Shares sum exactly to total          |
| Unauthorized user edits bill         | Backend rejects operation            |

# **Part 5: Senior interview answer**

> I would implement the bill as a shared, versioned document with backend-authoritative state.
>
> React would maintain a confirmed snapshot separately from pending local operations. Every edit would have a unique operation ID and an expected field version.
>
> The Node.js service would validate permissions and use optimistic concurrency control to accept changes. Different fields could be updated independently, while simultaneous edits to the same field would produce a conflict.
>
> Every committed change would receive a monotonically increasing document revision. WebSocket events would carry that revision, allowing clients to detect duplicates and missing events.
>
> The calculation engine would operate on immutable input snapshots, use integer minor currency units and deterministic rounding, and publish results only if their input revision was still current.
>
> Offline changes would be queued and reconciled after reconnecting. Undo and redo would create compensating operations, preserving the audit trail.
>
> Finally, I would use a transactional outbox to ensure committed updates are reliably published to other participants.

**The most important principle:** The backend must guarantee that every committed bill has a consistent allocation, and every displayed final calculation must correspond to the latest accepted document revision.

# **Part 6: Next advanced challenge**

Principal-level banking architecture

**Scenario: Payment succeeds for three participants, but the fourth payment fails.**

The final bill is ₹11,000, split as:

- User A: ₹2,750
- User B: ₹2,750
- User C: ₹2,750
- User D: ₹2,750

The application initiates four payment requests.

1. A's payment succeeds.
2. B's payment succeeds.
3. C's payment succeeds.
4. D's payment fails due to insufficient funds.
5. A's browser disconnects.
6. The payment service retries a previously timed-out payment.
7. The bill is edited while payment processing is still underway.

**Interview question:** How would you guarantee that users are not charged twice, that the bill cannot change underneath an active payment, and that the group payment reaches a consistent final state?

Think about immutable bill snapshots, payment idempotency, payment orchestration, saga patterns, compensation/refunds, and bill version locking.
