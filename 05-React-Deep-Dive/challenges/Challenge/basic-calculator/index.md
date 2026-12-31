***index.md***

```js

const calculatorEl = document.querySelector('.calculator');
const displayEl = document.querySelector('.display');

let currentValue = '';
let previousValue = null;
let recentValue = null;
let prevOperator = null;
let clearNext = false;
let isResultCalculated = false;

const appendSymbol = (value, symbol) => {
  if (symbol === '.') {
    if (value?.includes('.')) {
      return value;
    }
    if (value === '') {
      return '0.';
    }
    return currentValue + symbol;
  }

  if (currentValue === '' || currentValue === '0') {
    return symbol;
  }

  return currentValue + symbol;
};

const updateDisplay = value => {
  displayEl.textContent = value;
};

const performOperation = (operator, a = +previousValue, b = +currentValue) => {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case 'x':
      return a * b;
    case '/':
      return a / b;
  }
};

calculatorEl.addEventListener('click', e => {
  if (!e.target.classList.contains('btn')) {
    return;
  }

  const symbol = e.target.dataset.value;

  if (!Number.isNaN(+symbol) || symbol === '.') {
    if (clearNext) {
      previousValue = currentValue;
      currentValue = '';
      clearNext = false;
      isResultCalculated = false;
    }

    currentValue = appendSymbol(currentValue, symbol);
    updateDisplay(currentValue);
    return;
  }

  if (symbol === 'c') {
    currentValue = '';
    recentValue = null;
    previousValue = null;
    prevOperator = null;
    updateDisplay('0');
    return;
  }

  if (!isResultCalculated && (symbol === '=' || prevOperator) && previousValue) {
    isResultCalculated = true;
    recentValue = currentValue;
    currentValue = performOperation(prevOperator);
    updateDisplay(currentValue);
  } else if (symbol === '=' && prevOperator) {
    currentValue = performOperation(prevOperator, +currentValue, +recentValue);
    updateDisplay(currentValue);
  }

  if (symbol !== '=') {
    prevOperator = symbol;
  }

  clearNext = true;
});

updateDisplay('0');


```

This is a **JavaScript calculator using event delegation and state variables**. It supports:

- Number input (0–9)
- Decimal input
- Addition (+)
- Subtraction (-)
- Multiplication (x)
- Division (/)
- Clear (C)
- Repeated equals (=)

Let's understand the existing implementation, convert it into React, and then explore senior-level interview scenarios.

# **1. Understand the existing JavaScript architecture**

Your calculator maintains six state variables:

| Variable             | Purpose                                            |
| -------------------- | -------------------------------------------------- |
| `currentValue`       | Current number entered                             |
| `previousValue`      | Previous operand                                   |
| `recentValue`        | Operand used for repeated equals                   |
| `prevOperator`       | Previously selected operator                       |
| `clearNext`          | Whether the next number should replace the display |
| `isResultCalculated` | Whether an operation has already been calculated   |

### **Example execution**

Consider:

```plaintext
10 + 5 =
```

**Calculator execution**

Example

1. Enter `10`

   `currentValue = 10`
2. Press `+`

   `prevOperator = +`
3. Enter `5`

   `currentValue = 5`
4. Press `=`

   `10 + 5 = 15`

# **15**

### **Important problems in the original implementation**

There are some edge cases worth fixing:

1. Checking `previousValue` as a truthy value fails when the operand is `0`.
2. Division by zero is not handled.
3. Floating-point arithmetic can produce unexpected results.
4. The decimal helper uses `currentValue` instead of consistently using its `value` parameter.
5. Operator replacement and chained calculations are not fully robust.
6. There is no backspace or keyboard support.

# **2. React component architecture**

```plaintext

Calculator
│
├── CalculatorDisplay
│
├── CalculatorKeypad
│   ├── NumberButtons
│   ├── OperatorButtons
│   └── ActionButtons
│
└── useCalculator
    ├── Input handling
    ├── Operator handling
    ├── Calculation
    ├── Clear
    └── Error handling

```

# **3. React implementation**

For React, I recommend using a reducer because calculator operations involve multiple related state values.

