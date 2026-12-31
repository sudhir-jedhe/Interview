# **8. Senior React Developer – Real-world interview scenarios**

### **Q1. Your React application has multiple components using the same API service. Which pattern would you use?**

**Answer:** I would use an ES Module to export a shared API client. If different components need different implementations, I would inject the service through props or Context.

### **Q2. You have five different payment methods. How would you avoid multiple if-else conditions?**

**Answer:** I would use the Strategy Pattern to encapsulate each payment method's logic and select the appropriate strategy at runtime.

### **Q3. When account balance changes, multiple components need to update. How would you implement this?**

**Answer:** I would use React state management or an external observable store. With an external store, I could use `useSyncExternalStore` to subscribe React components to updates.

### **Q4. How would you make your API service easier to unit test?**

**Answer:** I would apply Dependency Injection. Instead of creating the API client inside the service or component, I would pass it as a dependency. During testing, I could inject a mock implementation.

### **Q5. Is Singleton always a good choice in React applications?**

**Answer:** No. Singleton can be useful for stateless shared services, but global mutable state can make applications difficult to test and maintain. In server-side rendering, shared singleton state can also leak data between user requests.

### **Q6. What is the difference between Factory and Strategy?**

<details><summary>Show Answer</summary>


Factory focuses on object creation. Strategy focuses on selecting interchangeable algorithms or behaviors.

For example, a payment factory creates a UPI or card payment handler, while the Strategy Pattern defines how each payment handler processes a payment.


</details>

### **Q7. Can we combine Factory and Strategy?**

**Answer:** Yes. A Factory can create the appropriate Strategy based on user selection. The application then executes the selected strategy through a common interface.

### **Q8. Which design patterns have you used in React applications?**

<details><summary>Show Answer</summary>


I have used factory-style component registries for dynamic dashboard widgets, strategy-based implementations for configurable business rules, observer-style subscriptions for shared state updates, and dependency injection through props and Context for reusable services.


</details>

