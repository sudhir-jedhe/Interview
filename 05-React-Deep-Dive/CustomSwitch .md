***CustomSwitch .md***

import React, { useState, useRef, useEffect, Children } from '<https://esm.sh/react@18.2.0>'
import ReactDOM from '<https://esm.sh/react-dom@18.2.0>'

// The default case is compulsory for each switch component and the cases can be a primitive value or a function, if it is a function then we will have to evaluate the returned response from the function.

// The JSX elements are converted to a function using babel, and each child is passed a nested object, thus we can access the children and get its name and properties.

// Based on the name, we can check if it is a CustomCase or DefaultCase. If it is DefaultCase we can store it in a variable.

// For the CustomCase children we perform equality checks if they pass, then we will store them in an array.

// Ultimately if the cases are there then we will return them else return the default case.

```js
const CustomSwitch = ({ children, value }) => {
  const cases = [];
  const defaults = [];
  Children.forEach(children, (e) => {
    if (e.type.name === "CustomCase") {
      if (typeof e.props.value === "function") {
        if (e.props.value(value)) {
          cases.push(e);
        }
      } else if (value === e.props.value) {
        cases.push(e);
      }
    } else if (e.type.name === "DefaultCase") {
      defaults.push(e);
    }
  });

  if (cases.length > 0) {
    return cases;
  } else {
    return defaults;
  }
};

const CustomCase = ({ children }) => {
  return <>{children}</>;
};

const DefaultCase = ({ children }) => {
  return <>{children}</>;
};

const App = () => {
  return (
    <>
      <CustomSwitch value="1000">
        <CustomCase value={(e) => e < 10}>
          <div>Hello 20</div>
        </CustomCase>
        <CustomCase value="20">Hello 20</CustomCase>
        <CustomCase value="30">Hello 30</CustomCase>
        <CustomCase value="10">
          <div>Hello 10</div>
        </CustomCase>
        <DefaultCase>Hello 40</DefaultCase>
      </CustomSwitch>
    </>
  );
};

ReactDOM.render(<App />, document.getElementById("root"));
```

# **Custom Switch Component in React — code review**

Your implementation is trying to recreate JavaScript's `switch-case-default` behavior using React compound components.

The overall idea is useful for understanding **compound components,&#x20;**`React.Children`**, JSX element inspection, and conditional rendering**.

However, your current implementation has some important issues that should be corrected before using it in a production application.

## **1. How your implementation works**

You have three components:

- `CustomSwitch`: Evaluates the conditions and selects matching cases.
- `CustomCase`: Represents an individual condition.
- `DefaultCase`: Represents the fallback UI.

The intended execution flow is:

**CustomSwitch receives&#x20;**`value`**&#x20;and children**

**Iterate through children using&#x20;**`Children.forEach()`

**CustomCase**

Evaluate condition

**DefaultCase**

Store fallback

**Return matching cases, otherwise return default**

## **2. Issues in the current implementation**

| Issue               | Explanation                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| `e.type.name`       | Fragile component identification. It can break with minification, wrappers, or anonymous components. |
| No validation       | A string, number, or other invalid child can cause `e.type.name` to throw.                           |
| Multiple matches    | Your implementation renders all matching cases instead of only the first match.                      |
| Function comparison | Your predicate receives the value, but your example compares a string with a number.                 |
| No required default | The code allows zero or multiple default cases.                                                      |
| Unnecessary imports | `useState`, `useRef`, `useEffect`, and `ReactDOM` are not needed for this implementation.            |

**Important bug in your example:**

```javascript
<CustomSwitch value="1000">
  <CustomCase value={(e) => e < 10}>
    <div>Hello 20</div>
  </CustomCase>
</CustomSwitch>
```

Here, `value` is the string `"1000"`. JavaScript converts it to a number for the relational comparison, so `"1000" < 10` is false.

The predicate therefore does not match.

## **3. Recommended implementation**