```javascript

import React, { useReducer } from "react";

const initialState = {
  display: "0",
  accumulator: null,
  operator: null,
  waitingForOperand: true,
  lastOperator: null,
  lastOperand: null,
  error: null
};

function calculate(a, operator, b) {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "x":
      return a * b;
    case "/":
      if (b === 0) {
        throw new Error("Cannot divide by zero");
      }
      return a / b;
    default:
      return b;
  }
}

function calculatorReducer(state, action) {
  switch (action.type) {
    case "INPUT": {
      const value = action.value;

      if (state.error) {
        return {
          ...initialState,
          display: value === "." ? "0." : value,
          waitingForOperand: false
        };
      }

      if (state.waitingForOperand) {
        return {
          ...state,
          display: value === "." ? "0." : value,
          waitingForOperand: false,
          lastOperator: null,
          lastOperand: null
        };
      }

      if (value === "." && state.display.includes(".")) {
        return state;
      }

      return {
        ...state,
        display:
          value === "."
            ? state.display + "."
            : state.display === "0"
              ? value
              : state.display + value
      };
    }

    case "OPERATOR": {
      const input = Number(state.display);

      if (state.error) return state;

      if (state.operator && !state.waitingForOperand) {
        try {
          const result = calculate(
            state.accumulator,
            state.operator,
            input
          );

          return {
            ...state,
            display: String(result),
            accumulator: result,
            operator: action.value,
            waitingForOperand: true,
            lastOperator: null,
            lastOperand: null
          };
        } catch (error) {
          return {
            ...state,
            error: error.message
          };
        }
      }

      return {
        ...state,
        accumulator:
          state.operator && state.waitingForOperand
            ? state.accumulator
            : input,
        operator: action.value,
        waitingForOperand: true,
        lastOperator: null,
        lastOperand: null
      };
    }

    case "EQUALS": {
      if (state.error) return state;

      let operator = state.operator;
      let a = state.accumulator;
      let b = Number(state.display);

      if (!operator) {
        if (!state.lastOperator) return state;

        operator = state.lastOperator;
        a = Number(state.display);
        b = state.lastOperand;
      }

      if (state.waitingForOperand && state.operator) {
        b = state.accumulator;
      }

      try {
        const result = calculate(a, operator, b);

        if (!Number.isFinite(result)) {
          throw new Error("Invalid calculation");
        }

        return {
          ...state,
          display: String(result),
          accumulator: null,
          operator: null,
          waitingForOperand: true,
          lastOperator: operator,
          lastOperand: b
        };
      } catch (error) {
        return {
          ...state,
          error: error.message
        };
      }
    }

    case "CLEAR":
      return initialState;

    case "BACKSPACE": {
      if (state.waitingForOperand || state.error) return state;

      const next = state.display.slice(0, -1);

      return {
        ...state,
        display: !next || next === "-" ? "0" : next
      };
    }

    default:
      return state;
  }
}

export default function Calculator() {
  const [state, dispatch] = useReducer(
    calculatorReducer,
    initialState
  );

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "x",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "C", "⌫"
  ];

  const handleClick = value => {
    if (/^[0-9.]$/.test(value)) {
      dispatch({ type: "INPUT", value });
    } else if (["+", "-", "x", "/"].includes(value)) {
      dispatch({ type: "OPERATOR", value });
    } else if (value === "=") {
      dispatch({ type: "EQUALS" });
    } else if (value === "C") {
      dispatch({ type: "CLEAR" });
    } else if (value === "⌫") {
      dispatch({ type: "BACKSPACE" });
    }
  };

  return (
    <div className="calculator">
      <div className="display" aria-live="polite">
        {state.error || state.display}
      </div>

      <div className="keypad">
        {buttons.map(button => (
          <button
            key={button}
            type="button"
            className="btn"
            onClick={() => handleClick(button)}
          >
            {button}
          </button>
        ))}
      </div>
    </div>
  );
}

```

This is an educational reducer implementation. A production calculator should also define numeric precision, overflow, formatting, and complete operator semantics.

# **4. Why useReducer instead of multiple useState calls?**

Consider the calculator state:

```javascript
{
  display,
  accumulator,
  operator,
  waitingForOperand,
  lastOperator,
  lastOperand,
  error
}
```

These values are interdependent.

For example, pressing `=` must update:

- Display
- Accumulator
- Operator
- Waiting-for-operand status
- Previous operation information

With multiple `useState` calls, coordinating these transitions can become difficult.

