# **21. Testing microfrontends**

Microfrontend testing needs additional layers beyond normal React testing.

| Testing level | Responsibility                                       |
| ------------- | ---------------------------------------------------- |
| Unit          | Test individual remote components                    |
| Component     | Test remote UI interactions                          |
| Contract      | Verify Shell and remote interfaces                   |
| Integration   | Test remote loading inside Shell                     |
| E2E           | Test complete banking journeys                       |
| Compatibility | Test supported host/remote version combinations      |
| Resilience    | Test remote unavailable and failed loading scenarios |

Example critical E2E journey:

```plaintext
Login
  ↓
Open Accounts
  ↓
Select account
  ↓
Open Payments
  ↓
Select beneficiary
  ↓
Initiate transfer
  ↓
Confirm transaction
  ↓
Verify transaction status
```

Use mock data in automated tests. Use controlled test accounts and environments for integration tests.