Use component identity instead of checking `e.type.name`.

```javascript
import React, { Children, isValidElement } from "react";

const CustomCase = ({ children }) => {
  return <>{children}</>;
};

const DefaultCase = ({ children }) => {
  return <>{children}</>;
};

const CustomSwitch = ({ children, value }) => {
  const cases = [];
  let defaultCase = null;

  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;

    if (child.type === CustomCase) {
      cases.push(child);
    } else if (child.type === DefaultCase) {
      if (defaultCase !== null) {
        throw new Error("Only one DefaultCase is allowed.");
      }

      defaultCase = child;
    }
  });

  const matchedCase = cases.find((item) => {
    const condition = item.props.value;

    if (typeof condition === "function") {
      return condition(value);
    }

    return value === condition;
  });

  if (matchedCase) {
    return matchedCase;
  }

  if (defaultCase) {
    return defaultCase;
  }

  return null;
};

export { CustomSwitch, CustomCase, DefaultCase };
```

### **Usage**

```javascript
import {
  CustomSwitch,
  CustomCase,
  DefaultCase,
} from "./CustomSwitch";

function App() {
  const amount = 1000;

  return (
    <CustomSwitch value={amount}>
      <CustomCase value={(value) => value < 100}>
        <div>Low amount</div>
      </CustomCase>

      <CustomCase value={(value) => value >= 100 && value < 1000}>
        <div>Medium amount</div>
      </CustomCase>

      <CustomCase value={(value) => value >= 1000}>
        <div>High amount</div>
      </CustomCase>

      <DefaultCase>
        <div>Default amount</div>
      </DefaultCase>
    </CustomSwitch>
  );
}

export default App;
```

Result

**High amount**

### **Why this implementation is better**

1. `isValidElement()` protects against invalid children.
2. `child.type === CustomCase` identifies the actual component instead of relying on its function name.
3. `find()` returns only the first matching case.
4. Strict equality (`===`) is used for primitive comparisons.
5. Only one default case is permitted.
6. No unnecessary React state or effects are needed.

**One limitation:** This implementation examines direct children. If you put cases inside a React Fragment, `Children.forEach()` does not recursively inspect the Fragment's contents.

## **4. Senior-level interview questions**

Here are 10 practical questions based on this implementation.

1. Why is `child.type === CustomCase` safer than `child.type.name === "CustomCase"`?
2. What is the difference between `React.Children.map()` and `React.Children.forEach()`?
3. Why does `React.Children.forEach()` not recursively traverse React Fragments?
4. How would you support nested `CustomCase` components inside Fragments?
5. How would you implement priority-based matching when multiple conditions match?
6. How would you support `AND`, `OR`, and multiple conditions?
7. How would you implement a TypeScript version with generic value types?
8. How would you support asynchronous conditions?
9. How would you optimize this component if it has 100 or more cases?
10. When would you prefer ordinary conditional rendering over a CustomSwitch compound component?

## **5. Important interview concepts**

| Concept             | What it demonstrates                   |
| ------------------- | -------------------------------------- |
| Compound components | Multiple components working together   |
| `React.Children`    | Inspecting and iterating over children |
| `isValidElement`    | Validating React elements              |
| `element.type`      | Identifying component types            |
| `element.props`     | Accessing JSX properties               |
| `find()`            | Returning the first matching condition |
| Strict equality     | Predictable value comparison           |

**Senior-level takeaway:** This is a good example of a compound component API. However, for simple conditional rendering, ordinary JavaScript `switch`, `if/else`, or a lookup object is usually easier to maintain. Use a CustomSwitch when its declarative JSX API provides meaningful value.

# **Custom Switch in React: 10 senior-level interview answers**

These questions test React element inspection, compound components, conditional rendering, TypeScript generics, asynchronous logic, and performance.

## **1. Why is&#x20;**`child.type === CustomCase`**&#x20;safer than&#x20;**`child.type.name === "CustomCase"`**?**