With `useReducer`:

```javascript
dispatch({
  type: "OPERATOR",
  value: "+"
});
```

The reducer centralizes state transitions.

**Senior interview answer:** `useReducer` is useful when state transitions are complex, interdependent, and driven by multiple actions. It provides predictable state transitions and makes the logic easier to test.

# **5. Senior React interview questions**

Here are 10 real-world questions based on this calculator.

1. Why is `useReducer` better than multiple `useState` calls for this calculator?
2. How would you prevent stale state when a user presses multiple calculator buttons quickly?
3. How would you implement keyboard support without registering duplicate event listeners?
4. How would you implement chained calculations such as `10 + 5 × 2`?
5. How would you handle floating-point precision problems such as `0.1 + 0.2`?
6. How would you implement calculation history with undo and redo?
7. How would you prevent the display from overflowing when a user enters a very large number?
8. How would you build a reusable calculator hook that can be shared by multiple calculator components?
9. How would you write unit tests for the reducer without rendering the React component?
10. How would you support scientific calculator operations without making the reducer difficult to maintain?

# **6. Advanced senior-level challenge**

Advanced React architecture

**Scenario: Multi-user shared financial calculator**

Imagine a wealth-management application where financial advisors and customers can work on the same financial calculator.

Requirements:

1. Advisor enters an investment amount.
2. Customer can change the investment duration.
3. Multiple users can edit different calculator fields.
4. Updates synchronize through WebSockets.
5. Users can undo and redo their changes.
6. Network requests may arrive out of order.
7. Two users may edit the same field simultaneously.
8. The application must preserve the latest valid calculation.
9. Users can reconnect after being offline.
10. Old calculations must never overwrite newer calculations.

**Interview question:** How would you design the React state architecture, calculation engine, WebSocket synchronization, conflict resolution, and version control for this shared calculator?

This moves beyond basic React hooks into distributed state management, concurrency, and real-time application architecture.

# **Senior React interview – Answers and architecture**

I'll answer the 10 questions first, then design the multi-user financial calculator as a production-style React + Node.js system.

## **Part 1: Answers to the 10 senior React questions**

### **1. Why is&#x20;**`useReducer`**&#x20;better than multiple&#x20;**`useState`**&#x20;calls?**

A calculator has interdependent state:

- Current display
- Previous operand
- Current operator
- Calculation status
- Error state
- Calculation history

With multiple `useState` calls, related updates can become scattered across event handlers.

With `useReducer`, all state transitions are centralized.

```javascript
const [state, dispatch] = useReducer(
  calculatorReducer,
  initialState
);

dispatch({
  type: "OPERATOR",
  value: "+"
});
```

**Interview answer:** `useReducer` provides predictable state transitions and makes complex business logic easier to test, maintain, and extend.

### **2. How would you prevent stale state when users press multiple buttons quickly?**

Use functional state updates or reducer dispatches.

```javascript
setCount(previous => previous + 1);
setCount(previous => previous + 1);
```

For a calculator:

```javascript
dispatch({ type: "INPUT", value: "1" });
dispatch({ type: "INPUT", value: "2" });
dispatch({ type: "INPUT", value: "3" });
```

React processes reducer actions in order.

Avoid relying on a state variable captured by an old callback when calculating the next state.

**Senior-level point:** A reducer solves local state transition ordering. It does not solve out-of-order WebSocket messages or concurrent edits from different users.

### **3. How would you implement keyboard support without duplicate event listeners?**

Use `useEffect` with cleanup.

```javascript
useEffect(() => {
  const handleKeyDown = event => {
    if (/^[0-9.]$/.test(event.key)) {
      dispatch({
        type: "INPUT",
        value: event.key
      });
    }

    if (["+", "-", "*", "/"].includes(event.key)) {
      dispatch({
        type: "OPERATOR",
        value: event.key === "*" ? "x" : event.key
      });
    }

    if (event.key === "Enter" || event.key === "=") {
      dispatch({ type: "EQUALS" });
    }

    if (event.key === "Escape") {
      dispatch({ type: "CLEAR" });
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, []);
```

In production, also ignore keyboard shortcuts when the user is typing in an input, textarea, or content-editable element.

### **4. How would you implement chained calculations such as&#x20;**`10 + 5 × 2`**?**

First define the expected calculation semantics.

