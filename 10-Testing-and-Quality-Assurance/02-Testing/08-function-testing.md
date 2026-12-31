Good question. You're asking about **UI Design Testing and Component-Level Testing** — not just whether a button works functionally, but whether an individual button looks correct in the browser.

For a senior React developer, I would explain this using three testing layers:

1. **Visual/Design testing:** Does the button look like the approved Figma design?
2. **Component testing:** Does the individual button render correctly in isolation?
3. **Browser interaction testing:** Does it behave correctly when clicked, hovered, focused, disabled, or used on different screen sizes?

Let's use a banking dashboard button as an example.

## **1. What exactly do we test on an individual button?**

**Fund Transfer button – UI test checklist**

**Transfer Now**

Default state

**Transfer Now**

Disabled state

**Transfer Now**

Hover state

**Transfer Now**

Keyboard focus state

Test the following:

- Width, height, padding and border radius.
- Background color, text color and font.
- Hover, focus, active and disabled states.
- Click behavior and loading state.
- Responsive appearance.
- Accessibility: keyboard navigation and accessible name.

## **2. How do you test a button as an individual React component?**

First, create a reusable button component.

### **Step 1: Create a reusable Button component**

`Button.jsx`

```javascript
export default function Button({
  children,
  disabled = false,
  loading = false,
  onClick
}) {
  return (
    <button
      className="primary-button"
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? "Processing..." : children}
    </button>
  );
}
```

`Button.css`

```css
.primary-button {
  background: #2563eb;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  min-height: 44px;
}

.primary-button:hover:not(:disabled) {
  background: #1d4ed8;
}

.primary-button:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}

.primary-button:disabled {
  background: #93c5fd;
  cursor: not-allowed;
}
```

### **Step 2: Test the component independently**

`Button.test.jsx`

```javascript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import Button from "./Button";

describe("Button component", () => {
  it("renders button text", () => {
    render(<Button>Transfer Now</Button>);

    expect(
      screen.getByRole("button", {
        name: "Transfer Now"
      })
    ).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button onClick={handleClick}>
        Transfer Now
      </Button>
    );

    await user.click(
      screen.getByRole("button", {
        name: "Transfer Now"
      })
    );

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("should be disabled when disabled prop is true", () => {
    render(
      <Button disabled>
        Transfer Now
      </Button>
    );

    expect(
      screen.getByRole("button")
    ).toBeDisabled();
  });

  it("should show processing state", () => {
    render(
      <Button loading>
        Transfer Now
      </Button>
    );

    expect(
      screen.getByRole("button", {
        name: "Processing..."
      })
    ).toBeDisabled();
  });
});
```

Run:

```bash
npm run test
```

**What did we test here?**

| Test          | Expected result               |
| ------------- | ----------------------------- |
| Rendering     | Button text is displayed      |
| Click         | Callback executes             |
| Disabled      | Button cannot be clicked      |
| Loading       | Processing text is displayed  |
| Accessibility | Button has an accessible name |

Notice that these are component-level tests. They verify the button's behavior and DOM output, but they do not prove that its pixels match Figma.

## **3. How do you test the actual design in the browser?**

This is where **Storybook and Visual Regression Testing** become important.

### **A. Storybook – Isolate individual components**

