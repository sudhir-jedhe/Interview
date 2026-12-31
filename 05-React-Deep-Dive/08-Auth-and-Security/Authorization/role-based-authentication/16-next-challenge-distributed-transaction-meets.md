# **Next challenge – Distributed transaction meets permission revocation**

**Scenario: Permission revoked after debit but before credit**

A customer initiates a ₹50,000 transfer.

1. Authorization Service approves `transfer:create`.
2. Banking Service commits the debit.
3. The destination credit service is temporarily unavailable.
4. Administrator revokes the user's `transfer:create` permission.
5. The credit service becomes available again.
6. The transfer workflow resumes.

**Question:** Should the system complete the destination credit or compensate the original debit?

Explain how you would design:

- Authorization snapshots versus live authorization.
- Durable saga execution.
- Permission revocation during an accepted transaction.
- Compensation and refund idempotency.
- Ledger consistency and reconciliation.
- Preventing an accepted transfer from becoming permanently stuck.

This is a particularly important senior-level banking architecture question: **revoking permission to initiate new transactions should not automatically invalidate an already accepted financial obligation.**