A basic calculator may evaluate sequentially:

\\[ (10+5)\times2=30 \\]

A scientific calculator follows mathematical operator precedence:

\\[ 10+(5\times2)=20 \\]

For mathematical precedence, use an expression parser rather than repeatedly evaluating one operator at a time.

Example expression:

```javascript
const expression = "10 + 5 * 2";
```

A parser can create an abstract syntax tree (AST):

```plaintext

       +
      / \
    10   *
        / \
       5   2

```

Then evaluate the AST using an allowlisted set of operations.

Never execute arbitrary user expressions using `eval()` or `new Function()`.

### **5. How would you handle floating-point precision problems?**

JavaScript uses IEEE 754 floating-point numbers.

For example:

```javascript
console.log(0.1 + 0.2);

// 0.30000000000000004
```

For financial calculations, use integer minor units or a decimal arithmetic library.

Example:

```javascript
const amount1 = 10; // 10 cents
const amount2 = 20; // 20 cents

const result = amount1 + amount2;

// 30 cents
```

For investment calculations involving rates, fractions, and compounding, use an established decimal arithmetic library and define rounding rules explicitly.

**Interview answer:** Never use ordinary binary floating-point arithmetic as the authoritative representation of money.

### **6. How would you implement calculation history with undo and redo?**

Maintain three parts of state:

```javascript
{
  past: [],
  present: currentState,
  future: []
}
```

When a new action occurs:

1. Move the current state into `past`.
2. Calculate the new `present`.
3. Clear `future`.

Undo:

1. Move the latest `past` state into `present`.
2. Move the previous `present` into `future`.

Redo performs the reverse.

This is the basis of the undo/redo pattern.

For collaborative applications, local undo and shared undo are different operations. Shared undo should create a new compensating operation rather than erase another user's committed work.

### **7. How would you prevent display overflow?**

Use both input validation and display formatting.

```javascript
const MAX_INPUT_LENGTH = 16;

function appendDigit(current, digit) {
  if (current.replace(".", "").length >= MAX_INPUT_LENGTH) {
    return current;
  }

  return current === "0" ? digit : current + digit;
}
```

CSS:

```css
.calculator-display {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: right;
}
```

For very large numbers, use scientific notation.

Never silently truncate the underlying calculation value just because the display is too small.

### **8. How would you create a reusable calculator hook?**

Separate the business logic from the presentation.

```javascript
function useCalculator() {
  const [state, dispatch] = useReducer(
    calculatorReducer,
    initialState
  );

  return {
    state,
    input: value =>
      dispatch({ type: "INPUT", value }),
    calculate: () =>
      dispatch({ type: "EQUALS" }),
    clear: () =>
      dispatch({ type: "CLEAR" }),
    setOperator: value =>
      dispatch({ type: "OPERATOR", value })
  };
}
```

Then multiple components can reuse the same logic:

```javascript
function BasicCalculator() {
  const calculator = useCalculator();

  return <div>{calculator.state.display}</div>;
}
```

The hook owns calculator behavior; components own presentation.

### **9. How would you test the reducer without rendering React?**

Test it as a pure JavaScript function.

```javascript
describe("calculatorReducer", () => {
  it("should clear calculator state", () => {
    const state = {
      display: "100",
      accumulator: 100,
      operator: "+",
      waitingForOperand: true,
      lastOperator: null,
      lastOperand: null,
      error: null
    };

    const result = calculatorReducer(state, {
      type: "CLEAR"
    });

    expect(result.display).toBe("0");
    expect(result.accumulator).toBeNull();
    expect(result.operator).toBeNull();
  });
});
```

Also test:

- Decimal input
- Repeated equals
- Division by zero
- Chained operations
- Negative numbers
- Large numbers
- Undo and redo

Use property-based tests for arithmetic invariants where appropriate.

### **10. How would you support scientific operations without making the reducer difficult to maintain?**

Separate the calculation engine from the reducer.

```plaintext

Calculator UI
    |
useCalculator
    |
Calculator Reducer
    |
Calculation Engine
    |
Operation Registry
    |
--------------------------------
| Addition | Subtraction       |
| Multiply | Division          |
| Power    | Square Root       |
| Log      | Trigonometry      |
--------------------------------

```

For example:

