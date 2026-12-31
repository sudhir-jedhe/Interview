# **6. Two-minute senior interview answer**

I would design the application using Webpack Module Federation, where the Shell acts as the host and Accounts and Payments are independent remote applications.

Internally, the host uses the remote configuration to locate each remote's remoteEntry.js file. The federation runtime initializes the remote container, negotiates shared dependencies and loads the requested exposed module and its required chunks dynamically.

I would share React and React DOM as singleton dependencies, with explicit version requirements to avoid multiple React instances and compatibility issues.

For authentication, I would centralize the identity provider integration and session management in the Shell or BFF architecture. However, each backend API would independently enforce authorization.

For routing, the Shell would own top-level navigation, while Accounts and Payments would own their internal feature routes. I would share the router context rather than create separate browser routers.

For state management, I would share only the state required across applications. For example, the selected account could be owned by the Shell and passed to Payments through a typed interface. Server data would be managed using TanStack Query, and feature-specific state would remain local.

For independent deployment, each remote would have its own CI/CD pipeline, versioned assets and runtime configuration. I would maintain backward-compatible contracts and test supported host and remote version combinations before release.

Finally, I would implement error boundaries, remote loading timeouts, retry policies, monitoring and rollback mechanisms. This ensures that a failure in one remote does not bring down the entire banking application.

My focus would be independent team ownership while maintaining consistent security, dependency management, performance and customer experience.

**The most important distinction to remember:** Module Federation solves runtime code composition. It does not automatically solve authentication, routing, shared state, deployment compatibility or security. Those are separate architectural responsibilities that you must design explicitly.

