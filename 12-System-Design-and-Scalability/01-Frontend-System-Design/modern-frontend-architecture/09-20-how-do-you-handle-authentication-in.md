# **20. How do you handle authentication in microfrontends?**

This is especially important for a banking system.

My recommended approach:

1. Centralize authentication in the Shell or a shared identity integration.
2. Use an approved identity provider with OIDC/OAuth 2.0.
3. Prefer secure session cookies or a properly designed BFF architecture.
4. Ensure every remote API independently validates the session and permissions.
5. Avoid storing credentials or long-lived access tokens in shared global state.
6. Enforce authorization on the backend, not only in the Shell.

**Important:** Loading a remote component does not grant it permission to access banking data. Every API request must be independently authorized.

