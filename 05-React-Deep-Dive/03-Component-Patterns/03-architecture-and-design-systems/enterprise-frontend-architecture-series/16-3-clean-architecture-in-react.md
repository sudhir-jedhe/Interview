# **3. Clean Architecture in React**

Clean Architecture is an architectural approach that separates business rules from implementation details.

The main objective is to make the business logic independent of UI frameworks, databases, and external services.

## **3.1 Main Layers**

[Clean code on Android Multi-Module Architecture with Koin | by Stefano Bozzoni | Medium](https://images.openai.com/static-rsc-4/RpgYUHnsAfzCGE-RyFyXrpvMlTitgqIFOTIiF8tAzK7zRnQ9KYaoNLJ81WGHt5jOVgFZXDvNuSOUSkQMTvduLXI51yWOtK9lpyPkq19yvuZvJlhSAmvxm7_eTEMaYTinZog8JDyMwkBSysrCXxl5xzq-LCA5303ycs2mCF7n7bE?purpose=inline)

[medium.com](https://medium.com/%40StefanoBozzoni/clean-code-multi-module-architecture-with-koin-9a40a96bc58b?utm_source=chatgpt.com)

A simplified React-oriented architecture:

```text
Presentation Layer
       |
       v
Application Layer
       |
       v
Domain Layer

Infrastructure Layer
       |
       v
External APIs / Database / Storage
```

### **1. Presentation Layer**

Responsible for UI.

Examples:

- React components.
- Pages.
- Forms.
- UI state.
- User interactions.

### **2. Application Layer**

Responsible for application use cases and workflows.

Examples:

- Create payment.
- Fetch account balance.
- Transfer money.
- Generate investment report.

### **3. Domain Layer**

Contains core business rules.

Examples:

- Payment validation.
- Account eligibility.
- Transaction rules.
- Business entities.
- Domain policies.

### **4. Infrastructure Layer**

Handles external technical dependencies.

Examples:

- REST APIs.
- HTTP clients.
- Local storage.
- Browser APIs.
- External services.

**Dependency Rule:** Inner business layers should not depend on outer infrastructure or presentation layers. Outer layers can depend on inner abstractions.

## **3.2 Real-World Example: Payment Transfer**

Suppose a customer wants to transfer ₹10,000 from one account to another.

We can separate the responsibilities.

`domain/transfer.js`

```js
export function validateTransfer({
  amount,
  availableBalance
}) {
  if (amount <= 0) {
    throw new Error("Amount must be greater than zero");
  }

  if (amount > availableBalance) {
    throw new Error("Insufficient balance");
  }

  return true;
}
```

`application/transferMoney.js`

```js
export function createTransferMoney({
  transferRepository
}) {
  return async function transferMoney(input) {
    validateTransfer(input);

    return transferRepository.transfer(input);
  };
}
```

`infrastructure/transferApi.js`

```js
export function createTransferRepository(httpClient) {
  return {
    async transfer(input) {
      const response = await httpClient.post(
        "/api/transfers",
        input
      );

      return response.data;
    }
  };
}
```

`presentation/TransferForm.jsx`

```jsx
function TransferForm({ transferMoney }) {
  async function handleSubmit() {
    try {
      await transferMoney({
        amount: 10000,
        availableBalance: 50000
      });

      alert("Transfer submitted");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <button onClick={handleSubmit}>
      Transfer Money
    </button>
  );
}
```

The example illustrates separation, not a complete banking transaction system. Actual financial validation, balance checks, idempotency, authorization, and transaction execution must be enforced by trusted backend services.

## **3.3 Suggested Clean Architecture Structure**

```text
src/
|
|-- domain/
|   |-- entities/
|   |-- rules/
|   |-- repositories/
|
|-- application/
|   |-- useCases/
|   |-- services/
|
|-- infrastructure/
|   |-- api/
|   |-- repositories/
|   |-- storage/
|
|-- presentation/
|   |-- components/
|   |-- pages/
|   |-- hooks/
|
|-- app/
    |-- providers/
    |-- routes/
```

### **Benefits**

- Business logic can be tested independently.
- API implementation can be replaced.
- UI can be redesigned without rewriting business rules.
- Better separation of concerns.
- Easier mocking and testing.
- Reduced coupling.

**Senior interview point:** Clean Architecture is not about creating as many folders as possible. It is about controlling dependency direction and keeping business rules independent of infrastructure.

