# Monolithic architecture

Monolithic architecture is a software design approach in which the major components of an application, such as the user interface, business logic, and data access layer, are packaged and deployed as a single application unit.

Simplicity: A single deployment unit can make initial development, testing, and deployment easier.
Scalability and Maintenance: As the application grows, independently scaling or deploying individual components can become more difficult compared with distributed architectures.
Example: In an e-commerce application, product catalog, user accounts, cart, orders, and payment functionality may all be implemented and deployed as one application.

Monolithic Architecture
All major application modules are packaged and deployed together. A typical monolithic application can be represented as:

![alt text](image.png)

**Monolithic architecture**
Clients -> Users send requests to access different features of the e-commerce application.
Load Balancer ->Distributes incoming requests across application instances when multiple instances are deployed.
Monolithic Application -> Contains the Shop UI, Catalog, Shopping Cart (SC), Discount, and Order services within a single application.
Database -> Stores application data such as products, shopping carts, discounts, and orders.
Request Processing -> The application processes requests through its internal modules, accesses the database when required, and returns responses to clients.
**Components of Monolithic Architecture**
A monolithic application consists of several interconnected components that work together within a single application.

**Presentation Layer:** Manages user interfaces, receives client requests, and displays application responses.
Business Logic: Processes application rules, performs calculations, and manages business workflows.
**Data Access Layer:** Manages database interactions, including retrieving, storing, and updating application data.
**Database:** Stores and manages application data required for different features and operations.
**External Integrations**: Connects the application with third-party APIs, payment gateways, and external services.
**Cross-Cutting Components:** Provides common functionality such as logging, security, configuration, and monitoring across the application.
Characteristics of Monolithic Architecture
Monolithic architecture combines application components into a single deployment unit, simplifying development and internal communication. Key characteristics include:

**Single Deployment Unit:** The entire application is typically packaged and deployed as one unit.
**Shared Runtime:** Most application modules execute within the same process or runtime environment.
Direct Internal Communication: Modules communicate through method or function calls without requiring network-based requests.
**Unified Codebase:** Application components are maintained in a common codebase, which can still be organized into separate modules.
Shared Data Access: Modules commonly use a shared database or persistence layer to manage application data.
Limited Independent Scaling: Individual modules generally cannot scale separately; scaling often requires deploying additional instances of the entire application.
**Design Principles for Monolithic Systems**
A monolithic system should follow clear design principles to maintain code quality, reduce complexity, and support future application growth.

**Modularity:** Organizes application functionality into well-defined modules to simplify development, testing, and maintenance.
**Separation of Concerns:** Separates presentation, business logic, and data access to improve code organization and maintainability.
**Encapsulation:** Hides internal implementation details and exposes clearly defined interfaces for communication between modules.
**Low Coupling:** Reduces unnecessary dependencies between modules, making changes easier without affecting unrelated functionality.
**High Cohesion:** Groups closely related functions within the same module to improve clarity, reusability, and maintainability.
**Consistency:** Follows common coding standards, testing practices, and architectural conventions throughout the application.
**When to Use Monolithic Architecture**
Monolithic architecture is suitable for applications that prioritize simple development, deployment, and maintenance. It is commonly preferred in the following situations:

Suitable for applications with limited features, manageable complexity, and straightforward business requirements.
Allows developers to work within a single codebase without managing complex communication between independent services.
Simplifies application setup, testing, and deployment, making it suitable for projects requiring quick initial delivery.
Works well when business requirements are still changing and clear boundaries between services have not been established.
Suitable when application components can scale together without requiring independent resource allocation.
Reduces infrastructure and deployment complexity by avoiding the overhead of managing multiple distributed services.
Scaling Monolithic Systems
Monolithic applications can be scaled using different techniques to improve performance, handle growing traffic, and reduce resource bottlenecks. Common approaches include:

**Vertical Scaling:** Increases CPU, memory, or storage capacity of the server hosting the application.
**Horizontal Scaling:** Runs multiple instances of the monolithic application behind a load balancer to distribute incoming traffic.
**Caching:** Stores frequently accessed data in memory to reduce database load and improve response times.
**Performance Optimization:** Improves database queries, algorithms, and resource utilization to eliminate performance bottlenecks.
Asynchronous Processing: Moves background tasks such as emails, report generation, and image processing to queues or workers.
**Database Scaling:** Uses indexing, read replicas, caching, or partitioning to handle increasing database workloads.
Advantages of Monolithic Architecture
Developers can build and manage the entire application within a single codebase, simplifying initial development and coordination.
The application is packaged and deployed as a single unit, making deployment and release management relatively straightforward.
Testing application workflows is generally easier because components run together without requiring multiple independently deployed services.
Reduces operational complexity by avoiding distributed-system concerns such as service discovery, network failures, and distributed tracing.
Communication between internal modules uses in-process calls, reducing network latency and serialization overhead.
Challenges of Monolithic Architecture
Monolithic architecture can become difficult to scale, maintain, and deploy as applications grow.

