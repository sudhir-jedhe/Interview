# **8. Common senior-level interview questions**

### **Q1. Is SOLID applicable to functional programming in JavaScript?**

Yes. Although SOLID originated in object-oriented design, its principles can also guide functional JavaScript applications.

For example, SRP can be implemented through small pure functions, OCP through function composition and strategy registries, and DIP through injected function dependencies.

### **Q2. Does React encourage SOLID principles?**

React supports several SOLID-friendly approaches through component composition, custom hooks, Context, and dependency injection through props.

However, React does not automatically enforce SOLID. Developers must design component responsibilities and dependencies carefully.

### **Q3. What is the difference between SRP and ISP?**

SRP focuses on giving a module one cohesive responsibility.

ISP focuses on preventing a consumer from depending on methods it does not need.

For example, separating an API service from a UI component follows SRP. Splitting a large banking interface into focused account-viewing and money-transfer contracts follows ISP.

### **Q4. What is the difference between OCP and Strategy Pattern?**

OCP is a design principle. Strategy is a design pattern that can help implement OCP.

OCP describes the goal of extending behavior without repeatedly modifying stable code. Strategy provides a way to encapsulate interchangeable algorithms.

### **Q5. What is the difference between DIP and Dependency Injection?**

DIP is an architectural principle that says high-level business logic should depend on abstractions.

Dependency Injection is a technique used to supply the required dependencies from outside.

### **Q6. Can a React component violate SRP?**

Yes. For example, a component that fetches data, validates forms, calculates business rules, manages permissions, and renders complex UI may have multiple unrelated reasons to change.

We can separate these responsibilities into custom hooks, service modules, utilities, and smaller components.

### **Q7. Does using TypeScript automatically guarantee SOLID?**

No. TypeScript provides interfaces, types, generics, and compile-time checks that help express contracts. However, it cannot guarantee behavioral correctness or good architectural design.

### **Q8. Can SOLID principles introduce overengineering?**

Yes. Applying every principle to every small component can introduce unnecessary abstractions and complexity.

I apply SOLID where there are real responsibilities, changing behaviors, implementation boundaries, or testing needs.

