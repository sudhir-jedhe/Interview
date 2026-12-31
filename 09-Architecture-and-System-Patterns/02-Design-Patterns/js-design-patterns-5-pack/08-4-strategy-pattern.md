# **4. Strategy Pattern**

## **What is the Strategy Pattern?**

The Strategy Pattern allows us to define multiple algorithms, encapsulate each algorithm, and select the appropriate algorithm at runtime.

Instead of using large `if-else` or `switch` statements throughout the application, we separate each behavior into its own strategy.

### **Real-world scenario**

Imagine an e-commerce application calculating delivery charges.

Delivery charge depends on the selected shipping method:

- Standard delivery.
- Express delivery.
- Same-day delivery.

Each method has different pricing logic.

### **Example 1: Without Strategy Pattern**

```js
function calculateDelivery(type, amount) {
  if (type === "standard") {
    return amount + 50;
  }

  if (type === "express") {
    return amount + 100;
  }

  if (type === "sameDay") {
    return amount + 200;
  }

  throw new Error("Invalid delivery type");
}
```

As more delivery options are added, the function becomes increasingly difficult to maintain.

### **Example 2: With Strategy Pattern**

```js
const deliveryStrategies = {
  standard(amount) {
    return amount + 50;
  },

  express(amount) {
    return amount + 100;
  },

  sameDay(amount) {
    return amount + 200;
  }
};

function calculateDelivery(type, amount) {
  const strategy = deliveryStrategies[type];

  if (!strategy) {
    throw new Error("Invalid delivery type");
  }

  return strategy(amount);
}
```

Usage:

```js
console.log(calculateDelivery("standard", 1000));
// 1050

console.log(calculateDelivery("express", 1000));
// 1100

console.log(calculateDelivery("sameDay", 1000));
// 1200
```

### **Example 3: React practical example – Payment strategies**

Suppose your checkout page supports multiple payment methods.

```js
// paymentStrategies.js

export const paymentStrategies = {
  upi: {
    label: "UPI",

    pay(amount) {
      return `Processing UPI payment of ₹${amount}`;
    }
  },

  card: {
    label: "Credit Card",

    pay(amount) {
      return `Processing card payment of ₹${amount}`;
    }
  },

  netBanking: {
    label: "Net Banking",

    pay(amount) {
      return `Processing net banking payment of ₹${amount}`;
    }
  }
};
```

React component:

```jsx
import { useState } from "react";
import { paymentStrategies } from "./paymentStrategies.js";

function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("upi");

  const selectedStrategy = paymentStrategies[paymentMethod];

  function handlePayment() {
    const result = selectedStrategy.pay(5000);

    console.log(result);
  }

  return (
    <div>
      <h2>Checkout</h2>

      <select
        value={paymentMethod}
        onChange={event => setPaymentMethod(event.target.value)}
      >
        <option value="upi">UPI</option>
        <option value="card">Credit Card</option>
        <option value="netBanking">Net Banking</option>
      </select>

      <button onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
}

export default Checkout;
```

**Try the Strategy Pattern**

UPI

Credit Card

Net Banking

Selected strategy

**Processing UPI payment of ₹5,000**

### **Advantages**

- Avoids large conditional blocks.
- Supports the Open/Closed Principle.
- Makes individual algorithms easier to test.
- Allows runtime selection of behavior.
- Makes adding new strategies easier.

**Senior-level interview point:** Strategy Pattern is particularly useful when multiple algorithms share the same responsibility but differ in implementation.

For example, tax calculation, discount calculation, payment processing, sorting, and validation.

