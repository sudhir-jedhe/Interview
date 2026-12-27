# **FR and NFR – Functional Requirements vs Non-Functional Requirements**

In software development, requirements are generally classified into two categories:

1. **FR – Functional Requirements**
2. **NFR – Non-Functional Requirements**

## **1. Functional Requirements (FR)**

Functional requirements describe **what the application should do**.

They define the features, business logic and behavior expected from the application.

**Banking application examples:**

1. User should be able to log in using username and password.
2. User should be able to view account balance.
3. User should be able to transfer money.
4. User should be able to view transaction history.
5. User should be able to filter transactions by date.
6. User should be able to download bank statements.
7. Admin should be able to manage user permissions.

**React implementation example:**

```javascript
function Login() {
  const handleLogin = async () => {
    const response = await loginAPI({
      username: "user",
      password: "password"
    });

    if (response.success) {
      navigate("/dashboard");
    }
  };

  return <button onClick={handleLogin}>Login</button>;
}
```

Here, login functionality is an FR.

## **2. Non-Functional Requirements (NFR)**

Non-functional requirements describe **how well the application should work**.

They define quality attributes, performance expectations, security, scalability and reliability.

**Banking application examples:**

| NFR category    | Requirement                                                        |
| --------------- | ------------------------------------------------------------------ |
| Performance     | Dashboard should load within 2 seconds under defined conditions.   |
| Security        | Sensitive authentication information must be protected.            |
| Scalability     | Application should support 10,000 concurrent users.                |
| Availability    | Application should meet 99.9% availability.                        |
| Reliability     | Application should handle API failures gracefully.                 |
| Usability       | Application should be easy to navigate.                            |
| Accessibility   | Application should support keyboard navigation and screen readers. |
| Compatibility   | Application should work on supported browsers and devices.         |
| Maintainability | Code should follow modular architecture and coding standards.      |

These are examples of measurable NFRs; actual targets must be agreed with stakeholders.

## **3. FR vs NFR – Difference**

| Functional Requirements | Non-Functional Requirements             |
| ----------------------- | --------------------------------------- |
| What the system does    | How well the system works               |
| Business features       | Quality attributes                      |
| Login functionality     | Login response time                     |
| Money transfer          | Secure money transfer                   |
| Transaction history     | Transaction history loading performance |
| Download statement      | Statement download reliability          |
| User permissions        | Security and access control             |

## **4. Real-world interview scenario**

**Question:** BA gives you a requirement to develop a banking dashboard. How do you identify FR and NFR?

**Interview answer:**

"I first understand the business functionality and identify the functional requirements.

For example, users should be able to log in, view account balances, transfer money, view transactions and download statements.

Then I identify the non-functional requirements with the BA, architect and relevant technical teams.

For example:

- Performance: Dashboard should load within the agreed response-time target.
- Security: Authentication and authorization should be properly implemented.
- Scalability: Application should support expected concurrent users.
- Availability: Application should meet the agreed uptime target.
- Reliability: API failures should be handled gracefully.
- Accessibility: UI should follow accessibility standards.

I document both types of requirements in Jira and ensure that functional requirements have acceptance criteria and NFRs have measurable validation criteria.

I also ensure that developers and QA understand both before implementation starts."

## **5. How do you convert FR and NFR into Jira?**

Example: Banking transaction dashboard.

**Functional requirement (FR)**

User Story

As a banking customer, I want to view my transaction history so that I can track my financial activities.

**Acceptance criteria**

- Display transaction date, amount and status.
- Support date filtering.
- Support pagination.
- Show an empty state when no transactions exist.

**Non-functional requirement (NFR)**

Quality Criteria

- Transaction results should load within the agreed performance target.
- Only authorized customers can access their transactions.
- The application should handle API timeouts.
- UI should support keyboard navigation.
- The feature should work on supported browsers.

## **6. Important senior-level interview follow-up questions**

1. How do you gather NFRs from a BA?
2. How do you test performance requirements in React?
3. How do you ensure application scalability?
4. How do you implement security requirements in frontend applications?
5. How do you convert NFRs into measurable acceptance criteria?
6. Who is responsible for defining and approving NFRs?
7. What happens if functional requirements conflict with non-functional requirements?

**Remember this interview line:**

"Functional requirements define what we build, while non-functional requirements define the quality, performance, security and reliability with which we deliver it."

# **Senior React Developer Interview – NFR Follow-up Questions**

These seven questions test whether you understand more than React development. Interviewers want to know whether you can translate business expectations into technical quality standards and ensure the team delivers them.

Let's use a banking dashboard as our running example.

## **1. How do you gather NFRs from a BA?**

**Interview-ready answer:**

"I gather NFRs during requirement-gathering meetings by asking questions about the expected quality, performance, security and reliability of the application.

I don't expect the BA to define every technical detail. I collaborate with the BA, Product Owner, architect, backend team, QA and security team.

I ask questions in these areas:

| Category        | Questions to ask                                   |
| --------------- | -------------------------------------------------- |
| Performance     | How quickly should the dashboard load?             |
| Scalability     | How many concurrent users are expected?            |
| Security        | What authentication and authorization rules apply? |
| Availability    | What uptime is expected?                           |
| Reliability     | What should happen if an API fails?                |
| Compatibility   | Which browsers and devices must be supported?      |
| Accessibility   | What accessibility standards must we follow?       |
| Maintainability | Are there coding and architectural standards?      |

For example, for a banking dashboard, I would clarify expected concurrent users, transaction volume, response-time targets and security requirements.

Then I coordinate with the technical teams to convert those expectations into measurable NFRs and document them in Jira or Confluence."

**Senior-level point:** BA helps capture business expectations; technical teams help define how to achieve and validate them.

## **2. How do you test performance requirements in React?**

**Interview-ready answer:**

"I test React performance at different levels. First, I establish measurable performance targets, then use profiling and browser tools to identify bottlenecks.

My approach includes:

1. Measure initial page load.
2. Analyze JavaScript bundle size.
3. Identify unnecessary component re-renders.
4. Measure API response and rendering time.
5. Test large lists and tables.
6. Check Core Web Vitals.
7. Compare performance before and after optimization.

I use Chrome DevTools, React Profiler, Lighthouse and Web Vitals monitoring.

For example, if a transaction page displays 10,000 records, I check whether rendering all rows causes slow interactions.

I may implement server-side pagination, virtualization, memoization where justified and lazy loading.

Finally, I compare the measurements against the agreed performance targets."

### **Important React performance metrics**

| Metric | What it measures           | Good target   |
| ------ | -------------------------- | ------------- |
| LCP    | Main content loading       | ≤ 2.5 seconds |
| INP    | Interaction responsiveness | ≤ 200 ms      |
| CLS    | Visual layout stability    | ≤ 0.1         |

These are Google's recommended Core Web Vitals thresholds at the 75th percentile of page visits.

## **3. How do you ensure application scalability?**

**Interview-ready answer:**

"I focus on scalability at both frontend architecture and application integration levels.

For a React application, I follow these practices:

**Frontend architecture**

- Feature-based folder structure.
- Reusable and modular components.
- Lazy loading and code splitting.
- Efficient state management using Redux Toolkit or Context API.
- Avoid unnecessary re-renders.
- Virtualization for large datasets.

**API and data management**

- Server-side pagination and filtering.
- API caching where appropriate.
- Avoid duplicate API requests.
- Handle large API responses efficiently.
- Use appropriate error and retry strategies.

**Infrastructure**

- CDN for static assets.
- Load balancing and scalable backend services.
- Monitoring and logging.
- Horizontal scaling where required.

For example, if our banking dashboard needs to support 10,000 concurrent users, I would work with backend and DevOps teams to validate API capacity, infrastructure configuration and load-testing results.

I would also check frontend performance under realistic network and device conditions.

Scalability is not achieved by React alone. It requires coordination across frontend, backend, database and infrastructure."

### **Architecture example**

**React Application**

Lazy loading · Reusable components · State management

**CDN / Load Balancer / API Gateway**

**Backend Services**

Scalable APIs

**Database**

Optimized queries

## **4. How do you implement security requirements in frontend applications?**

**Interview-ready answer:**

"I follow security best practices throughout frontend development, but I understand that frontend security alone cannot protect sensitive data.

My approach includes:

1. **Authentication:** Integrate with a secure backend authentication mechanism.
2. **Authorization:** Implement role-based UI access and protected routes.
3. **Token security:** Prefer secure HttpOnly cookies for session credentials where supported by the architecture.
4. **XSS prevention:** Avoid unsafe HTML injection and sanitize untrusted HTML when necessary.
5. **CSRF protection:** Use appropriate CSRF defenses when cookie-based authentication is used.
6. **HTTPS:** Ensure communication happens over HTTPS.
7. **Sensitive data:** Never expose credentials, secrets or sensitive customer information in frontend code or logs.
8. **Dependency security:** Regularly scan and update vulnerable npm dependencies.
9. **Input validation:** Validate inputs on the frontend for usability and independently on the backend for security.

For example, in a banking application, a customer should not be able to access another customer's transaction history by changing a URL parameter.

I implement appropriate frontend route protection, but the backend must independently verify the authenticated user's identity and account permissions on every protected request.

I also coordinate security testing with the security and QA teams."

**Important interview distinction:**

- Authentication: Who are you?
- Authorization: What are you allowed to access?
- Frontend protection: Improves user experience.
- Backend protection: Enforces actual access control.

## **5. How do you convert NFRs into measurable acceptance criteria?**

**Interview-ready answer:**

"I convert general quality expectations into measurable and testable criteria.

For example, if the business says the banking dashboard should be fast, I don't leave the requirement as simply 'application should load quickly.'

I discuss the expected target, measurement method, test environment and user conditions with the relevant teams.

