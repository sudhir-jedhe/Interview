# **2. KISS – Keep It Simple, Stupid**

## **What is KISS?**

KISS means **Keep It Simple, Stupid**.

It encourages developers to write simple, understandable solutions instead of introducing unnecessary complexity.

The best solution is usually the simplest solution that correctly satisfies the requirements.

### **Real-world scenario**

Imagine a React component that displays whether a user is eligible for a loan.

The business rule is simple:

- Credit score must be at least 700.
- Monthly income must be at least ₹50,000.

### **Example 1: Without KISS**

```js
function checkEligibility(user) {
  let result = false;

  if (user) {
    if (user.creditScore !== undefined) {
      if (user.monthlyIncome !== undefined) {
        if (user.creditScore >= 700) {
          if (user.monthlyIncome >= 50000) {
            result = true;
          }
        }
      }
    }
  }

  return result;
}
```

The code is unnecessarily nested and difficult to read.

### **Example 2: With KISS**

```js
function checkEligibility(user) {
  if (!user) {
    return false;
  }

  return user.creditScore >= 700 && user.monthlyIncome >= 50000;
}
```

This is easier to understand and maintain.

### **React example: Conditional rendering**

Without KISS:

```js
function UserStatus({ user }) {
  return (
    <div>
      {user && user.isActive === true ? (
        user.isVerified === true ? (
          <p>Active verified user</p>
        ) : (
          <p>Active unverified user</p>
        )
      ) : (
        <p>Inactive user</p>
      )}
    </div>
  );
}
```

With KISS:

```js
function UserStatus({ user }) {
  if (!user?.isActive) {
    return <p>Inactive user</p>;
  }

  if (!user.isVerified) {
    return <p>Active unverified user</p>;
  }

  return <p>Active verified user</p>;
}
```

### **Another KISS example: Avoid unnecessary state**

Unnecessarily complex:

```js
function Product({ price, quantity }) {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(price * quantity);
  }, [price, quantity]);

  return <p>Total: {total}</p>;
}
```

Simpler:

```js
function Product({ price, quantity }) {
  const total = price * quantity;

  return <p>Total: {total}</p>;
}
```

The total is derived directly from props. It does not need separate state or an effect.

**Senior-level point:** Simplicity does not mean removing necessary validation, error handling, or abstractions. It means avoiding complexity that does not provide meaningful value.