```javascript
const operations = {
  ADD: (a, b) => a + b,
  SUBTRACT: (a, b) => a - b,
  MULTIPLY: (a, b) => a * b,
  DIVIDE: (a, b) => {
    if (b === 0) {
      throw new Error("Division by zero");
    }

    return a / b;
  },
  POWER: (a, b) => Math.pow(a, b),
  SQRT: a => {
    if (a < 0) {
      throw new Error("Invalid square root");
    }

    return Math.sqrt(a);
  }
};
```

This keeps the reducer focused on state transitions and the calculation engine focused on mathematical rules.

# **Part 2: Multi-user shared financial calculator architecture**

This is the more challenging part. The key is to treat the calculator as a **collaborative, versioned financial document**, rather than an ordinary React component.

## **1. High-level architecture**

**Advisor – React Application**

Investment amount · Return rate · Calculation UI

**Customer – React Application**

Investment duration · Contribution frequency · Results

WebSocket connection

**Node.js Collaboration Service**

Authentication · Validation · Conflict resolution · Version control

**Calculation Engine**

Deterministic calculations · Validation · Result versioning

**Database + Event Outbox**

Shared document · Field versions · Event history · Calculation results

The backend is the authoritative source of truth. React maintains a local representation for responsive interaction.

## **2. Design the shared calculator state**

Suppose the calculator has these inputs:

```javascript
const calculatorState = {
  calculatorId: "calc-101",

  revision: 20,

  fields: {
    investmentAmount: {
      value: 100000,
      version: 5
    },

    annualReturnRate: {
      value: 8,
      version: 3
    },

    durationYears: {
      value: 10,
      version: 8
    }
  },

  calculation: {
    inputRevision: 20,
    result: 215892.5,
    status: "COMPLETED"
  }
};
```

Notice two important version concepts:

- `revision`: overall document revision.
- `field.version`: individual field revision.

Why maintain both?

Because the advisor and customer might update different fields simultaneously.

For example:

| User     | Field             | New value |
| -------- | ----------------- | --------- |
| Advisor  | Investment amount | 150,000   |
| Customer | Duration          | 15 years  |

These updates can be accepted independently.

But if both users modify `investmentAmount`, the backend must resolve a conflict.

## **3. Design the React state architecture**

I would separate the application into four layers.

```plaintext

SharedCalculator
│
├── CalculatorDocumentStore
│   ├── Confirmed server snapshot
│   ├── Document revision
│   └── Field versions
│
├── PendingOperationsStore
│   ├── Local unsaved changes
│   ├── Operation IDs
│   └── Retry queue
│
├── CalculationEngine
│   ├── Input validation
│   ├── Financial formulas
│   └── Result version
│
└── CollaborationManager
    ├── WebSocket connection
    ├── Message ordering
    ├── Conflict handling
    └── Reconnection

```

For implementation:

- Redux Toolkit or a centralized store can manage collaboration state.
- TanStack Query or RTK Query can manage server snapshots and API operations.
- A WebSocket service handles real-time messages.
- A pure calculation module handles financial calculations.

Avoid putting the entire collaboration system inside one large component or reducer.

## **4. Implement field-level updates**

Suppose the advisor changes the investment amount.

Instead of sending the entire calculator document, send a small operation.

```javascript
{
  operationId: "op-101",

  calculatorId: "calc-101",

  field: "investmentAmount",

  value: 150000,

  expectedFieldVersion: 5,

  clientId: "advisor-tab-1"
}
```

The backend validates:

1. Is the user authenticated?
2. Can this user edit this calculator?
3. Is this field editable by this user?
4. Does the expected field version match?
5. Is the new value valid?

Then it conditionally updates the field and increments its version.

Conceptual database operation:

```javascript
const result = await Calculator.updateOne(
  {
    _id: calculatorId,
    "fields.investmentAmount.version": 5
  },
  {
    $set: {
      "fields.investmentAmount.value": 150000
    },
    $inc: {
      "fields.investmentAmount.version": 1,
      revision: 1
    }
  }
);
```

In production, validate and update the field using a carefully defined schema and a database transaction where required. Persist the collaboration event in the same transaction using an outbox.

If the expected version does not match, return a conflict rather than silently overwriting the newer value.

## **5. Handle simultaneous edits**

Consider this scenario:

**Initial investment amount**

# **₹100,000**

Field version: 5