Then I document the criteria in Jira.

| NFR            | Measurable acceptance criteria                                              |
| -------------- | --------------------------------------------------------------------------- |
| Performance    | LCP should be ≤ 2.5 seconds at the 75th percentile under agreed conditions. |
| Responsiveness | INP should be ≤ 200 ms at the 75th percentile.                              |
| Stability      | CLS should be ≤ 0.1 at the 75th percentile.                                 |
| Security       | Unauthorized API requests must be rejected by the backend.                  |
| Availability   | Service should meet the agreed 99.9% availability target.                   |
| Compatibility  | Application must pass testing on agreed browsers.                           |
| Accessibility  | Key workflows must support keyboard navigation and agreed WCAG criteria.    |
| Reliability    | API timeout must display an appropriate error and recovery option.          |

I work with QA to define test scenarios and with DevOps to configure monitoring.

This ensures that NFRs are not just documentation but are actually verified before release."

### **Example: Convert a vague requirement**

Vague requirement

"The transaction dashboard should load quickly."

Measurable requirement

"The transaction dashboard's Largest Contentful Paint should be no more than 2.5 seconds at the 75th percentile for the agreed production user population."

**How to validate**

- Lighthouse for controlled testing.
- Real User Monitoring for actual user experience.
- Agreed browser, device and network conditions.

## **6. Who is responsible for defining and approving NFRs?**

**Interview-ready answer:**

"NFRs are generally defined collaboratively. No single person is responsible for every NFR.

Different stakeholders contribute based on their responsibilities.

| Stakeholder        | Responsibility                                             |
| ------------------ | ---------------------------------------------------------- |
| Business Analyst   | Captures business quality expectations                     |
| Product Owner      | Prioritizes business requirements                          |
| Solution Architect | Defines architectural and scalability requirements         |
| Frontend Lead      | Defines frontend performance and maintainability standards |
| Backend Lead       | Defines API performance and reliability                    |
| Security Team      | Defines security requirements                              |
| QA Team            | Defines validation and testing strategy                    |
| DevOps Team        | Defines infrastructure, monitoring and availability        |
| Development Team   | Implements and validates requirements                      |

As a Senior React Developer, I contribute to frontend NFRs, identify technical risks, coordinate with other teams and ensure implementation follows agreed standards.

Final approval depends on the organization's governance and the type of requirement."

## **7. What happens if functional requirements conflict with non-functional requirements?**

**Interview-ready answer:**

"If functional and non-functional requirements conflict, I first understand the business priority and technical impact.

I don't independently compromise security, performance or reliability just to complete a functional requirement.

For example, suppose the business wants to display 50,000 banking transactions on a single page.

The functional requirement says all transactions should be available, but the performance requirement says the page should remain responsive.

I would discuss alternative solutions:

1. Server-side pagination.
2. Virtual scrolling.
3. Server-side filtering and sorting.
4. Lazy loading.
5. Exporting large datasets as downloadable reports.

This way, we can satisfy the business requirement without compromising application performance.

If a genuine conflict remains, I document the trade-offs, discuss them with the Product Owner and architect, and get an agreed decision before implementation.

Security and regulatory requirements should not be bypassed without formal authorization and risk assessment."

**Senior-level point:** Don't simply reject business requirements. Find a technically feasible solution that satisfies the business objective while preserving essential quality attributes.

# **Quick interview revision**

| Question               | Key points to remember                                          |
| ---------------------- | --------------------------------------------------------------- |
| 1. Gather NFRs         | Ask about performance, security, availability and scalability   |
| 2. Test performance    | Lighthouse, Chrome DevTools, React Profiler, Web Vitals         |
| 3. Ensure scalability  | Modular architecture, caching, pagination, CDN, backend scaling |
| 4. Frontend security   | Authentication, authorization, XSS, CSRF, HTTPS                 |
| 5. Measurable criteria | Define targets, conditions and validation methods               |
| 6. Responsibility      | BA, PO, Architect, Dev, QA, Security and DevOps                 |
| 7. FR vs NFR conflict  | Analyze trade-offs and agree on a solution                      |

# **Practical senior developer scenario**

Imagine the Product Owner gives you this requirement:

**"Display all customer transactions on one React page. The page should load within two seconds, support 10,000 concurrent users and maintain secure access."**

As a Senior React Developer, you should identify:

- FR: Display customer transactions.
- NFR: Two-second performance target.
- NFR: Scalability for 10,000 concurrent users.
- NFR: Secure customer-specific access.
- Technical solution: Server-side pagination, optimized APIs, caching where appropriate, CDN for static assets and backend authorization.
- Testing: Performance testing, load testing, security testing and React component testing.

**One important interview statement to remember:**

"Whenever I work on a feature, I don't focus only on whether the functionality works. I also ensure that it performs well, is secure, is reliable and can scale with business growth."

This is the difference between thinking like a React developer and thinking like a Senior Software Engineer.