Large codebases can become difficult to understand, maintain, and modify, especially when modules are tightly coupled.
Changes to individual modules generally require rebuilding, testing, and redeploying the entire application.
Scaling a heavily used component often requires scaling the entire application, increasing infrastructure costs and resource consumption.
Application crashes or resource exhaustion can affect multiple modules running within the same process, increasing the impact of failures.

Here is your complete Monolithic Architecture guide rewritten and structured around a concrete, end-to-end **Real-World E-Commerce Scenario ("ShopEase")**, mapping every architectural component, lifecycle request flow, design principle, and scaling strategy to practical TypeScript/Node.js + React implementation concepts.

---

## Monolithic Architecture: Complete Guide with Scenario Example

**Monolithic architecture** is a software design pattern where the user interface, business logic, and data access layers are packaged, built, and deployed as a **single unified application unit** running inside one process.

### The Scenario: "ShopEase" E-Commerce Platform

Imagine a startup launching **ShopEase**, an online electronics store. A team of 6 full-stack engineers needs to ship an MVP in 8 weeks supporting product browsing, shopping carts, promo discounts, order checkout, and Stripe payments. Instead of managing 6 separate repositories, API gateways, and databases, they package the entire platform into a single deployable Node.js/React application (`shopease-monolith`).

---

### 1. Architecture Diagram & End-to-End Request Flow

```text
+-----------------------------------------------------------------------------+
|                              CLIENTS (Browser / Mobile)                     |
+-----------------------------------------------------------------------------+
                                       |
                                       v
+-----------------------------------------------------------------------------+
|                         LOAD BALANCER (NGINX / ALB)                         |
|           Distributes traffic across identical monolith replicas            |
+-----------------------------------------------------------------------------+
                         |                                   |
                         v                                   v
+-------------------------------------------------+   +-----------------------+
|         MONOLITH INSTANCE #1 (Single Process)   |   |  MONOLITH INSTANCE #2 |
|                                                 |   |  (Identical Clone)    |
|  +-------------------------------------------+  |   +-----------------------+
|  |         Presentation Layer (Shop UI)      |  |
|  |   React SSR / REST Controllers / Routes   |  |
|  +-------------------------------------------+  |
|                        |                        |
|                        v                        |
|  +-------------------------------------------+  |
|  |           Business Logic Layer            |  |
|  |  [ Catalog ] [ Cart (SC) ] [ Discount ]   |  |
|  |  [ Orders  ] [ Accounts  ] [ Payment  ]   |  |
|  +-------------------------------------------+  |
|                        |                        |
|                        v                        |
|  +-------------------------------------------+  |
|  |         Data Access Layer (ORM)           |  |
|  |     Prisma / Drizzle / TypeORM Models     |  |
|  +-------------------------------------------+  |
|                        |                        |
|  [Cross-Cutting: Auth, Logger, Config, Cache]   |
+-------------------------------------------------+
                         |
                         v
+-----------------------------------------------------------------------------+
|                     SINGLE SHARED DATABASE (PostgreSQL)                     |
|          Tables: users | products | carts | discounts | orders              |
+-----------------------------------------------------------------------------+
                         |
                         v
+-----------------------------------------------------------------------------+
|           EXTERNAL INTEGRATIONS (Stripe API, SendGrid, Cloudinary)          |
+-----------------------------------------------------------------------------+

```

#### Tracing a Checkout Request Through ShopEase

1. **Client:** A shopper clicks **"Place Order"** with coupon code `FESTIVE15`.
2. **Load Balancer:** Routes `POST /api/orders/checkout` to **Monolith Instance #1**.
3. **Presentation Layer:** Express/Next.js controller validates the HTTP payload and extracts the authenticated user session.
4. **Business Logic (In-Process Calls):**

* `CartModule.getItems(userId)` fetches active cart items via a direct TypeScript function call.
* `DiscountModule.applyCoupon('FESTIVE15', total)` calculates the 15% discount in memory.
* `CatalogModule.reserveStock(items)` decrements product inventory.
* `PaymentModule.charge(user, finalAmount)` calls Stripe's external API.
* `OrderModule.createOrder(...)` persists the finalized order.

