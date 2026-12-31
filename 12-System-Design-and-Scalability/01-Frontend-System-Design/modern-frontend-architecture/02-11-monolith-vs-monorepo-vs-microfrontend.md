# **11. Monolith vs Monorepo vs Microfrontend**

This is one of the most important architecture discussions for a senior developer.

First, understand that these three terms describe different things.

| Architecture  | Meaning                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------- |
| Monolith      | One application is built and deployed as a single unit.                                     |
| Monorepo      | Multiple applications and libraries are maintained in one Git repository.                   |
| Microfrontend | One frontend is divided into independently developed and potentially deployed applications. |

They are not mutually exclusive. You can have microfrontends inside a monorepo.

### **A. Modular monolith**

**One React application**

**Accounts**

**Payments**

**Transfers**

**Cards**

**Investments**

**Dashboard**

Shared components, routing, state and API layer

One build and deployment unit, with clear internal feature boundaries.

Advantages:

- Simple deployment.
- Easier integration testing.
- Shared dependencies.
- Easier debugging.
- Less runtime complexity.

Disadvantages:

- Large build as the application grows.
- Teams may conflict over shared code.
- Releases are coordinated.
- A shared deployment can affect the entire frontend.

### **B. Microfrontend architecture**

**Banking application – Shell / Host**

Navigation · Authentication · Layout · Routing

**Accounts MFE**

Team A

Independent deployment

**Payments MFE**

Team B

Independent deployment

**Cards MFE**

Team C

Independent deployment

**Investments MFE**

Team D

Independent deployment

**Shared platform packages**

Design system · Auth contracts · API contracts · Telemetry

Advantages:

- Independent team ownership.
- Independent deployments.
- Smaller application boundaries.
- Technology migration can happen incrementally.
- Failures can be isolated to a feature with proper runtime boundaries.

Disadvantages:

- More complex deployment.
- Dependency version conflicts.
- Runtime integration failures.
- Duplicate libraries if dependencies are not shared.
- Cross-application testing becomes more difficult.
- Authentication and state synchronization need clear contracts.

**My recommendation:** Start with a modular monolith. Adopt microfrontends only when independent team ownership and deployment are genuine business requirements. Nx's current architecture guidance also emphasizes this trade-off. 

[image](https://www.google.com/s2/favicons?domain=https://nx.dev\&sz=32)

Nx+1