Both approaches try to identify a React component, but they are not equally reliable.

**Name-based identification:**

```javascript
if (child.type.name === "CustomCase") {
  // Process case
}
```

Problems:

- Function names can change during minification.
- Anonymous components may not have a useful name.
- Higher-order components can wrap the original component.
- Renaming the component can silently break the logic.

**Reference-based identification:**

```javascript
if (child.type === CustomCase) {
  // Process case
}
```

This compares the actual component reference.

Example:

```javascript
const CustomCase = ({ children }) => children;

const AnotherCase = ({ children }) => children;

console.log(CustomCase === AnotherCase); // false
```

Even if both components have similar names, their references are different.

**Important limitation:** If `CustomCase` is wrapped in `React.memo()` or `React.forwardRef()`, its element type may no longer equal the original component reference. You need to account for the wrapper or use a different registration mechanism.

**Interview answer:** Reference equality is safer because it identifies the actual component rather than relying on a name that can change during build transformations.

## **2. What is the difference between&#x20;**`React.Children.map()`**&#x20;and&#x20;**`React.Children.forEach()`**?**

Both methods iterate over React children, but their return values are different.

| Feature                              | `Children.map()` | `Children.forEach()` |
| ------------------------------------ | ---------------- | -------------------- |
| Iterates children                    | Yes              | Yes                  |
| Returns transformed array            | Yes              | No                   |
| Supports returning modified elements | Yes              | No                   |
| Useful for collecting information    | Yes              | Yes                  |
| Useful for transforming children     | Yes              | No                   |

**Example using&#x20;**`map()`**:**

```javascript
const result = React.Children.map(children, (child) => {
  return React.cloneElement(child, {
    disabled: true,
  });
});
```

Here, each child receives an additional prop.

**Example using&#x20;**`forEach()`**:**

```javascript
const cases = [];

React.Children.forEach(children, (child) => {
  if (React.isValidElement(child)) {
    cases.push(child);
  }
});
```

Here, we collect matching elements without creating a transformed array.

**When to use which?**

- `map()`: When you need to transform or return modified children.
- `forEach()`: When you need to inspect children, validate them, or collect data.

**Interview answer:** `map()` returns a new array based on the callback results, whereas `forEach()` executes the callback for each child and returns nothing useful.

## **3. Why does&#x20;**`React.Children.forEach()`**&#x20;not recursively traverse React Fragments?**

React treats a Fragment as a single React element in the children collection.

Consider:

```javascript
<CustomSwitch value={10}>
  <>
    <CustomCase value={10}>
      Hello
    </CustomCase>
  </>
</CustomSwitch>
```

At the top level, `Children.forEach()` sees the Fragment element, not the `CustomCase` inside it.

This is because React's Children traversal does not recursively traverse through React elements.

**Demonstration:**

```javascript
React.Children.forEach(children, (child) => {
  console.log(child.type);
});
```

For the example above, the callback receives the Fragment element.

**Interview answer:** React's Children utilities traverse the children structure but do not recursively inspect the rendered contents of React elements or Fragments. If recursive inspection is required, we must implement it ourselves.

## **4. How would you support nested&#x20;**`CustomCase`**&#x20;components inside Fragments?**

We can recursively inspect React elements and their children.

The important point is to identify Fragments and recursively inspect their contents.

**Implementation:**

```javascript
import React, { Children, Fragment, isValidElement } from "react";

function flattenCases(children) {
  const result = [];

  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;

    if (child.type === Fragment) {
      result.push(...flattenCases(child.props.children));
    } else {
      result.push(child);
    }
  });

  return result;
}
```

Use it inside `CustomSwitch`:

```javascript
function CustomSwitch({ children, value }) {
  const elements = flattenCases(children);

  const cases = elements.filter(
    (child) => child.type === CustomCase
  );

  const defaultCase = elements.find(
    (child) => child.type === DefaultCase
  );

  const matchedCase = cases.find((item) => {
    const condition = item.props.value;

    return typeof condition === "function"
      ? condition(value)
      : condition === value;
  });

  return matchedCase || defaultCase || null;
}
```

