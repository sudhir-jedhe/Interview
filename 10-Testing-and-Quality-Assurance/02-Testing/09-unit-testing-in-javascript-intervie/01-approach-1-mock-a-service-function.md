# Approach 1: Mock a service function

### **Approach 1: Mock a service function**

```javascript
vi.mock("./transactionService", () => ({
  getTransactions: vi.fn()
}));
```

Control its response:

```javascript
getTransactions.mockResolvedValue([
  { id: 1, description: "Salary" }
]);
```

