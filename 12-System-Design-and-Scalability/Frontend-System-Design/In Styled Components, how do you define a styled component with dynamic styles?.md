In **Styled Components**, we can define dynamic styles using **props**. We pass values to a styled component and use those values inside a template literal to conditionally change CSS properties.

This is useful when the styling depends on component state, user interaction, themes or application data.

## **1. Basic example – Dynamic button styling**

```javascript
import styled from "styled-components";

const Button = styled.button`
  background-color: ${(props) =>
    props.primary ? "blue" : "gray"};

  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;

function App() {
  return (
    <>
      <Button primary>Submit</Button>
      <Button>Cancel</Button>
    </>
  );
}

export default App;
```

**Explanation:**

- `styled.button` creates a styled button component.
- `props.primary` determines the background color.
- If `primary` is true, the background becomes blue.
- Otherwise, the background becomes gray.

## **2. Dynamic styles using multiple props**

We can pass multiple props to control different CSS properties.

```javascript
import styled from "styled-components";

const Button = styled.button`
  background: ${(props) => props.bgColor || "blue"};

  color: ${(props) => props.textColor || "white"};

  padding: ${(props) => props.size === "large"
    ? "15px 30px"
    : "8px 16px"};

  font-size: ${(props) => props.size === "large"
    ? "18px"
    : "14px"};
`;

function App() {
  return (
    <>
      <Button
        bgColor="green"
        textColor="white"
        size="large"
      >
        Submit
      </Button>

      <Button
        bgColor="gray"
        size="small"
      >
        Cancel
      </Button>
    </>
  );
}
```

## **3. Dynamic styles based on component state**

We can combine React state with Styled Components.

```javascript
import { useState } from "react";
import styled from "styled-components";

const ToggleButton = styled.button`
  background-color: ${(props) =>
    props.active ? "green" : "red"};

  color: white;
  padding: 10px 20px;
`;

function App() {
  const [active, setActive] = useState(false);

  return (
    <ToggleButton
      active={active}
      onClick={() => setActive(!active)}
    >
      {active ? "Active" : "Inactive"}
    </ToggleButton>
  );
}
```

**Explanation:**

- React manages the active state.
- The state is passed as a prop.
- Styled Components updates the button styling based on the prop.

## **4. Dynamic styling using ThemeProvider**

For large React applications, we can use `ThemeProvider` to maintain consistent application-wide styling.

```javascript
import styled, { ThemeProvider } from "styled-components";

const theme = {
  colors: {
    primary: "#2563eb",
    secondary: "#64748b"
  }
};

const Button = styled.button`
  background-color: ${(props) =>
    props.theme.colors.primary};

  color: white;
  padding: 10px 20px;
`;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Button>Submit</Button>
    </ThemeProvider>
  );
}
```

This is particularly useful when implementing light themes, dark themes and enterprise design systems.

## **5. Real-world banking application scenario**

Suppose we are developing a banking dashboard with different transaction statuses.

| Transaction status | Button color |
| ------------------ | ------------ |
| Success            | Green        |
| Pending            | Orange       |
| Failed             | Red          |

We can implement this using dynamic props.

```javascript
import styled from "styled-components";

const Status = styled.span`
  background-color: ${(props) => {
    switch (props.status) {
      case "success":
        return "#16a34a";
      case "pending":
        return "#f59e0b";
      case "failed":
        return "#dc2626";
      default:
        return "#64748b";
    }
  }};

  color: white;
  padding: 5px 12px;
  border-radius: 4px;
`;

function Transaction() {
  return (
    <>
      <Status status="success">Success</Status>
      <Status status="pending">Pending</Status>
      <Status status="failed">Failed</Status>
    </>
  );
}
```

## **6. Senior-level considerations**

In large-scale applications, I would consider:

1. Use theme variables for consistent branding.
2. Define reusable styled components.
3. Avoid creating styled components inside React render functions.
4. Prefer predefined variants instead of generating many unique dynamic styles.
5. Use transient props (such as `$active`) when a styling-only prop should not be forwarded to the underlying DOM element.

Example:

```javascript
const Button = styled.button`
  background: ${(props) =>
    props.$active ? "green" : "gray"};
`;

<Button $active={true}>Submit</Button>
```

The `$active` transient prop is consumed by Styled Components rather than forwarded as a normal DOM attribute.

## **7. Senior-level interview answer**

"In Styled Components, I define dynamic styles using props inside template literals.

For example, I can pass a primary prop to a button component and conditionally change its background color, font size or padding.

I can also combine React state with styled component props to dynamically update the UI based on user interactions.

For larger applications, I prefer using ThemeProvider for centralized theme management and predefined component variants for consistency.

I also use transient props when styling-only properties should not be passed to the DOM.

This approach helps create reusable, maintainable and theme-driven React components."

**Key interview point:** Styled Components supports dynamic styling through props, React state and ThemeProvider.
