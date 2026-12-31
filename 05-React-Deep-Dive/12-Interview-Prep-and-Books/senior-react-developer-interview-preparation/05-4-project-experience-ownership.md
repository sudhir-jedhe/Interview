# **4. Project Experience & Ownership**

This section is especially important for senior interviews. Interviewers want to know what you personally delivered, why you made particular decisions, and what changed because of your work.

Your answers should distinguish your actual responsibilities from the overall team's work.

## **4.1 Explain your previous projects, their architecture, and business objectives.**

Use this structure:

1. Project overview.
2. Business objective.
3. Architecture.
4. Technologies.
5. Your responsibilities.
6. Major challenges.
7. Business or technical outcomes.

### **Example: Wealth Management Platform**

Use this as a structure and adjust it to match your actual project.

**Project overview**

"A wealth management platform helps customers manage their financial goals, investments, portfolio performance, insurance and retirement planning."

**Business objective**

- Provide customers with a consolidated financial view.
- Track investments and financial goals.
- Display portfolio performance.
- Help users manage financial information.
- Provide secure access to financial data.

**Possible architecture**

React + TypeScript Frontend

API Gateway / Authentication

Portfolio API

Investment API

Customer API

Reporting API

Backend Services and Databases

**Frontend responsibilities you might describe if accurate:**

- Developed reusable React components.
- Integrated REST APIs.
- Implemented forms and validation.
- Built portfolio dashboards and data visualizations.
- Managed application state.
- Improved rendering and loading performance.
- Collaborated with QA and backend developers.
- Participated in code reviews and releases.

## **4.2 What major technical challenges did you encounter, and how did you resolve them?**

Use the STAR approach:

- **Situation:** What was the problem?
- **Task:** What were you responsible for?
- **Action:** What did you do?
- **Result:** What improved?

### **Example 1: Large transaction table**

**Situation:** A transaction page needed to display a large number of records, and rendering too many rows affected responsiveness.

**Task:** Improve performance without changing the business functionality.

**Action:**

- Investigated rendering with React Profiler.
- Implemented server-side pagination.
- Used list virtualization where appropriate.
- Avoided unnecessary re-renders.
- Optimized filtering and sorting.

**Result:** Reduced unnecessary DOM rendering and improved the table's responsiveness.

### **Example 2: Multiple dependent API calls**

**Situation:** A dashboard required customer information, portfolio data and investment details.

**Action:**

- Identified independent and dependent API calls.
- Executed independent requests in parallel.
- Used cancellation to avoid stale results.
- Added loading and error states.
- Avoided duplicate requests where possible.

Example:

```javascript
const [customer, portfolio] = await Promise.all([
  getCustomer(customerId),
  getPortfolio(customerId),
]);

const investments = await getInvestments(portfolio.id);
```

If one independent request is allowed to fail without blocking the other, consider `Promise.allSettled` or independent query states instead.

### **Example 3: Reusable component architecture**

**Situation:** Multiple screens implemented similar form controls and validation behavior.

**Action:**

- Identified stable common UI behavior.
- Extracted reusable form components.
- Used controlled props and composition.
- Kept domain-specific rules inside feature modules.

**Result:** Reduced duplication and improved consistency across screens.

## **4.3 What were your responsibilities and contributions across different projects?**

A good senior-level answer separates technical contribution from team-level responsibility.

| Area                 | Example responsibility                        |
| -------------------- | --------------------------------------------- |
| Requirement analysis | Clarify acceptance criteria                   |
| Architecture         | Decide component and feature structure        |
| Development          | Build React features and integrations         |
| Code quality         | PR reviews and coding standards               |
| Performance          | Profile and optimize bottlenecks              |
| API collaboration    | Agree on API contracts                        |
| Testing              | Unit and integration tests                    |
| Release              | Support CI/CD and production validation       |
| Teamwork             | Coordinate with QA, backend and product teams |

### **Interview-ready answer**

"Across my projects, I have contributed to frontend architecture, reusable component development, API integration, state management, performance optimization and code reviews. I work with designers, backend developers, QA and product stakeholders to clarify requirements and deliver features end to end.

I also take ownership of technical issues, investigate their root causes, suggest solutions and validate the result after deployment."

Use only responsibilities that genuinely reflect your experience.

