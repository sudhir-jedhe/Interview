# **2. Open/Closed Principle (OCP)**

## **What is OCP?**

The Open/Closed Principle states:

> Software entities should be open for extension but closed for modification.

This means we should be able to introduce new functionality without repeatedly modifying stable existing code.

### **Real-world scenario**

Imagine an e-commerce application that calculates discounts.

Initially, it supports:

- Regular customers: 5% discount.
- Premium customers: 10% discount.

Later, the business introduces:

- Gold customers: 15% discount.
- Festival discounts.
- Employee discounts.

If we keep adding conditions to the same function, it becomes difficult to maintain.

### **Example 1: Without OCP**

```js
function calculateDiscount(customerType, amount) {
  if (customerType === "regular") {
    return amount * 0.05;
  }

  if (customerType === "premium") {
    return amount * 0.10;
  }

  if (customerType === "gold") {
    return amount * 0.15;
  }

  return 0;
}
```

Whenever a new customer type is introduced, we modify the existing function.

### **Example 2: With OCP using Strategy**

```js
const discountStrategies = {
  regular(amount) {
    return amount * 0.05;
  },

  premium(amount) {
    return amount * 0.10;
  },

  gold(amount) {
    return amount * 0.15;
  }
};

function calculateDiscount(customerType, amount) {
  const strategy = discountStrategies[customerType];

  if (!strategy) {
    return 0;
  }

  return strategy(amount);
}
```

To add a new discount type, we extend the strategy registry.

```js
discountStrategies.employee = amount => amount * 0.20;
```

The original calculation function does not need to change.

### **React practical example: Notification system**

Suppose a React application supports different notification types:

- Success
- Error
- Warning
- Information

Instead of continuously adding conditional rendering logic, create a component registry.

```jsx
function SuccessNotification({ message }) {
  return <div className="success">{message}</div>;
}

function ErrorNotification({ message }) {
  return <div className="error">{message}</div>;
}

function WarningNotification({ message }) {
  return <div className="warning">{message}</div>;
}

const notificationRegistry = {
  success: SuccessNotification,
  error: ErrorNotification,
  warning: WarningNotification
};

function Notification({ type, message }) {
  const Component = notificationRegistry[type];

  if (!Component) {
    return <p>Unsupported notification</p>;
  }

  return <Component message={message} />;
}
```

To extend it:

```jsx
function InfoNotification({ message }) {
  return <div className="info">{message}</div>;
}

notificationRegistry.info = InfoNotification;
```

Now we can support a new notification type without modifying the `Notification` component.

**Open/Closed Principle**

Existing stable component

`Notification`

Extension through registry

**Existing**

Success, Error, Warning

**New**

Info, Custom notifications

### **Benefits of OCP**

- Easier feature extension.
- Less regression risk.
- Reduced modification of tested code.
- Supports plugin-based architectures.
- Improves maintainability.

**Senior-level point:** OCP does not mean never modifying existing code. It means designing stable areas so anticipated changes can be introduced through extension points. Avoid creating unnecessary abstractions for every possible future requirement.