**Usage:**

```javascript
<CustomSwitch value={20}>
  <>
    <CustomCase value={10}>
      Ten
    </CustomCase>

    <CustomCase value={20}>
      Twenty
    </CustomCase>
  </>

  <DefaultCase>
    Default
  </DefaultCase>
</CustomSwitch>
```

Result

&#x20;Twenty

**Senior-level consideration:**

This approach supports nested Fragments, but it does not automatically inspect the rendered output of arbitrary components.

For example:

```javascript
function CaseGroup() {
  return (
    <>
      <CustomCase value={20}>Twenty</CustomCase>
    </>
  );
}
```

`CustomSwitch` cannot discover the `CustomCase` returned by `CaseGroup` just by inspecting its element. React elements are descriptions of components, not their rendered output.

**Interview answer:** I would recursively traverse Fragments, but I would not try to inspect the rendered output of arbitrary child components.

## **5. How would you implement priority-based matching when multiple conditions match?**

There are two common approaches:

1. First matching case wins.
2. Highest-priority matching case wins.

For priority-based matching, add a `priority` prop.

**Implementation:**

```javascript
function CustomSwitch({ children, value }) {
  const cases = [];

  let defaultCase = null;

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;

    if (child.type === CustomCase) {
      cases.push(child);
    }

    if (child.type === DefaultCase) {
      defaultCase = child;
    }
  });

  const matchedCase = cases
    .filter((item) => {
      const condition = item.props.value;

      return typeof condition === "function"
        ? condition(value)
        : condition === value;
    })
    .sort(
      (a, b) =>
        (b.props.priority ?? 0) -
        (a.props.priority ?? 0)
    )[0];

  return matchedCase || defaultCase || null;
}
```

**Usage:**

```javascript
<CustomSwitch value={100}>
  <CustomCase
    value={(value) => value > 50}
    priority={1}
  >
    Normal
  </CustomCase>

  <CustomCase
    value={(value) => value > 80}
    priority={10}
  >
    High priority
  </CustomCase>

  <DefaultCase>
    Default
  </DefaultCase>
</CustomSwitch>
```

Result

&#x20;High priority

**Important:** Sorting has a cost of \\(O(n\log n)\\). If you only need the highest-priority match, a single loop can find it in \\(O(n)\\).

**Optimized approach:**

```javascript
let bestMatch = null;
let bestPriority = -Infinity;

for (const item of cases) {
  const condition = item.props.value;

  const matches =
    typeof condition === "function"
      ? condition(value)
      : condition === value;

  const priority = item.props.priority ?? 0;

  if (matches && priority > bestPriority) {
    bestMatch = item;
    bestPriority = priority;
  }
}
```

**Interview answer:** I would assign a priority to each case and select the highest-priority matching condition. For performance, I would use a single-pass algorithm instead of sorting all matching cases.

## **6. How would you support&#x20;**`AND`**,&#x20;**`OR`**, and multiple conditions?**

We can extend `CustomCase` to accept multiple conditions and a logical operator.

For example:

- `AND`: Every condition must match.
- `OR`: At least one condition must match.

**Implementation:**

```javascript
function evaluateCondition(condition, value) {
  if (typeof condition === "function") {
    return condition(value);
  }

  return condition === value;
}

function CustomSwitch({ children, value }) {
  let defaultCase = null;
  let matchedCase = null;

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;

    if (child.type === DefaultCase) {
      defaultCase = child;
      return;
    }

    if (child.type !== CustomCase || matchedCase) {
      return;
    }

    const {
      value: conditions,
      operator = "AND",
    } = child.props;

    const list = Array.isArray(conditions)
      ? conditions
      : [conditions];

    const results = list.map((condition) =>
      evaluateCondition(condition, value)
    );

    const matches =
      operator === "OR"
        ? results.some(Boolean)
        : results.every(Boolean);

    if (matches) {
      matchedCase = child;
    }
  });

  return matchedCase || defaultCase || null;
}
```

