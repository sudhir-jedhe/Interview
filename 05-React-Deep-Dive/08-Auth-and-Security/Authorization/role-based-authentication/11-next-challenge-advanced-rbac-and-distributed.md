# **Next challenge – Advanced RBAC and distributed authorization**

**Scenario: Permission revoked during an API request**

A Manager starts an API request to update a sensitive banking record.

At the same time:

1. The administrator revokes `records:update`.
2. The authorization service updates the user's permission version.
3. The API request has already passed authentication middleware.
4. The database update has not yet committed.
5. The permission-revocation event reaches the API service after a delay.

**Question:** How would you guarantee that the database update cannot commit using an authorization decision that was revoked before the transaction committed?

This tests transaction isolation, authorization consistency, distributed locking, version checks and time-of-check-to-time-of-use (TOCTOU) vulnerabilities.