[Building a Component Library with React, Typescript, and Storybook: A Comprehensive Guide | by Ashish Kachhadiya | Simform Engineering | Medium](https://images.openai.com/static-rsc-4/nDbUXxxRsxuJoy6KKGmiykXpXQoAGw4eM4NtHKxXhiRymG3rS-XLBzsWIzStJubAge5EDkL4h-SlQXr_Qha-4K2uTRvNejGerK-qS81645SyRut0HekHRWMPRtAipQu2s_0F3w3ZAE0hjO3pNcHfj0xqZjZwNI0VLzgSYND7qL8?purpose=inline)

[medium.com](https://medium.com/simform-engineering/building-a-component-library-with-react-typescript-and-storybook-a-comprehensive-guide-ba189accdaf5?utm_source=chatgpt.com)

Storybook allows you to render your Button component separately from the complete application.

For example, create different stories:

`Button.stories.jsx`

```javascript
import Button from "./Button";

export default {
  title: "Components/Button",
  component: Button
};

export const Default = {
  args: {
    children: "Transfer Now"
  }
};

export const Disabled = {
  args: {
    children: "Transfer Now",
    disabled: true
  }
};

export const Loading = {
  args: {
    children: "Transfer Now",
    loading: true
  }
};
```

Now you can open Storybook in the browser and independently inspect:

- Default button.
- Disabled button.
- Loading button.
- Different sizes and variants.
- Hover and focus states.

You don't need to navigate through the entire banking application to test one button.

### **B. Visual regression testing – Compare screenshots**

[Setting Up Chromatic | Building Design Systems in Storybook | Steve Kinney](https://images.openai.com/static-rsc-4/lNPKo7tRn_qrf8EtPsTam7eeks_wcQDpnp72SCkf8zsy3tr5bpYRLlPKlJtcbdYiwzdMprFw020GaQgwhzv2V5mjU9_JjDL8eic7lhrtr1po0vLLWGIASSKKKMpsDwg9YZTi9HLzKrWd1CkMq-NHk8GJYDMCuZS8kEYsEM2As6Q?purpose=inline)

[stevekinney.com](https://stevekinney.com/courses/storybook/visual-tests?utm_source=chatgpt.com)

Tools you can use:

- **Chromatic** – Visual regression testing for Storybook.
- **Percy** – Screenshot-based visual testing.
- **Playwright** – Browser screenshots and automated UI comparisons.

Typical process:

1. Developer creates the button component.
2. Open the component in Storybook.
3. Capture its baseline screenshot.
4. Designer approves the appearance against Figma.
5. A later code change generates a new screenshot.
6. Compare old and new screenshots.
7. Review any visual differences and approve or reject them.

This detects unintended changes in padding, colors, typography, dimensions and alignment.

## **4. How do you test the button directly in a real browser?**

Use **Playwright** to launch a real browser and test the rendered component.

Install:

```bash
npm install -D @playwright/test
npx playwright install
```

Example browser test:

`button.spec.js`

```javascript
import { test, expect } from "@playwright/test";

test("Transfer button UI testing", async ({ page }) => {
  await page.goto("http://localhost:5173");

  const button = page.getByRole("button", {
    name: "Transfer Now"
  });

  // Verify visibility
  await expect(button).toBeVisible();

  // Verify enabled state
  await expect(button).toBeEnabled();

  // Verify dimensions
  const dimensions = await button.boundingBox();

  expect(dimensions.width).toBeGreaterThan(100);
  expect(dimensions.height).toBeGreaterThan(40);

  // Verify CSS styles
  await expect(button).toHaveCSS(
    "background-color",
    "rgb(37, 99, 235)"
  );

  // Verify click
  await button.click();

  // Verify resulting UI
  await expect(
    page.getByText("Transfer initiated")
  ).toBeVisible();
});
```

You can also capture a screenshot:

```javascript
await expect(button).toHaveScreenshot(
  "transfer-button.png"
);
```

The first approved screenshot becomes the baseline. Subsequent test runs compare against it.

For reliable screenshot tests, use the same browser, viewport, fonts and test data. Avoid animations and other dynamic content.

## **5. How do you compare the React component with Figma design?**

Suppose your designer provides a Figma specification:

| Property      | Figma specification |
| ------------- | ------------------- |
| Width         | 160px               |
| Height        | 44px                |
| Background    | #2563EB             |
| Text color    | #FFFFFF             |
| Border radius | 6px                 |
| Font size     | 16px                |
| Font weight   | 600                 |

You can verify the rendered CSS in Playwright:

```javascript
await expect(button).toHaveCSS(
  "background-color",
  "rgb(37, 99, 235)"
);

await expect(button).toHaveCSS(
  "border-radius",
  "6px"
);

await expect(button).toHaveCSS(
  "font-size",
  "16px"
);

await expect(button).toHaveCSS(
  "font-weight",
  "600"
);
```

You can also inspect these properties manually using Chrome DevTools:

1. Open the application in Chrome.
2. Right-click the button and select Inspect.
3. Open the Computed styles panel.
4. Check width, height, padding, font, colors and border radius.
5. Compare them against the approved Figma design.

## **6. Which tool should you use for which type of testing?**

| Testing requirement                  | Recommended tool                  |
| ------------------------------------ | --------------------------------- |
| Test individual button behavior      | Vitest + RTL                      |
| Test component in isolation          | Storybook                         |
| Verify CSS properties                | Playwright                        |
| Compare screenshots with baseline    | Chromatic / Percy / Playwright    |
| Test actual browser interactions     | Playwright                        |
| Compare implementation against Figma | Figma + Storybook + visual review |
| Test responsive design               | Playwright viewport testing       |

## **7. How does this work in a real development team?**

Imagine your team has a reusable component library for a banking application.

1. **Designer creates Figma design**

   Defines button size, color, typography, spacing and states.
2. **React developer creates component**

   Builds reusable Button component with CSS and props.
3. **Developer tests individual component**

   Vitest + RTL for rendering, click, disabled and loading.
4. **Storybook review**

   Displays all button variants independently in the browser.
5. **Visual regression testing**

   Chromatic or Percy identifies unintended design changes.
6. **QA browser testing**

   Playwright verifies browser behavior, responsiveness and accessibility.

## **8. Interview-ready answer**

You can explain it this way:

"Yes, apart from functional testing, I also perform component-level UI and visual testing.

First, I develop reusable components such as buttons, dropdowns, input fields and modals based on Figma specifications.

I use React Testing Library with Jest or Vitest to test individual components, including rendering, props, click events, disabled states and loading states.

For design validation, I use Storybook to render components independently and verify their appearance against the approved design.

For visual regression testing, I use screenshot comparison tools such as Chromatic or Percy to identify unintended UI changes.

I also use Playwright for real-browser testing to validate CSS properties, responsiveness, keyboard interactions and screenshots.

This helps ensure that our components are functionally correct, visually consistent and reusable across the application."

**One important distinction to remember for your senior interview:**

- Unit testing checks whether the button works correctly.
- Visual regression testing checks whether its appearance has changed unexpectedly.
- Design validation checks whether its appearance matches the approved design.
- Browser testing checks whether it works correctly in the actual browser.

These are related, but they are not interchangeable.