**Usage:**

```javascript
<CustomSwitch value={100}>
  <CustomCase
    operator="AND"
    value={[
      (value) => value >= 50,
      (value) => value <= 150,
    ]}
  >
    Amount is between 50 and 150
  </CustomCase>

  <CustomCase
    operator="OR"
    value={[
      (value) => value === 200,
      (value) => value === 300,
    ]}
  >
    Amount is 200 or 300
  </CustomCase>

  <DefaultCase>
    No matching condition
  </DefaultCase>
</CustomSwitch>
```

**Result:** Amount is between 50 and 150.

**Senior-level consideration:** For more complex business rules, I would introduce a dedicated condition configuration or rule engine rather than adding too many props to a compound component.

For example, nested logical conditions can be represented as:

```javascript
const rule = {
  AND: [
    { field: "amount", operator: "greaterThan", value: 50 },
    {
      OR: [
        { field: "status", operator: "equals", value: "active" },
        { field: "status", operator: "equals", value: "pending" },
      ],
    },
  ],
};
```

This is easier to serialize, validate, test, and maintain than arbitrary nested JSX conditions.

## **7. How would you implement a TypeScript version with generic value types?**

Generics allow the component to work with different value types while preserving type safety.

For example:

- `number` for transaction amounts.
- `string` for status values.
- Custom interfaces for user permissions or business objects.

**Implementation:**

```typescript
import React, { Children, isValidElement } from "react";

type Condition<T> =
  | T
  | ((value: T) => boolean);

type CustomCaseProps<T> = {
  value: Condition<T>;
  priority?: number;
  children: React.ReactNode;
};

type DefaultCaseProps = {
  children: React.ReactNode;
};

type CustomSwitchProps<T> = {
  value: T;
  children: React.ReactNode;
};

function CustomCase<T>({
  children,
}: CustomCaseProps<T>) {
  return <>{children}</>;
}

function DefaultCase({
  children,
}: DefaultCaseProps) {
  return <>{children}</>;
}

function CustomSwitch<T>({
  value,
  children,
}: CustomSwitchProps<T>) {
  const cases: React.ReactElement<CustomCaseProps<T>>[] = [];

  let defaultCase: React.ReactElement<DefaultCaseProps> | null =
    null;

  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;

    if (child.type === CustomCase) {
      cases.push(
        child as React.ReactElement<CustomCaseProps<T>>
      );
    }

    if (child.type === DefaultCase) {
      defaultCase = child as React.ReactElement<DefaultCaseProps>;
    }
  });

  const matchedCase = cases
    .filter((item) => {
      const condition = item.props.value;

      return typeof condition === "function"
        ? condition(value)
        : condition === value;
    })
    .sort(
      (a, b) =>
        (b.props.priority ?? 0) -
        (a.props.priority ?? 0)
    )[0];

  return matchedCase || defaultCase || null;
}

export { CustomSwitch, CustomCase, DefaultCase };
```

**Usage with a number:**

```typescript
<CustomSwitch<number> value={100}>
  <CustomCase<number> value={(amount) => amount > 50}>
    High amount
  </CustomCase>

  <DefaultCase>
    Low amount
  </DefaultCase>
</CustomSwitch>
```

**Usage with a string:**

```typescript
<CustomSwitch<string> value="success">
  <CustomCase<string> value="success">
    Transaction successful
  </CustomCase>

  <DefaultCase>
    Transaction failed
  </DefaultCase>
</CustomSwitch>
```

**Important TypeScript limitation:** React's generic JSX children are not automatically guaranteed to use the same generic type as the parent. The casts above are necessary because React's element inspection API does not preserve all the relationships between parent and child generic types.

