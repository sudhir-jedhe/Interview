# **4. Interface Segregation Principle (ISP)**

## **What is ISP?**

The Interface Segregation Principle states:

> Clients should not be forced to depend on methods they do not use.

In simple words, prefer multiple small, focused interfaces instead of one large interface containing unrelated responsibilities.

JavaScript does not have traditional interfaces built into its runtime, but we can apply ISP using object contracts, TypeScript interfaces, and composition.

### **Real-world scenario**

Imagine an enterprise banking application with different user roles:

- Admin
- Customer
- Auditor

An admin can:

- View accounts.
- Create accounts.
- Delete accounts.
- Generate reports.

A customer can:

- View their own account.
- Transfer money.

An auditor can:

- View transaction history.
- Generate audit reports.

If we create one large interface with every possible operation, each role will be forced to depend on functionality it does not need.

### **Example 1: Without ISP**

```ts
interface BankingService {
  viewAccount(): void;
  createAccount(): void;
  deleteAccount(): void;
  transferMoney(): void;
  generateAuditReport(): void;
}
```

Now imagine a customer implementation:

```ts
class CustomerService implements BankingService {
  viewAccount() {}

  createAccount() {
    throw new Error("Not allowed");
  }

  deleteAccount() {
    throw new Error("Not allowed");
  }

  transferMoney() {}

  generateAuditReport() {
    throw new Error("Not allowed");
  }
}
```

The customer implementation is forced to implement methods it does not support.

This is a design problem.

### **Example 2: With ISP**

Create smaller interfaces based on capabilities.

```ts
interface AccountViewer {
  viewAccount(): void;
}

interface AccountManager {
  createAccount(): void;
  deleteAccount(): void;
}

interface MoneyTransfer {
  transferMoney(): void;
}

interface AuditReporter {
  generateAuditReport(): void;
}
```

Now implementations can implement only the capabilities they need.

```ts
class CustomerService implements AccountViewer, MoneyTransfer {
  viewAccount() {
    console.log("Viewing account");
  }

  transferMoney() {
    console.log("Transferring money");
  }
}

class AdminService
  implements AccountViewer, AccountManager, AuditReporter {

  viewAccount() {}

  createAccount() {}

  deleteAccount() {}

  generateAuditReport() {}
}
```

### **React practical example: Separate component props**

Imagine a reusable table component.

A poorly designed component receives many unrelated props:

```js
function DataTable({
  data,
  onEdit,
  onDelete,
  onExport,
  onApprove,
  onReject,
  onPrint
}) {
  return <div>{/* Table UI */}</div>;
}
```

But some tables only need read-only display. Others need editing, approval, or export.

A better design separates responsibilities through composition.

```jsx
function DataTable({ data }) {
  return (
    <table>
      <tbody>
        {data.map(item => (
          <tr key={item.id}>
            <td>{item.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function EditableTable({ data, onEdit }) {
  return (
    <div>
      <DataTable data={data} />
      <button onClick={onEdit}>Edit</button>
    </div>
  );
}

function ApprovalTable({ data, onApprove, onReject }) {
  return (
    <div>
      <DataTable data={data} />

      <button onClick={onApprove}>Approve</button>
      <button onClick={onReject}>Reject</button>
    </div>
  );
}
```

The base table does not depend on editing or approval operations.

**Senior-level point:** ISP is not simply about reducing the number of React props. It is about ensuring that consumers depend only on the capabilities they actually need.

