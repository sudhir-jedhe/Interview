# **17. Senior interview: explain this architecture in 2 minutes**

I would design the banking application using a microfrontend architecture with React, TypeScript and Webpack Module Federation.

I would divide the application into three main applications: Shell, Accounts and Payments.

The Shell would act as the host application and manage the common layout, navigation, authentication integration, session management and top-level routing.

Accounts and Payments would be independent remote applications. Each team would own its components, business workflows, API integration, tests and deployment pipeline.

I would use Module Federation to expose remote entry points and load the remote applications dynamically at runtime. React and React DOM would be shared as singleton dependencies to avoid duplicate React instances.

For routing, the Shell would manage top-level routes, while individual remotes would manage their internal feature routes.

For shared state, I would prefer Shell-owned state and explicit TypeScript contracts for cross-feature communication. I would use TanStack Query for server data and avoid unnecessarily sharing internal state between microfrontends.

Authentication would be integrated through a central identity provider and secure backend session. Each backend API would independently validate authorization rather than trusting the frontend.

For failure handling, I would use React Error Boundaries, remote loading fallbacks, monitoring and rollback mechanisms so that a failure in Payments does not bring down the entire application.

Finally, I would deploy each remote independently using CI/CD, versioned assets, compatibility checks and controlled runtime configuration.

My main architectural goal would be independent team ownership and deployment without compromising security, performance, maintainability or customer experience.