For a production library, I would also validate child types and default-case uniqueness at runtime.

**Interview answer:** I would use generics to make the switch reusable across different data types, and use a union type to support both direct values and predicate functions.

## **8. How would you support asynchronous conditions?**

This is an important distinction: **React rendering should remain synchronous and pure.**

Suppose a condition requires checking a server permission:

```javascript
<CustomCase
  value={async (user) => {
    return await checkPermission(user);
  }}
>
  Admin content
</CustomCase>
```

The previous synchronous implementation will not work because an async function returns a Promise, and a Promise is truthy even when it eventually resolves to `false`.

Do not simply call `await` inside the render logic.

Instead, evaluate asynchronous conditions in an effect and store the result in state.

**Example:**

```typescript
import { useEffect, useState } from "react";

type AsyncCondition<T> = (
  value: T,
  signal: AbortSignal
) => Promise<boolean>;

function useAsyncCondition<T>(
  value: T,
  condition: AsyncCondition<T>
) {
  const [result, setResult] = useState({
    loading: true,
    matches: false,
    error: null as Error | null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function evaluate() {
      setResult({
        loading: true,
        matches: false,
        error: null,
      });

      try {
        const matches = await condition(
          value,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setResult({
            loading: false,
            matches,
            error: null,
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({
            loading: false,
            matches: false,
            error: error as Error,
          });
        }
      }
    }

    evaluate();

    return () => controller.abort();
  }, [value, condition]);

  return result;
}
```

**Usage:**

```typescript
function PermissionComponent({ userId }) {
  const condition = useCallback(async (id, signal) => {
    const response = await fetch(
      `/api/permissions/${id}`,
      { signal }
    );

    if (!response.ok) {
      throw new Error("Permission request failed");
    }

    const data = await response.json();

    return data.isAdmin;
  }, []);

  const result = useAsyncCondition(userId, condition);

  if (result.loading) return <p>Checking permission...</p>;

  if (result.error) return <p>Unable to check permission.</p>;

  return result.matches
    ? <p>Admin content</p>
    : <p>Access denied</p>;
}
```

The `useCallback` keeps the condition function reference stable, avoiding unnecessary effect executions.

**Production considerations:**

- Cancel outdated requests.
- Handle API failures.
- Avoid stale results.
- Cache permission results where appropriate.
- Enforce authorization on the backend.

**Interview answer:** I would not execute asynchronous conditions directly during rendering. I would evaluate them using `useEffect` or a data-fetching library, manage loading and error states, and cancel stale requests.

## **9. How would you optimize this component if it has 100 or more cases?**

Imagine a financial application with 100 transaction rules.

Every time the `value` changes, the component may evaluate all 100 conditions.

I would consider these optimizations.

**A. Use&#x20;**`useMemo`**&#x20;for case evaluation**

```javascript
const matchedCase = useMemo(() => {
  return cases.find((item) => {
    const condition = item.props.value;

    return typeof condition === "function"
      ? condition(value)
      : condition === value;
  });
}, [cases, value]);
```

Note: `cases` must have a stable reference for this memoization to be effective. Rebuilding the array on every render defeats much of the benefit.

**B. Use a Map for direct value matching**

When conditions are simple primitive values, a lookup object or Map is more efficient than checking every case.

```javascript
const caseMap = new Map([
  ["success", "Success component"],
  ["failed", "Failure component"],
  ["pending", "Pending component"],
]);

const result = caseMap.get(status) ?? "Default component";
```

- Map lookup: average \\(O(1)\\).
- Sequential condition evaluation: \\(O(n)\\).

**C. Separate direct matches from predicate matches**

```javascript
const directCases = new Map();
const predicateCases = [];

cases.forEach((item) => {
  const condition = item.props.value;

  if (typeof condition === "function") {
    predicateCases.push(item);
  } else {
    directCases.set(condition, item);
  }
});

const matched =
  directCases.get(value) ??
  predicateCases.find((item) => item.props.value(value));
```