**Advisor**

# **₹150,000**

Expected version: 5

**Customer**

# **₹200,000**

Expected version: 5

Advisor update accepted

The field becomes ₹150,000, version 6.

Customer update rejected

The customer's expected version 5 is stale. The backend returns the current value and version.

The customer sees a conflict message:

> This investment amount was updated by another user. Your value has not been saved.

Provide options to:

- Accept the latest value.
- Review the difference.
- Explicitly apply their value again against the latest version, if their permissions allow it.

**Why not automatically use the latest request?**

Network arrival order is not necessarily user intent. Silent last-write-wins can overwrite important financial assumptions.

For independent fields, field-level concurrency control allows both updates to succeed.

## **6. WebSocket synchronization and out-of-order messages**

Each committed event should have a server-assigned document revision.

Example:

```javascript
{
  eventId: "event-102",
  calculatorId: "calc-101",

  revision: 22,

  operationId: "op-102",

  field: "durationYears",

  value: 15,

  fieldVersion: 9,

  actorId: "customer-1"
}
```

React maintains the last applied revision.

```javascript
function applyServerEvent(state, event) {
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
    revision: event.revision,
    fields: {
      ...state.fields,
      [event.field]: {
        value: event.value,
        version: event.fieldVersion
      }
    }
  };
}
```

This example assumes a strictly sequential revision stream for one calculator. If a gap is detected, buffer later events and request missing events or a fresh snapshot.

Important rules:

- Ignore duplicate event IDs.
- Ignore already-applied revisions.
- Do not apply messages with missing earlier revisions.
- Fetch a new snapshot when event history cannot be recovered.
- Do not assume WebSocket delivery is exactly once.

## **7. Ensure old calculations never overwrite newer calculations**

This is one of the most important requirements.

Suppose:

1. Investment amount changes to ₹150,000.
2. Calculation A starts.
3. Duration changes to 15 years.
4. Calculation B starts.
5. Calculation B completes first.
6. Calculation A completes later.

Calculation A must not overwrite Calculation B.

Use an input revision.

```javascript
const calculationRequest = {
  calculatorId: "calc-101",
  inputRevision: 22,
  investmentAmount: 150000,
  durationYears: 15,
  annualReturnRate: 8
};
```

When calculation completes, publish the result only if its input revision still matches the current document revision.

```javascript
if (
  result.inputRevision ===
  currentCalculator.revision
) {
  publishResult(result);
} else {
  // Ignore stale result.
}
```

For distributed calculation workers, this check must happen on the backend through an atomic conditional update, not only in React.

Use a unique calculation ID and immutable input snapshot as well.

**Recommended rule:** A calculation result is valid only for the exact input snapshot from which it was generated.

## **8. Implement undo and redo**

This is more complicated in a collaborative environment.

Consider:

1. Advisor changes investment amount to ₹150,000.
2. Customer changes duration to 15 years.
3. Advisor presses Undo.

Should the customer's duration change also be undone?

No.

Undo should reverse the advisor's own operation, not restore an old global snapshot.

Use operation-based undo.

```javascript
{
  operationId: "op-101",
  actorId: "advisor-1",

  field: "investmentAmount",

  oldValue: 100000,
  newValue: 150000,

  resultingFieldVersion: 6
}
```

Undo creates a new operation:

```javascript
{
  type: "UNDO",
  originalOperationId: "op-101",
  field: "investmentAmount",
  value: 100000,
  expectedFieldVersion: 6
}
```

The backend checks whether the field is still at version 6.

If another user has modified it since then, undo becomes a conflict requiring user review.

**Important:** Undo does not delete history. It creates a new auditable operation that compensates for an earlier operation.

## **9. Handle offline users and reconnection**

Suppose the customer goes offline and changes the duration from 10 to 15 years.

Meanwhile, the advisor changes the investment amount.

When the customer reconnects:

1. Fetch the latest server snapshot.
2. Retrieve the customer's pending operations.
3. Compare their expected field versions.
4. Apply operations only when their preconditions remain valid.
5. Surface conflicts where another user changed the same field.
6. Recalculate from the latest accepted document.

Do not blindly upload the customer's old full calculator snapshot.

Store pending operations with:

```javascript
{
  operationId: "offline-op-1",
  field: "durationYears",
  value: 15,
  expectedFieldVersion: 8,
  createdAt: "2026-12-27T10:00:00Z"
}
```

