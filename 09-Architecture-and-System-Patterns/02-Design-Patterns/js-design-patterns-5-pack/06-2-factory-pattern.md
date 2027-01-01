# **2. Factory Pattern**

## **What is the Factory Pattern?**

The Factory Pattern provides a centralized way to create objects without exposing the object creation logic to the calling code.

Instead of using `new` or writing object construction logic everywhere, we delegate creation to a factory function or class.

### **Real-world scenario**

Imagine an e-commerce application that supports multiple payment methods:

- Credit card.
- UPI.
- Net banking.
- Wallet.

Each payment method has different processing logic.

Instead of writing multiple conditional object creations in different components, we create a Payment Factory.

### **Example 1: Factory Function**

```js
function paymentFactory(type) {
  switch (type) {
    case "creditCard":
      return {
        pay(amount) {
          return `Paid ₹${amount} using Credit Card`;
        },
      };

    case "upi":
      return {
        pay(amount) {
          return `Paid ₹${amount} using UPI`;
        },
      };

    case "netBanking":
      return {
        pay(amount) {
          return `Paid ₹${amount} using Net Banking`;
        },
      };

    default:
      throw new Error("Unsupported payment method");
  }
}
```

### **Usage**

```js
const payment1 = paymentFactory("creditCard");
console.log(payment1.pay(5000));

const payment2 = paymentFactory("upi");
console.log(payment2.pay(2000));
```

Output:

```text
Paid ₹5000 using Credit Card
Paid ₹2000 using UPI
```

### **Example 2: Factory with separate classes**

```js
class CreditCardPayment {
  pay(amount) {
    return `Credit card payment: ₹${amount}`;
  }
}

class UpiPayment {
  pay(amount) {
    return `UPI payment: ₹${amount}`;
  }
}

class NetBankingPayment {
  pay(amount) {
    return `Net banking payment: ₹${amount}`;
  }
}

function createPayment(type) {
  const paymentMethods = {
    creditCard: CreditCardPayment,
    upi: UpiPayment,
    netBanking: NetBankingPayment,
  };

  const PaymentClass = paymentMethods[type];

  if (!PaymentClass) {
    throw new Error("Invalid payment type");
  }

  return new PaymentClass();
}
```

Usage:

```js
const payment = createPayment("upi");

console.log(payment.pay(3000));
// UPI payment: ₹3000
```

### **React practical example: Dynamic component factory**

Imagine you have a dashboard that renders different widgets depending on the configuration received from an API.

```js
function RevenueWidget({ data }) {
  return <h3>Revenue: ₹{data.value}</h3>;
}

function UsersWidget({ data }) {
  return <h3>Total Users: {data.value}</h3>;
}

function OrdersWidget({ data }) {
  return <h3>Total Orders: {data.value}</h3>;
}

const widgetFactory = {
  revenue: RevenueWidget,
  users: UsersWidget,
  orders: OrdersWidget,
};

function DashboardWidget({ widget }) {
  const WidgetComponent = widgetFactory[widget.type];

  if (!WidgetComponent) {
    return <p>Unsupported widget</p>;
  }

  return <WidgetComponent data={widget.data} />;
}
```

Usage:

```js
const widget = {
  type: "revenue",
  data: {
    value: 500000,
  },
};

function Dashboard() {
  return <DashboardWidget widget={widget} />;
}
```

**Dashboard component selection**

API configuration

`type: "revenue"`

`widgetFactory["revenue"]`

**RevenueWidget**

Displays revenue information.

**Important:** This is a simple component registry/factory-style selection mechanism. It is not necessarily the full GoF Factory Method pattern.

### **Advantages**

- Centralizes object creation.
- Hides implementation details.
- Makes it easier to introduce new object types.
- Reduces repeated conditional logic.