This provides fast lookup for direct values while preserving predicate flexibility.

**D. Avoid unnecessary rendering**

- Use stable component references.
- Avoid creating new predicate functions on every render when practical.
- Keep expensive condition calculations outside the render path.
- Use `React.memo` when profiling shows that memoization is beneficial.
- Avoid unnecessary Context updates.

**Interview answer:** For 100 or more cases, I would separate direct-value lookups from predicate-based conditions, use Map for direct matches, and optimize rendering only where profiling identifies a bottleneck.

## **10. When would you prefer ordinary conditional rendering over a CustomSwitch compound component?**

This depends on complexity and maintainability.

| Scenario                           | Preferred approach       |
| ---------------------------------- | ------------------------ |
| Two or three simple conditions     | `if/else`                |
| Multiple fixed status values       | JavaScript `switch`      |
| Simple status-to-component mapping | Lookup object or Map     |
| Complex declarative JSX conditions | CustomSwitch             |
| Reusable conditional UI API        | Compound component       |
| Complex business rules             | Dedicated rule evaluator |

**Example 1: Ordinary conditional rendering**

```javascript
function Status({ status }) {
  if (status === "success") {
    return <p>Success</p>;
  }

  if (status === "failed") {
    return <p>Failed</p>;
  }

  return <p>Pending</p>;
}
```

This is simple and easy to maintain.

**Example 2: JavaScript switch**

```javascript
function Status({ status }) {
  switch (status) {
    case "success":
      return <p>Success</p>;

    case "failed":
      return <p>Failed</p>;

    default:
      return <p>Pending</p>;
  }
}
```

**Example 3: Lookup object**

```javascript
const statusComponents = {
  success: <p>Success</p>,
  failed: <p>Failed</p>,
  pending: <p>Pending</p>,
};

function Status({ status }) {
  return statusComponents[status] ?? <p>Unknown</p>;
}
```

**When CustomSwitch is useful:**

```javascript
<CustomSwitch value={transaction}>
  <CustomCase value={(item) => item.amount > 100000}>
    <HighValueTransaction />
  </CustomCase>

  <CustomCase value={(item) => item.status === "failed"}>
    <FailedTransaction />
  </CustomCase>

  <DefaultCase>
    <NormalTransaction />
  </DefaultCase>
</CustomSwitch>
```

It can make complex JSX conditions more declarative, although a dedicated rule evaluator may be preferable as business rules grow.

**Interview answer:** I prefer ordinary conditional rendering for simple logic because it is easier to understand and maintain. I use compound components when they provide a meaningful reusable API and improve readability.

## **Final interview revision**

| #   | Topic                            | Main concept                     |
| --- | -------------------------------- | -------------------------------- |
| 1   | Component identification         | Reference equality               |
| 2   | Children map vs forEach          | Transform vs iterate             |
| 3   | Fragment traversal               | React element structure          |
| 4   | Nested cases                     | Recursive traversal              |
| 5   | Priority matching                | Sorting or single-pass selection |
| 6   | AND / OR                         | Logical condition evaluation     |
| 7   | TypeScript                       | Generics and union types         |
| 8   | Async conditions                 | Effects and cancellation         |
| 9   | 100+ cases                       | Map, memoization, profiling      |
| 10  | CustomSwitch vs normal rendering | API design and maintainability   |

### **Three important corrections to remember**

1. **React Children utilities do not render or recursively inspect arbitrary components.** They inspect the element structure provided to them.
2. **Never treat a Promise as a boolean condition.** Async logic belongs in an effect or data-fetching layer, not directly in render-time condition evaluation.
3. **Memoization is not automatically an optimization.** Use it when it avoids measurable unnecessary work.

For your senior React interview preparation, the most important concepts in this example are compound components, React element identity, recursive Fragment traversal, and keeping rendering pure.
