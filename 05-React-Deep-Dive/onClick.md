Yes. In React, we handle a button click using the `onClick`**&#x20;event handler**.

There are different ways to implement it depending on the requirement.

## **1. Basic onClick event**

```javascript
function LoginButton() {
  function handleClick() {
    alert("Login button clicked!");
  }

  return (
    <button onClick={handleClick}>
      Login
    </button>
  );
}

export default LoginButton;
```

**Important:** Pass the function reference as `onClick={handleClick}`, not `onClick={handleClick()}`.

## **2. onClick with parameters**

```javascript
function AccountButton() {
  const handleClick = (accountId) => {
    console.log("Account ID:", accountId);
  };

  return (
    <button onClick={() => handleClick(101)}>
      View Account
    </button>
  );
}
```

## **3. onClick with useState**

Example: Show or hide account balance.

```javascript
import { useState } from "react";

function AccountBalance() {
  const [showBalance, setShowBalance] = useState(false);

  return (
    <>
      <button onClick={() => setShowBalance(prev => !prev)}>
        {showBalance ? "Hide Balance" : "Show Balance"}
      </button>

      {showBalance && <h3>₹50,000</h3>}
    </>
  );
}
```

## **4. Reusable Button component**

```javascript
function Button({ label, onClick, disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      {label}
    </button>
  );
}

function App() {
  const handleLogin = () => {
    console.log("Login clicked");
  };

  return (
    <Button
      label="Login"
      onClick={handleLogin}
    />
  );
}
```

## **5. Senior-level interview points**

| Question                                 | Answer                                                        |
| ---------------------------------------- | ------------------------------------------------------------- |
| Which event handles button clicks?       | `onClick`                                                     |
| Is React event handling case-sensitive?  | Yes, use `onClick`, not `onclick`                             |
| How do you pass parameters?              | Arrow function                                                |
| How do you prevent default behavior?     | `event.preventDefault()`                                      |
| How do you prevent event propagation?    | `event.stopPropagation()`                                     |
| How do you disable a button?             | `disabled` prop                                               |
| How do you prevent multiple submissions? | Disable during submission and enforce server-side idempotency |

**Interview answer:**

Yes, in React we use the onClick event handler to handle button clicks.

We can pass a function reference directly to onClick. If we need to pass parameters, we use an arrow function.

We can also use useState to update the UI based on the click event.

For reusable components, I create a Button component and accept onClick as a prop so the parent component controls the button's behavior.

**Follow-up senior React question:** What is the difference between `onClick={handleClick}` and `onClick={handleClick()}`?
