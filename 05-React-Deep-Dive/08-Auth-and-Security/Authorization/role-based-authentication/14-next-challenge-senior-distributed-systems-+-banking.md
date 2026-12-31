# **Next challenge – Senior Distributed Systems + Banking Security**

**Scenario: Authorization succeeds, but the transaction outcome is unknown.**

A user initiates a ₹50,000 bank transfer.

1. Authorization Service confirms `transfer:create`.
2. Banking Service starts the transaction.
3. The database commits the debit.
4. The Banking Service crashes before returning the response.
5. The client times out and retries.
6. During the retry, the user's transfer permission has been revoked.

**Question:** How would you handle this situation?

Consider:

- Idempotency keys.
- Transaction status reconciliation.
- Authorization at initial execution versus retry.
- Whether the original transaction should be completed or rejected.
- Avoiding duplicate debits.
- Audit and ledger correctness.

This tests whether you can distinguish **authorization of a new operation** from **retrieval of an existing operation's result**.

