# **9. Common senior-level interview questions**

### **Q1. What is the difference between DRY and KISS?**

> **Answer:**

DRY focuses on avoiding duplicated knowledge and business rules. KISS focuses on keeping implementations simple and understandable.

A solution can follow DRY but still be unnecessarily complicated. We need to balance both.

### **Q2. Does DRY mean creating a reusable component for every repeated JSX element?**

> **Answer:**

No. Reusability should be based on meaningful shared behavior or structure. Creating abstractions for trivial repetition can make code harder to understand.

### **Q3. What is the difference between YAGNI and OCP?**

> **Answer:**

YAGNI says not to implement functionality that is not currently needed. OCP encourages designing appropriate extension points so known or anticipated changes can be added without repeatedly modifying stable code.

They are complementary principles.

### **Q4. Why is composition preferred over inheritance in React?**

> **Answer:**

React encourages component composition through props, children, and reusable hooks. Composition gives components flexibility without creating rigid parent-child inheritance hierarchies.

### **Q5. How do you refactor a large React component?**

> **Answer:**

First, I understand the existing behavior and identify responsibilities. Then I add tests, extract API communication into services, move reusable stateful logic into custom hooks, extract UI into smaller components, and move business calculations into independent utilities. Finally, I verify that the behavior remains unchanged.

### **Q6. Can excessive code reusability become a problem?**

> **Answer:**

Yes. If two pieces of code look similar but represent different business rules, forcing them into one abstraction can create coupling. I prefer sharing code when the underlying responsibility and reasons for change are genuinely the same.

### **Q7. What is the difference between Separation of Concerns and SRP?**

> **Answer:**

Separation of Concerns is a broader architectural approach that separates different areas of functionality. SRP is a design principle that gives a module one cohesive responsibility and one reason to change.

### **Q8. How do you ensure refactoring does not break existing functionality?**

> **Answer:**

I use automated tests, code reviews, incremental changes, API contract validation, and regression testing. I compare behavior before and after refactoring rather than relying only on whether the code compiles.

### **Q9. Should we use useMemo and useCallback everywhere to follow clean code?**

> **Answer:**

No. These hooks introduce complexity and should be used when they provide a meaningful performance benefit or are needed to maintain stable references for a specific dependency. I use React Profiler and measurements to guide optimization.

### **Q10. How do you balance clean code with delivery deadlines?**

> **Answer:**

I prioritize readability, correctness, and maintainability in the areas being changed. I avoid unnecessary rewrites and speculative abstractions. I refactor incrementally, focusing on the code that creates the most maintenance or delivery risk.