An offline operation is a proposed change, not an authoritative update.

## **10. Backend event and persistence architecture**

I would use the transactional outbox pattern.

When a field update is accepted, one database transaction performs:

1. Update calculator field.
2. Increment field version.
3. Increment document revision.
4. Save the audit/event record.
5. Save an outbox event.

A background publisher sends the outbox event to Kafka or the WebSocket gateway.

```plaintext

React Client
    |
    | PATCH field operation
    v
Node.js Collaboration API
    |
    v
Database Transaction
    |
    |-- Update calculator
    |-- Increment revision
    |-- Save audit event
    |-- Save outbox event
    |
    v
Outbox Publisher
    |
    v
Kafka
    |
    v
WebSocket Gateway
    |
    +------------------+
    |                  |
    v                  v
Advisor Tab        Customer Tab
    |                  |
    +--------+---------+
             |
             v
     Updated calculator
             |
             v
      Calculation Engine

```

Kafka consumers must be idempotent because event delivery can be repeated.

For multiple application instances, use a shared event transport and durable database. An in-memory WebSocket connection registry alone is insufficient.

## **Part 3: Complete concurrency strategy**

| Requirement           | Recommended solution           |
| --------------------- | ------------------------------ |
| Multiple users        | Shared calculator document     |
| Different field edits | Field-level versioning         |
| Same field edits      | Optimistic concurrency control |
| Duplicate operations  | Operation ID / idempotency key |
| Out-of-order messages | Server revision sequencing     |
| Stale calculation     | Input revision validation      |
| Undo/redo             | Compensating operations        |
| Offline editing       | Pending operation queue        |
| Reconnection          | Snapshot + event replay        |
| Audit history         | Immutable operation log        |
| Reliable events       | Transactional outbox           |
| Unauthorized edits    | Backend authorization          |

## **Part 4: Important financial security considerations**

Because this is a wealth-management application:

- Validate every field on the backend.
- Apply role-based and field-level authorization.
- Include tenant and calculator ownership in database queries.
- Define who can change investment assumptions and who can approve them.
- Store the calculation inputs, formula version, rounding rules, and result for auditability.
- Never trust a calculation result supplied by the browser.
- Revalidate permissions when accepting edits and when retrieving results.
- Keep calculation history separate from the current editable document.

For example, a customer might be allowed to edit investment duration but not the advisor-approved expected return assumption.

# **Part 5: What I would say in a senior interview**

> I would design this as a versioned collaborative document with a backend-authoritative state model.
>
> React would maintain a confirmed server snapshot and a separate queue of pending local operations. The Node.js service would validate each operation and use field-level optimistic concurrency control to prevent conflicting updates.
>
> Every committed update would receive a monotonically increasing document revision. WebSocket events would carry that revision, and clients would reject duplicates and detect missing events.
>
> Financial calculations would operate on immutable input snapshots. Each result would include the input revision, and the backend would publish it only if that revision remained current.
>
> Undo and redo would use compensating operations rather than restoring global snapshots. Offline changes would be queued and reconciled against the latest server state after reconnection.
>
> Finally, I would use a transactional outbox for reliable event publication, immutable audit history, and backend authorization for every operation.

**The most important architectural principle:** Never allow an old client update, delayed WebSocket event, or stale calculation to overwrite a newer committed financial document.

# **Part 6: Next advanced challenge**

Principal-level distributed systems

**Scenario: Advisor approval while the customer is editing**

A financial advisor prepares an investment plan with:

- Investment amount: ₹10,00,000
- Expected annual return: 8%
- Duration: 10 years

The advisor clicks **Approve**.

At almost the same time:

1. The customer changes the investment amount to ₹12,00,000.
2. The customer's update reaches the backend.
3. The advisor's approval request is still processing.
4. The WebSocket sends an older calculator snapshot to another tab.
5. The approval service completes using its previously read data.
6. The customer sees an approved plan containing different values from the latest calculator.

**Interview question:** How would you guarantee that an approved investment plan is tied to exactly the values the advisor reviewed, and that no concurrent edit can silently change the approved plan?

Think about immutable approval snapshots, revision checks, atomic state transitions, optimistic concurrency, approval audit records, and post-approval edit restrictions.
