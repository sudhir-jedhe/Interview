# **9. Important interview comparison: Strategy vs Factory vs Dependency Injection**

These three patterns are frequently confused.

| Question                | Factory                | Strategy                               | Dependency Injection                      |
| ----------------------- | ---------------------- | -------------------------------------- | ----------------------------------------- |
| What does it solve?     | Object creation        | Algorithm selection                    | Dependency management                     |
| Who creates the object? | Factory                | Usually supplied or selected elsewhere | External composition code                 |
| When is it used?        | When creation varies   | When behavior varies                   | When implementation should be replaceable |
| Example                 | Create payment handler | Process card or UPI payment            | Inject payment service                    |

Consider this combined example:

```js
// Strategies

const paymentStrategies = {
  upi: {
    pay(amount) {
      return `UPI: ₹${amount}`;
    }
  },

  card: {
    pay(amount) {
      return `Card: ₹${amount}`;
    }
  }
};

// Factory

function createPayment(type) {
  const strategy = paymentStrategies[type];

  if (!strategy) {
    throw new Error("Unsupported payment method");
  }

  return strategy;
}

// Dependency Injection

class CheckoutService {
  constructor(paymentStrategy) {
    this.paymentStrategy = paymentStrategy;
  }

  checkout(amount) {
    return this.paymentStrategy.pay(amount);
  }
}

// Composition

const selectedPayment = createPayment("upi");

const checkoutService = new CheckoutService(selectedPayment);

console.log(checkoutService.checkout(5000));
// UPI: ₹5000
```

Here:

1. Strategy defines the interchangeable payment behavior.
2. Factory selects the appropriate strategy.
3. Dependency Injection supplies that strategy to `CheckoutService`.

This is a useful example to explain in a senior developer interview.