1. **Database:** The Data Access Layer commits the inventory deduction and order record inside a **single ACID database transaction**.
2. **Response:** Returns `201 Created` with the order receipt to the client.

---

### 2. Core Components Mapped to ShopEase

| Architectural Component      | Responsibility                                               | Concrete ShopEase Example                                                                       |
| ---------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| **Presentation Layer**       | Renders UI, parses incoming HTTP requests, formats responses | React storefront pages (`/products`, `/cart`) and REST API route handlers (`OrderController`).  |
| **Business Logic Layer**     | Enforces domain rules, workflows, and calculations           | `DiscountService` validating coupon expiry; `OrderService` orchestrating checkout steps.        |
| **Data Access Layer**        | Abstracts SQL queries, connection pooling, and transactions  | `OrderRepository` & Prisma models translating domain objects into PostgreSQL queries.           |
| **Shared Database**          | Centralized persistence for all application domains          | Single PostgreSQL instance storing `products`, `carts`, `discounts`, and `orders` tables.       |
| **External Integrations**    | Communicates with third-party SaaS/APIs                      | Stripe SDK for card payments, SendGrid for order confirmation emails.                           |
| **Cross-Cutting Components** | Shared infrastructure concerns spanning all modules          | JWT authentication middleware, Pino structured JSON logger, Zod env config, Prometheus metrics. |

---

### 3. Key Characteristics & Design Principles in Action

#### Core Characteristics

* **Single Deployment Unit:** `npm run build` outputs one bundle (`dist/server.js`) deployed as a single Docker container.
* **Shared Runtime:** Catalog, Cart, and Orders share the same V8 heap and Node.js event loop.
* **Direct Internal Communication:** `OrderService` imports and calls `discountService.calculate()` directly—zero HTTP/gRPC serialization overhead.
* **Limited Independent Scaling:** During a flash sale, even if 90% of traffic only browses the `Catalog`, ShopEase must spin up full copies of the entire app (including `Orders` and `Admin`).

#### Design Principles (Keeping a Monolith Clean)

* **Modularity & High Cohesion:** Group files by business domain (`/src/modules/catalog`, `/src/modules/cart`, `/src/modules/orders`) rather than dumping 200 files into `/controllers` and `/services`.
* **Encapsulation & Low Coupling:** `OrderModule` should never execute raw SQL against the `carts` table directly; instead, it calls `cartModule.clearCart(userId)` through a well-defined public TypeScript interface.
* **Separation of Concerns:** Keep HTTP status codes (`res.status(400)`) inside the Presentation Layer, business rules inside Services, and SQL queries inside Repositories.
* **Consistency:** Enforce unified TypeScript strictness, error serialization, and ESLint rules across every module.

---

### 4. Scaling ShopEase as Traffic Grows

Before splitting into microservices, ShopEase can handle massive growth using six proven monolithic scaling strategies:

1. **Vertical Scaling:** Upgrade the server instance from `2 vCPU / 4 GB RAM` to `16 vCPU / 64 GB RAM` during initial growth.
2. **Horizontal Scaling:** Run 5 stateless instances of `shopease-monolith` behind an AWS Application Load Balancer (storing user sessions in Redis instead of local process memory).
3. **Caching:** Cache hot product catalog pages and active promo codes in Redis so repeated homepage visits bypass PostgreSQL completely.
4. **Asynchronous Processing:** Offload slow tasks—such as generating PDF invoices and sending confirmation emails—to a background BullMQ worker queue so checkout responds in <150ms.
5. **Database Scaling:** Add composite indexes on `orders(user_id, created_at)` and route read-heavy `Catalog` search queries to PostgreSQL read replicas.
6. **Performance Optimization:** Eliminate N+1 ORM queries when loading order line items and add HTTP response compression.

---

### 5. Summary: When to Choose vs. When to Evolve

| Choose a Monolith When...                                                                         | Evolve / Split Out Modules When...                                                                         |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| You are validating product-market fit with a small-to-medium team and evolving domain boundaries. | Multiple teams (30+ engineers) constantly block each other on merge conflicts and full-app release trains. |
| Strong ACID transactions across domains (Cart + Inventory + Orders) are critical.                 | One module (e.g., real-time Video Transcoding or Search Indexing) requires specialized GPU/RAM hardware.   |
| Fast initial delivery and low DevOps overhead matter more than independent service deployments.   | A bug or memory leak in a non-critical module (e.g., PDF invoice export) crashes checkout for all users.   |
