# **6. Code Reviews & Team Collaboration**

## **6.1 How do you respond to feedback during code reviews?**

I treat code review feedback as an opportunity to improve code quality.

My approach:

1. Understand the reviewer's concern.
2. Ask for clarification if necessary.
3. Evaluate the suggestion technically.
4. Make changes when appropriate.
5. Explain my reasoning when I disagree.
6. Update tests and documentation if needed.
7. Resolve comments before merging.

**Interview-ready answer:**

"I take code review feedback constructively. I focus on the technical reasoning rather than treating comments personally. If I agree, I make the changes. If I have a different approach, I explain the trade-offs and discuss the best solution with the reviewer."

## **6.2 How do you handle technical disagreements within a team?**

I focus on evidence, requirements and long-term maintainability.

For example, two developers disagree about whether to use Context API or Redux.

I would evaluate:

- Number of state consumers.
- Update frequency.
- State complexity.
- Debugging requirements.
- Existing application architecture.
- Testing and maintainability.
- Performance implications.

Then I would compare the options using a small proof of concept if necessary.

I avoid choosing a technology just because it is popular or personally preferred.

**Senior-level answer:**

"I encourage technical discussions based on measurable requirements and trade-offs. When a decision affects the wider architecture, I document the decision and its reasoning so the team has a shared understanding."

## **6.3 What do you evaluate when reviewing another developer's code?**

I review more than whether the code works.

| Area            | What I check                              |
| --------------- | ----------------------------------------- |
| Correctness     | Does it satisfy requirements?             |
| Readability     | Is it easy to understand?                 |
| Architecture    | Does it follow project boundaries?        |
| React           | Are state and effects used appropriately? |
| Performance     | Are there avoidable bottlenecks?          |
| Accessibility   | Keyboard and screen-reader support        |
| Security        | Is untrusted input handled safely?        |
| Error handling  | Are failures handled correctly?           |
| Testing         | Are important scenarios covered?          |
| Maintainability | Can another developer extend it?          |

### **Example review comment**

Instead of:

> This code is bad. Change it.

Write:

> This object is recreated on every render, so the memoized child receives a different reference each time. Could we move the object outside the component or memoize it if profiling confirms this is a performance issue?

Good reviews should be specific, respectful and actionable.

