Yes. This is a common question in senior React / Full Stack Developer interviews. The interviewer wants to understand whether you participate only in coding or also contribute to understanding business requirements and planning development.

Based on your experience working with business analysts, developers, QA and managers, and using Jira for task management, you can answer like this:

### **Interview-ready answer**

Yes, I have experience in requirement gathering and requirement analysis.

In my projects, I actively participate in requirement discussions with business analysts, product owners, project managers and other stakeholders to understand business requirements and technical expectations.

My involvement includes:

1. **Requirement Understanding:** Understand business requirements, user expectations and project objectives.
2. **Requirement Analysis:** Identify functional requirements, technical feasibility, dependencies and potential challenges.
3. **Clarification:** Discuss unclear requirements with business analysts and stakeholders before starting development.
4. **Technical Breakdown:** Break requirements into smaller development tasks and identify reusable components, API dependencies and implementation approaches.
5. **JIRA Documentation:** We use Jira to manage requirements through Epics, User Stories, Tasks, Subtasks and Bugs.
6. **Acceptance Criteria:** Ensure each user story has clear acceptance criteria and expected outcomes.
7. **Estimation and Planning:** Participate in story-point estimation and sprint planning with the development team.
8. **Development and Validation:** Coordinate with developers and QA to ensure the implementation meets the agreed requirements.

I also participate in sprint reviews and requirement clarification meetings whenever business requirements change or additional scenarios need to be addressed.

### **Practical example: Banking dashboard**

Suppose the business team requests a new **Transaction History** feature.

| Requirement             | Jira documentation                              |
| ----------------------- | ----------------------------------------------- |
| Business requirement    | Customer should view transaction history        |
| Epic                    | Transaction Management                          |
| User Story              | View account transactions                       |
| Functional requirements | Date filter, amount, transaction type           |
| API dependency          | GET `/api/transactions`                         |
| Acceptance criteria     | Display transactions with pagination            |
| Technical tasks         | React UI, API integration, filters, unit tests  |
| QA scenarios            | Empty response, API failure, invalid date range |

**Example Jira user story:**

**User Story: View Transaction History**

As a banking customer, I want to view my account transaction history so that I can track my financial activities.

**Acceptance Criteria:**

- Customer should see a list of transactions.
- Customer should be able to filter transactions by date range.
- Customer should be able to filter by transaction type.
- The application should support pagination.
- Display a meaningful message when no transactions are available.
- Display an appropriate error message if the API fails.
- Only authorized customers should access their own transactions.

**Technical Tasks:**

1. Develop reusable React transaction table component.
2. Integrate transaction history API.
3. Implement date and transaction-type filters.
4. Implement pagination.
5. Handle loading, empty and error states.
6. Write unit tests.
7. Perform integration testing.

### **Follow-up questions the interviewer may ask**

1. What is the difference between an Epic, User Story and Task in Jira?
2. How do you write acceptance criteria?
3. What happens when requirements change during a sprint?
4. How do you handle unclear or incomplete requirements?
5. How do you estimate development tasks?
6. How do you ensure developers and QA understand the same requirements?
7. What is the difference between functional and non-functional requirements?

**My recommendation:** For a senior developer interview, emphasize that you don't just receive Jira tickets and start coding. You participate in requirement clarification, technical analysis, estimation, task breakdown and delivery.

These are important **Senior React Developer interview questions** because interviewers want to know whether you understand the complete software development lifecycle, not just frontend coding.

I'll explain each with practical examples from a banking dashboard project and provide interview-ready answers.

# **1. What is the difference between an Epic, User Story and Task in Jira?**

They represent different levels of work in Agile project management.

**EPIC**

Large business requirement

Transaction Management

**User Story 1**

View transactions

**User Story 2**

Filter transactions

Develop React UI

Task

Integrate API

Task

Implement filters

Task

Write unit tests

Task

| Item       | Meaning                      | Example                   |
| ---------- | ---------------------------- | ------------------------- |
| Epic       | Large business functionality | Transaction Management    |
| User Story | Specific user requirement    | View transaction history  |
| Task       | Technical work required      | Develop transaction table |
| Subtask    | Smaller piece of a task      | Implement pagination      |

**Interview-ready answer:**

An Epic represents a large business requirement that can be divided into multiple user stories. A User Story describes functionality from the user's perspective. Tasks represent the technical activities required to implement that story.

As a React developer, I work with business analysts to understand user stories and break them into frontend development, API integration, testing and other technical tasks.

# **2. How do you write acceptance criteria?**

Acceptance criteria define the conditions that must be satisfied for a user story to be considered complete.

I generally use the **Given – When – Then** format.

Example: Banking transaction history.

**User Story:**

As a banking customer, I want to view my transaction history so that I can track my financial activities.

**Acceptance criteria:**

| Given                       | When                    | Then                             |
| --------------------------- | ----------------------- | -------------------------------- |
| Customer is logged in       | Opens transactions page | Transactions are displayed       |
| Transactions are available  | Page loads              | Transaction list appears         |
| No transactions exist       | Customer opens the page | No transactions message appears  |
| API fails                   | Customer opens the page | Error message appears            |
| Customer selects date range | Applies filter          | Matching transactions appear     |
| Customer changes page       | Clicks Next             | Next set of transactions appears |

Example in Given–When–Then format:

```plaintext
Given:
Customer is logged into the banking application.

When:
Customer opens the transaction history page.

Then:
The application should display the customer's
transactions with date, description, amount
and transaction status.
```

**Interview-ready answer:**

I write acceptance criteria in collaboration with the business analyst or product owner. I prefer Given–When–Then because it clearly defines the initial condition, user action and expected result.

I also consider positive scenarios, negative scenarios, validation, API failures, empty responses and authorization requirements.

# **3. What happens when requirements change during a sprint?**

Requirements can change because of business priorities, regulatory changes, customer feedback or technical dependencies.

I follow a controlled process.

1. **Understand the change**

   Discuss the updated requirement with the business analyst or product owner.
2. **Analyze the impact**

   Identify affected React components, APIs, existing functionality, tests and dependencies.
3. **Estimate additional effort**

   Discuss the extra development and testing effort with the team.
4. **Discuss sprint priority**

   The product owner and team decide whether to replace existing sprint scope, defer the change or handle it separately.
5. **Update Jira**

   Update the user story, acceptance criteria, tasks and estimates.
6. **Communicate and implement**

   Inform developers and QA, implement the agreed change and validate it.

**Real-world example:**

Initially, the transaction page supports date filtering.

During the sprint, the business team requests an additional transaction-type filter.

Impact:

- Update filter UI.
- Modify API query parameters.
- Handle combined filters.
- Update unit and integration tests.
- Update acceptance criteria.

**Interview-ready answer:**

When requirements change during a sprint, I first understand the business reason and analyze the technical impact. I discuss the additional effort and priorities with the product owner and team. Once agreed, we update Jira and acceptance criteria, communicate the change to QA and implement it.

I avoid silently adding scope because it can affect sprint commitments and delivery timelines.

# **4. How do you handle unclear or incomplete requirements?**

I don't start implementation based on assumptions, particularly for banking applications.

I follow these steps:

1. Identify missing information.
2. Prepare specific clarification questions.
3. Discuss them with the BA or product owner.
4. Document the agreed behavior in Jira.
5. Update acceptance criteria.
6. Get confirmation before implementation.

**Example:**

Requirement: Display account balance.

This requirement is incomplete.

Questions I would ask:

- Should we display available balance or ledger balance?
- Should balances be displayed in multiple currencies?
- How should negative balances be displayed?
- What happens if the balance API fails?
- Should users see balances for all accounts or only selected accounts?
- What authorization rules apply?

**Interview-ready answer:**

When requirements are unclear, I identify the gaps and discuss them with the business analyst or product owner. I ask questions around business rules, validations, API behavior, error scenarios and user expectations. I document the clarified requirements and acceptance criteria in Jira before starting development.

# **5. How do you estimate development tasks?**

I participate in estimation using **Story Points** or effort-based estimation, depending on the team's Agile process.

I consider:

- Complexity of the requirement.
- Development effort.
- API dependencies.
- Reusability of existing components.
- Testing effort.
- Technical risks.
- Dependencies on other teams.

### **Example: Transaction history feature**

| Development activity      | Estimated hours |
| ------------------------- | --------------- |
| Requirement analysis      | 2               |
| UI development            | 6               |
| API integration           | 4               |
| Filters and pagination    | 5               |
| Error handling            | 2               |
| Unit testing              | 3               |
| QA support and bug fixing | 3               |
| **Total**                 | **25 hours**    |

Illustrative estimate, not a universal benchmark.

### **What are Story Points?**

Story Points represent relative effort, complexity and uncertainty rather than exact hours.

Example:

| Story                        | Points |
| ---------------------------- | ------ |
| Display account summary      | 2      |
| Transaction history          | 5      |
| Advanced transaction filters | 8      |
| Complex investment analytics | 13     |

Teams may use Fibonacci numbers: 1, 2, 3, 5, 8, 13.

**Interview-ready answer:**

I first understand the requirement and break it into smaller technical tasks. Then I evaluate complexity, dependencies, API integration, testing and risks. I participate in team estimation using story points or hours. If a task is too large or uncertain, I recommend breaking it into smaller user stories.

# **6. How do you ensure developers and QA understand the same requirements?**

Communication and documentation are important.

I follow a shared understanding process.

| Activity               | Developer responsibility       | QA responsibility            |
| ---------------------- | ------------------------------ | ---------------------------- |
| Requirement discussion | Understand implementation      | Understand expected behavior |
| Acceptance criteria    | Validate technical feasibility | Identify test scenarios      |
| API contract           | Understand request/response    | Validate API scenarios       |
| Development            | Implement functionality        | Prepare test cases           |
| Code completion        | Perform unit testing           | Start functional testing     |
| Defect resolution      | Fix identified issues          | Retest and validate          |

### **Practical example**

Requirement: Customer can filter transactions by date.

Developer understands:

- Add date picker.
- Send start and end dates to API.
- Display filtered records.

QA understands:

- Valid date range.
- Invalid date range.
- Start date greater than end date.
- No matching records.
- API failure.
- Time-zone and date-boundary behavior.

Both should agree on expected behavior before implementation.

**Interview-ready answer:**

I ensure developers and QA participate in requirement clarification and refinement meetings. We maintain acceptance criteria and API contracts in Jira or linked documentation. Developers use them for implementation, while QA uses the same criteria to prepare test cases. We also discuss edge cases before development to avoid different interpretations.

# **7. What is the difference between functional and non-functional requirements?**

This is a very common interview question.

**Functional requirements** describe what the application should do.

**Non-functional requirements** describe how well the application should perform and what quality, security and reliability constraints it must satisfy.

### **Banking dashboard example**

| Functional requirements    | Non-functional requirements                              |
| -------------------------- | -------------------------------------------------------- |
| Customer can log in        | Authentication must be secure                            |
| View account balance       | Balance should load within the agreed performance target |
| View transactions          | Application should support expected concurrent users     |
| Filter transactions        | Filtering should respond quickly                         |
| Download account statement | Download should be reliable                              |
| Transfer funds             | Transactions must be authorized and auditable            |

### **Common non-functional requirement categories**

1. **Performance:** Application response time and rendering speed.
2. **Security:** Authentication, authorization and data protection.
3. **Scalability:** Support increased users and traffic.
4. **Availability:** Application uptime.
5. **Reliability:** Handle failures gracefully.
6. **Accessibility:** Support keyboard and assistive technologies.
7. **Maintainability:** Easy to modify and extend.
8. **Compatibility:** Support required browsers and devices.

**Interview-ready answer:**

Functional requirements describe the business features and operations that an application must provide. Non-functional requirements define quality attributes such as performance, security, scalability, availability and maintainability.

For example, displaying account transactions is a functional requirement, whereas loading the transaction page within an agreed response time and protecting customer information are non-functional requirements.

# **Senior developer interview: Real-world scenario**

Let's check your understanding with a practical banking project scenario.

**Test your knowledge**

0/7 answered

**1. The business team wants a complete transaction management module. What Jira item should represent this large requirement?**

Task

Epic

Subtask

Bug

**2. A user story says customers can transfer funds. What defines when the story is considered complete?**

Commit message

Story points

Acceptance criteria

Branch name

**3. A new requirement arrives halfway through a sprint. What should you do first?**

Immediately start coding

Analyze impact and discuss priority with the product owner

Ignore the request

Extend the sprint yourself

**4. The requirement says 'show account balance' but does not clarify which balance. What should you do?**

Assume available balance

Ask the BA or product owner for clarification

Choose randomly

Skip the requirement

**5. What do story points primarily represent?**

Exact coding hours

Developer salary

Relative complexity, effort and uncertainty

Number of files

**6. How should QA understand the expected behavior?**

Only from developer conversations

From shared requirements and acceptance criteria

By guessing from UI

After production deployment

**7. Which is a non-functional requirement?**

Customer can view transactions

Customer can filter by date

Application meets an agreed response-time target

Customer can download a statement

Submit answers

**My advice for your senior React interview:** Be ready to explain how you translate a business requirement into a Jira Epic, user story, acceptance criteria, technical tasks, React implementation and QA test scenarios. That demonstrates ownership beyond frontend coding.

Let's understand this through a complete real-world example from a **Banking Dashboard project**.

Imagine the business team asks:

> We want customers to view their account transactions, filter transactions by date and type, and download transaction statements.

As a Senior React Developer, your responsibility is to convert this business requirement into technical implementation and deliver it successfully.

# **1. Understand the business requirement**

First, arrange a requirement discussion with:

- Product Owner
- Business Analyst (BA)
- UI/UX Designer
- Backend Developer
- QA Engineer
- React Developer

Ask questions to understand the expected functionality.

| Question                           | Clarification                     |
| ---------------------------------- | --------------------------------- |
| Who can access transactions?       | Authenticated customers           |
| What information is displayed?     | Date, description, amount, status |
| Can customers filter?              | Date range and transaction type   |
| Is pagination required?            | Yes                               |
| Can customers download statements? | Yes, PDF                          |
| What if API fails?                 | Display an error message          |
| What if no transactions exist?     | Display an empty state            |

The output is a clarified business requirement.

# **2. Create an Epic in Jira**

The BA or Product Owner generally creates the Epic, although a senior developer may contribute to its definition.

**Jira Epic**

EPIC

## **Transaction Management**

**Description**

Develop a transaction management module that allows banking customers to view, search, filter and download their account transaction history.

**Business value**

Customers can independently monitor their financial activities without contacting customer support.

**Priority:** High

**Components:** React Frontend, Transaction API

# **3. Break the Epic into User Stories**

Now divide the large requirement into smaller user-focused requirements.

| Story ID | User Story                             |
| -------- | -------------------------------------- |
| US-101   | View transaction history               |
| US-102   | Filter transactions by date            |
| US-103   | Filter transactions by type            |
| US-104   | Navigate transactions using pagination |
| US-105   | Download transaction statement         |

Example Jira user story:

**US-101**

Story

**View transaction history**

As a banking customer, I want to view my account transactions so that I can monitor my financial activities.

**Priority:** High

**Story points:** 5

**Epic:** Transaction Management

# **4. Write acceptance criteria**

Before coding, define exactly how the functionality should work.

For US-101:

| Scenario                        | Expected result                |
| ------------------------------- | ------------------------------ |
| Customer opens transaction page | Show transaction list          |
| API returns records             | Display transaction details    |
| API returns empty array         | Show No Transactions Found     |
| API returns error               | Show error message             |
| API is loading                  | Show loading indicator         |
| Customer is unauthorized        | Redirect or show access denied |

Example using Given–When–Then:

```plaintext
Given:
Customer is authenticated.

When:
Customer opens the transaction history page.

Then:
The application should display transactions
with date, description, amount and status.

And:
If no transactions are available,
display an appropriate empty-state message.
```

Acceptance criteria should also define relevant security, validation and accessibility expectations.

# **5. Break User Stories into Technical Tasks**

This is where your contribution as a Senior React Developer becomes important.

For US-101, create technical tasks in Jira.

**US-101: View transaction history**

5 points

**Technical tasks**

**TASK-101: Create transaction page UI**

React component and responsive layout

**TASK-102: Create transaction table**

Reusable table with transaction columns

**TASK-103: Integrate transaction API**

API service and response handling

**TASK-104: Implement loading and error states**

Loading, empty, error and success states

**TASK-105: Write unit tests**

Test rendering and API scenarios

Additional stories can have their own tasks for filters, pagination and statement downloads.

# **6. Translate technical tasks into React implementation**

Now let's implement the feature.

### **Step A: Create the folder structure**

```plaintext
src/
├── features/
│   └── transactions/
│       ├── TransactionPage.jsx
│       ├── TransactionTable.jsx
│       ├── TransactionFilters.jsx
│       ├── TransactionPagination.jsx
│       └── useTransactions.js
├── services/
│   └── transactionService.js
└── App.jsx
```

### **Step B: Create API service**

`services/transactionService.js`

```javascript
const API_URL = import.meta.env.VITE_API_BASE_URL;

export async function fetchTransactions(params = {}) {
  const query = new URLSearchParams(params);

  const response = await fetch(
    `${API_URL}/transactions?${query}`,
    {
      credentials: "include"
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch transactions");
  }

  return response.json();
}
```

The backend must independently authenticate the customer and enforce account-level authorization. Never trust a customer ID supplied by the frontend.

### **Step C: Create a custom hook**

`useTransactions.js`

```javascript
import { useEffect, useState } from "react";
import { fetchTransactions } from "../../services/transactionService";

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadTransactions() {
      try {
        setLoading(true);
        setError("");

        const data = await fetchTransactions();

        if (!Array.isArray(data)) {
          throw new Error("Invalid API response");
        }

        if (!ignore) {
          setTransactions(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadTransactions();

    return () => {
      ignore = true;
    };
  }, []);

  return { transactions, loading, error };
}
```

### **Step D: Create transaction table**

`TransactionTable.jsx`

```javascript
export default function TransactionTable({ transactions }) {
  if (!transactions.length) {
    return <p>No transactions found.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Description</th>
          <th>Amount</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {transactions.map((item) => (
          <tr key={item.id}>
            <td>{item.date}</td>
            <td>{item.description}</td>
            <td>{item.amount}</td>
            <td>{item.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

### **Step E: Create transaction page**

`TransactionPage.jsx`

```javascript
import { useTransactions } from "./useTransactions";
import TransactionTable from "./TransactionTable";

export default function TransactionPage() {
  const { transactions, loading, error } = useTransactions();

  if (loading) {
    return <p>Loading transactions...</p>;
  }

  if (error) {
    return <p>Unable to load transactions.</p>;
  }

  return (
    <div>
      <h1>Transaction History</h1>

      <TransactionTable
        transactions={transactions}
      />
    </div>
  );
}
```

This is the basic implementation. Filters, pagination and statement downloads would be delivered through the other user stories.

# **7. Prepare QA test scenarios**

Once development is complete, QA uses the same acceptance criteria to validate the implementation.

| Test case                      | Expected result                 |
| ------------------------------ | ------------------------------- |
| Open transaction page          | Page loads                      |
| API returns 10 records         | All 10 records displayed        |
| API returns empty array        | Empty-state message             |
| API returns 500                | Error message                   |
| API takes time to respond      | Loading indicator               |
| API returns unauthorized       | Access denied or login flow     |
| Refresh transaction page       | Page loads correctly            |
| Transaction amount is negative | Correct debit formatting        |
| Customer changes date filter   | Matching transactions displayed |

QA should also verify that one customer cannot access another customer's transactions by manipulating request parameters.

# **8. Complete Jira workflow**

Here is how the complete development lifecycle looks:

## **Requirement to Production**

1. **Requirement Gathering**

   BA, Product Owner and development team discuss business needs.
2. **Epic Creation**

   Transaction Management.
3. **User Story Creation**

   View, filter, paginate and download transactions.
4. **Acceptance Criteria**

   Document expected behavior and edge cases.
5. **Technical Breakdown**

   React UI, API integration, testing and implementation tasks.
6. **Sprint Planning**

   Estimate story points and assign tasks.
7. **Development**

   Implement React components, hooks and API integration.
8. **Code Review**

   Raise pull request, review code and merge changes.
9. **QA Testing**

   Functional, negative, integration and regression testing.
10. **Deployment**

    Release to production after required approvals.

# **9. How to explain this in your senior developer interview**

This is the answer I recommend practising:

In my projects, I participate in requirement gathering and analysis along with business analysts, product owners and other stakeholders.

For example, if the business team requests a transaction management module, I first understand the business objective, user expectations, validations, API dependencies and edge cases.

The requirement is organized in Jira as an Epic, and we break it down into smaller user stories such as viewing transactions, filtering, pagination and downloading statements.

I collaborate with the BA and QA team to define acceptance criteria using the Given–When–Then approach.

From the React development perspective, I further break the stories into technical tasks such as UI development, reusable component creation, API integration, state management, error handling and unit testing.

During sprint planning, I participate in estimation and task allocation. Once development is complete, I raise pull requests, participate in code reviews and coordinate with QA for functional and integration testing.

Finally, we validate the acceptance criteria, resolve defects and coordinate deployment.

My responsibility is not limited to implementing React components. I also ensure that the delivered functionality meets the actual business requirement.

# **10. Practice: Your turn as a Senior React Developer**

Let's test your ability to convert business requirements into technical work.

**Scenario:** The banking business team asks:

"Customers should be able to transfer money from one account to another using the banking dashboard."

Imagine you are attending the requirement-gathering meeting.

**Requirement analysis exercise**

0/5 answered

**1. What would you clarify first?**

Start creating React components

Understand transfer rules, users, limits and authorization

Create a CSS design

Write API code

**2. What would you create in Jira for the complete fund-transfer functionality?**

Only a subtask

An Epic

A bug

A commit

**3. Which acceptance criterion is most important?**

Button should be blue

Only authorized customers can transfer within permitted limits

Use React hooks

Use CSS Grid

**4. Which React technical tasks would you identify?**

Transfer form, validation, API integration, status handling and tests

Only create a button

Only update CSS

Only add a route

**5. What should QA verify?**

Only successful transfers

Successful, failed, duplicate, unauthorized and insufficient-funds scenarios

Only page colors

Only browser refresh

Submit answers

**Next skill to master:** Learn how to conduct a requirement-gathering meeting yourself: what questions to ask the BA, what questions to ask the backend developer, how to identify missing requirements, and how to document the final decisions in Jira.

# **How to conduct a requirement-gathering meeting as a Senior React Developer**

As a Senior React Developer, you should be able to lead a requirement discussion, clarify business expectations, identify technical dependencies, coordinate with QA and document the final decisions in Jira.

Let's practise this using a real-world **Banking Fund Transfer feature**.

## **1. Understand your role in the meeting**

Imagine the Product Owner gives you this requirement:

> Customers should be able to transfer money from their savings account to another bank account using our banking dashboard.

You are responsible for understanding what needs to be built before development starts.

Your meeting participants:

| Participant                  | Responsibility                                                |
| ---------------------------- | ------------------------------------------------------------- |
| Product Owner                | Explains business objective and priority                      |
| Business Analyst             | Explains business rules and requirements                      |
| Senior React Developer (you) | Clarifies UI, frontend architecture and technical feasibility |
| Backend Developer            | Explains APIs, validations and backend dependencies           |
| UI/UX Designer               | Explains screens, layouts and user journeys                   |
| QA Engineer                  | Identifies test scenarios and edge cases                      |
| Scrum Master                 | Facilitates Agile process and removes blockers                |

**Your goal:** By the end of the meeting, everyone should have the same understanding of the feature, expected behavior, dependencies and acceptance criteria.

## **2. How to conduct the meeting step by step**

## **Suggested 45-minute meeting agenda**

**5 minutes**

**1. Business objective**

Understand why the feature is required.

**10 minutes**

**2. Business requirements**

Clarify users, rules, validations and workflows.

**10 minutes**

**3. UI and technical discussion**

Discuss screens, APIs and frontend architecture.

**10 minutes**

**4. Edge cases and QA**

Identify failures, security and test scenarios.

**5 minutes**

**5. Dependencies and estimation**

Discuss ownership, complexity and blockers.

**5 minutes**

**6. Recap and decisions**

Confirm requirements and Jira updates.

## **3. Questions to ask the Business Analyst (BA)**

The BA understands the business requirements. Your job is to convert those requirements into implementable functionality.

For the fund-transfer feature, ask the following questions.

### **A. Business objective and user journey**

1. Why does the business need this feature?
2. Which customers can use fund transfer?
3. Can customers transfer between their own accounts?
4. Can customers transfer money to another bank account?
5. Is beneficiary registration required before transferring?
6. What is the expected user journey from login to transfer confirmation?

### **B. Business rules and validations**

1. What is the minimum transfer amount?
2. What is the maximum transfer amount?
3. Is there a daily transaction limit?
4. Are there any transaction charges?
5. What happens if the account has insufficient balance?
6. Can customers transfer money on weekends and holidays?
7. Is OTP or another authentication step required?
8. Can customers cancel a transaction after submitting it?

### **C. UI/UX requirements**

 1. Which fields should appear on the transfer form?
 2. Should the source account be preselected?
 3. Should the customer see a confirmation screen before submitting?
 4. What should happen after successful transfer?
 5. Should the customer be able to download a receipt?
 6. What messages should appear for failed transactions?

### **D. Access and security**

 1. Which customer roles are allowed to transfer funds?
 2. Should additional authentication be required for large transfers?
 3. What happens when a user's session expires?
 4. Are there any regulatory or audit requirements?

**Senior developer tip:** Don't simply ask, "What fields do you want on the screen?" Understand the business rules behind each field.

For example, a transfer amount field is not just a textbox. It involves minimum and maximum limits, decimal precision, currency, validation messages and server-side enforcement.

## **4. Questions to ask the Backend Developer**

Once the business requirement is understood, discuss the technical contract with the backend developer.

Your objective is to understand what APIs are available and what the React application needs to send and receive.

### **A. API contract**

Ask:

1. Which API will initiate the fund transfer?
2. What is the HTTP method?
3. What request parameters are required?
4. What is the expected response structure?
5. Is the API synchronous or asynchronous?
6. What authentication mechanism is used?
7. Is pagination required for transaction history?

Example API discussion:

**Fund Transfer API**

POST

`POST /api/transfers`\
**Request example**

```json
{
  "sourceAccountId": "ACC1001",
  "beneficiaryId": "BEN2001",
  "amount": 5000,
  "currency": "INR",
  "remarks": "Monthly payment",
  "idempotencyKey": "unique-request-key"
}
```

**Illustrative success response**

```json
{
  "transactionId": "TXN12345",
  "status": "SUCCESS",
  "message": "Transfer completed"
}
```

Example contract only. Actual field names and behavior must be agreed with the backend team.

### **B. API error handling**

Ask the backend developer:

- What happens when the account balance is insufficient?
- What response is returned when the beneficiary is invalid?
- How are validation errors structured?
- What happens when the API times out?
- How do we identify duplicate transfer requests?
- Can a request time out even though the transfer was successfully processed?
- How can the frontend retrieve the final transaction status?

Example error response:

```json
{
  "code": "INSUFFICIENT_BALANCE",
  "message": "Insufficient account balance",
  "details": {
    "field": "amount"
  }
}
```

In React, you can map the backend error code to a user-friendly message.

```javascript
const errorMessages = {
  INSUFFICIENT_BALANCE:
    "You do not have sufficient balance.",

  INVALID_BENEFICIARY:
    "Please select a valid beneficiary.",

  LIMIT_EXCEEDED:
    "Daily transfer limit exceeded."
};
```

### **C. Technical dependencies**

Also clarify:

| Question                                 | Why it matters                         |
| ---------------------------------------- | -------------------------------------- |
| Is the API already available?            | Development dependency                 |
| Is Swagger documentation available?      | Understand API contract                |
| Is a mock API available?                 | Frontend development can start earlier |
| Is there a development environment?      | Integration testing                    |
| Are there rate limits?                   | Prevent excessive requests             |
| Is there a transaction status API?       | Handle pending transfers               |
| Is there a webhook or polling mechanism? | Track asynchronous status updates      |

**Important banking scenario:** If a transfer request times out, don't automatically retry it with a new request identifier. The original transfer might have succeeded. Discuss idempotency and transaction-status reconciliation with the backend team.

## **5. Questions to ask the UI/UX Designer and QA**

### **UI/UX Designer**

- Is there an approved Figma design?
- What happens when the user selects a source account?
- Should the form show the available balance?
- What are the validation message designs?
- Is there a confirmation screen?
- What should the pending and failed states look like?
- Is the design responsive?
- Are accessibility requirements documented?

### **QA Engineer**

- What are the positive test scenarios?
- What are the negative test scenarios?
- How should API failures be tested?
- What happens when the user double-clicks Submit?
- How do we test expired sessions?
- How do we validate transaction limits?
- What happens if the user refreshes the confirmation page?
- How do we test pending transaction status?

Involve QA during requirement gathering, not just after development.

## **6. How to identify missing requirements**

This is one of the most important responsibilities of a senior developer.

A requirement may sound simple but contain many hidden scenarios.

For example:

**Business requirement:** Customer can transfer money.

Ask yourself what could go wrong.

**Requirement gap analysis**

Questions you should resolve before development

**User scenarios**

Who can transfer? Own accounts or external beneficiaries?

**Validation**

Minimum, maximum, daily limits and insufficient balance?

**API behavior**

Success, failure, timeout and pending responses?

**Security**

Authentication, authorization, OTP and session expiry?

**Duplicate requests**

What if Submit is clicked twice?

**Network failure**

What if the network disconnects after submission?

**Audit**

How are transfer details and status recorded?

**Accessibility**

Can the form be used with keyboard and screen readers?

### **Use a requirement clarification tracker**

For every unanswered question, record its status.

| Question                     | Owner         | Status    |
| ---------------------------- | ------------- | --------- |
| Maximum transfer limit       | BA            | Pending   |
| OTP requirement              | Product Owner | Confirmed |
| Transfer API contract        | Backend       | Pending   |
| Figma confirmation           | Designer      | Confirmed |
| Pending transaction behavior | BA + Backend  | Pending   |

Use three statuses:

- Confirmed – decision is agreed.
- Pending – clarification required.
- Out of scope – explicitly excluded from this release.

**Never silently make business decisions yourself.** Record assumptions, assign an owner and get confirmation.

## **7. How to document everything in Jira**

After the meeting, convert the agreed requirements into Jira issues.

Here is how I would structure the fund-transfer feature.

### **Jira hierarchy**

EPIC

**Fund Transfer Management**

Complete banking fund-transfer functionality

**US-101**

Story

Select source and beneficiary accounts

**US-102**

Story

Enter and validate transfer amount

**US-103**

Story

Review and confirm transfer

**US-104**

Story

Display transfer status

**US-105**

Story

Download transfer receipt

### **Example Jira User Story**

**US-103: Review and confirm transfer**

Story

**Description**

As a banking customer, I want to review my transfer details before confirming the transaction so that I can verify the information before submitting.

**Acceptance Criteria**

1. Display source account details.
2. Display beneficiary details.
3. Display transfer amount and currency.
4. Display applicable transaction charges.
5. Customer must explicitly confirm before submission.
6. Prevent accidental duplicate submissions.
7. Display an appropriate transaction status.

**Dependencies**

- Transfer API
- Beneficiary API
- Approved Figma design
- Authentication service

**Priority:** High

### **Break it into React technical tasks**

| Task   | Description                                |
| ------ | ------------------------------------------ |
| FE-101 | Develop transfer form                      |
| FE-102 | Implement form validation                  |
| FE-103 | Integrate beneficiary API                  |
| FE-104 | Integrate transfer API                     |
| FE-105 | Develop confirmation screen                |
| FE-106 | Handle success, failure and pending states |
| FE-107 | Implement duplicate-submit protection      |
| FE-108 | Write unit tests                           |

### **Document meeting decisions**

I recommend maintaining a Jira meeting comment or a linked requirement document with the following information:

# Requirement Gathering Meeting – Fund Transfer

**Feature:** Fund Transfer Management

**Objective:**\
Allow authenticated banking customers to transfer money to registered beneficiaries.

**Business Decisions:**

- Customers must be authenticated.
- Only registered beneficiaries can receive transfers.
- Transfer amount must comply with configured transaction limits.
- Customer must review transfer details before confirmation.
- Transfer status must be displayed after submission.

**Technical Decisions:**

- React will be used for frontend implementation.
- Backend team will provide the transfer API.
- Frontend will integrate with the agreed API contract.
- API errors will be mapped to user-friendly messages.
- Duplicate submissions will be prevented using backend-supported idempotency.

**Open Questions:**

- What is the maximum daily transfer limit?
- Is OTP mandatory for every transfer?
- What is the expected behavior for pending transactions?

**Dependencies:**

- Backend API contract
- Figma design
- Authentication integration

**Action Items:**

- BA: Confirm business limits and OTP rules.
- Backend: Share Swagger documentation and API response structure.
- UI/UX: Finalize transfer screens.
- QA: Prepare positive and negative test scenarios.
- Frontend: Prepare React component architecture.

**Next Step:**\
Update Jira stories and acceptance criteria after pending decisions are confirmed.

## **8. Connect Jira requirements to React implementation**

As a senior developer, you should be able to translate each requirement into an implementation plan.

For example:

| Business requirement  | React implementation       |
| --------------------- | -------------------------- |
| Select source account | `AccountSelector.jsx`      |
| Select beneficiary    | `BeneficiarySelector.jsx`  |
| Enter amount          | `TransferAmountForm.jsx`   |
| Validate amount       | `useTransferValidation.js` |
| Review details        | `TransferConfirmation.jsx` |
| Submit transaction    | `transferService.js`       |
| Display result        | `TransferStatus.jsx`       |
| Download receipt      | `DownloadReceipt.jsx`      |

Suggested architecture:

```plaintext
src/
├── features/
│   └── fund-transfer/
│       ├── components/
│       │   ├── AccountSelector.jsx
│       │   ├── BeneficiarySelector.jsx
│       │   ├── TransferAmountForm.jsx
│       │   ├── TransferConfirmation.jsx
│       │   └── TransferStatus.jsx
│       ├── hooks/
│       │   └── useFundTransfer.js
│       ├── services/
│       │   └── transferService.js
│       └── FundTransferPage.jsx
└── shared/
    ├── components/
    └── services/
```

This gives developers a clear technical implementation plan.

## **9. How to close the meeting professionally**

Before ending the meeting, summarize the decisions.

You can say:

Before we close, let me summarize our understanding.

We have agreed on the fund-transfer user journey, business validations, authentication requirements and expected transaction statuses.

From the frontend side, we will implement the transfer form, validation, confirmation screen and transaction status handling.

The backend team will share the API contract and clarify the pending transaction behavior.

The BA will confirm the daily transaction limits and OTP requirements.

QA will prepare test scenarios based on the agreed acceptance criteria.

I will update the technical tasks and dependencies in Jira after the remaining clarifications are confirmed.

Please let me know if I have missed anything or if there are any additional business scenarios we should consider.

## **10. Senior developer interview answer**

**Question: How do you conduct requirement-gathering meetings?**

As a Senior React Developer, I actively participate in requirement-gathering and clarification meetings with business analysts, product owners, backend developers, UI/UX designers and QA engineers.

I start by understanding the business objective and user journey. Then I ask the BA about business rules, validations, user roles and expected functionality.

With backend developers, I discuss API contracts, request and response structures, authentication, error handling and technical dependencies.

I also involve QA to identify positive scenarios, negative scenarios and edge cases early in the development lifecycle.

During the discussion, I identify missing requirements and maintain a clarification tracker with owners and status.

Once requirements are finalized, I help break the Epic into user stories and technical tasks, define acceptance criteria, estimate the development effort and document the decisions in Jira.

Before starting development, I ensure that developers and QA have a common understanding of the requirements.

My focus is to minimize assumptions, reduce rework and deliver functionality that meets business expectations.

## **11. Test yourself: Can you lead the meeting?**

Imagine you are leading the meeting for this requirement:

**"Customers should be able to download their monthly bank statements in PDF format."**

Try answering these questions as if you were in a real requirement-gathering meeting.

**Meeting leadership assessment**

0/5 answered

**1. What would you ask the BA first?**

What color should the button be?

Which customers can download statements and for what date range?

Which React hook should we use?

**2. What would you ask the backend developer?**

Is a statement-generation API available, and how is the PDF returned?

What font should React use?

How many CSS files exist?

**3. What if the statement takes 30 seconds to generate?**

Keep the UI frozen

Clarify whether generation is asynchronous and how the customer receives status

Automatically submit another request

**4. What if a customer tries to download another customer's statement?**

Allow it if the URL is known

Hide the download button only

Require backend authorization for the customer's account and statement

**5. Where should confirmed decisions be documented?**

Only in personal notes

Jira story, acceptance criteria and linked technical documentation

Only in source-code comments

Submit answers

**One important skill to develop:** A senior developer doesn't just ask questions. They identify risks, challenge incomplete requirements constructively, get decisions from the right owners and make sure those decisions are documented before implementation.

This is one of the most important skills expected from a **Senior React Developer / Technical Lead**.

Let's understand how to identify risks, challenge incomplete requirements, get decisions from the right people and document everything before development.

We'll use a real-world banking **Fund Transfer** feature.

# **1. How to identify risks in requirements**

A risk is something that could cause a problem during development, testing, deployment or production.

Suppose the BA gives you this requirement:

> Customers should be able to transfer money to another bank account.

As a senior developer, don't immediately start coding. Think about what could go wrong.

### **Risk identification checklist**

| Risk                  | Possible impact              | Mitigation                    |
| --------------------- | ---------------------------- | ----------------------------- |
| Insufficient balance  | Transfer fails               | Backend balance validation    |
| Duplicate submission  | Customer charged twice       | Idempotency mechanism         |
| API timeout           | Unknown transaction status   | Status reconciliation API     |
| Unauthorized access   | Financial data exposure      | Backend authorization         |
| Incorrect beneficiary | Money sent to wrong account  | Beneficiary verification      |
| Network disconnection | Incomplete user experience   | Handle pending status         |
| API unavailable       | Transfer functionality stops | Error handling and monitoring |
| Concurrent transfers  | Balance inconsistency        | Backend transaction controls  |

### **How to communicate a risk**

Imagine the backend developer says:

"We have a transfer API. Just call it when the customer clicks Submit."

You should respond:

"Before integrating this API, I would like to understand how we handle duplicate requests and API timeouts. For example, if the customer clicks Submit and the request times out, the transaction might still have been processed. We need an idempotency mechanism and a way to check the transaction status before retrying."

This is constructive technical communication.

# **2. How to challenge incomplete requirements constructively**

Challenging a requirement does not mean rejecting someone's idea.

It means identifying missing information and explaining why clarification is necessary.

### **Example 1: Transfer amount**

Incomplete requirement

**BA says:** Customer can enter the transfer amount.

**You ask:**

- What is the minimum amount?
- What is the maximum amount?
- Are decimal values allowed?
- Are there daily transaction limits?
- How should insufficient balance be handled?

Clarified requirement

**Agreed:** Amount must satisfy configured limits, currency precision and available-balance rules. The backend enforces the rules; the frontend provides immediate validation feedback.

### **Example 2: API timeout**

**BA says:** If the transfer fails, show an error message.

You should challenge this:

"How do we distinguish an actual failed transfer from a request timeout? A timeout does not necessarily mean that the backend failed to process the transaction. Should we show a pending status and check the transaction status before allowing another attempt?"

This is an important banking scenario.

### **Example 3: Authentication**

**BA says:** Only logged-in customers can transfer funds.

Ask:

- Is login authentication sufficient?
- Is OTP required for certain transfer amounts?
- Does the session need to be revalidated?
- What happens if the session expires during a transfer?

### **A professional communication formula**

Use this structure:

**1. Acknowledge**

"I understand the business requirement."

**2. Identify the gap**

"There is one scenario we haven't defined yet."

**3. Explain the impact**

"If the API times out, we might not know whether the transfer succeeded."

**4. Suggest a solution**

"Can we introduce transaction-status verification before retrying?"

**5. Get agreement**

"Let's confirm this behavior and document it in the acceptance criteria."

# **3. How to get decisions from the right owners**

A senior developer should know who owns each decision.

Not every decision should be made by the developer.

| Decision           | Responsible owner               | Your involvement                |
| ------------------ | ------------------------------- | ------------------------------- |
| Business rules     | Product Owner / BA              | Identify missing rules          |
| Transaction limits | Business / Product / Compliance | Explain technical impact        |
| UI/UX design       | Designer / Product Owner        | Review feasibility              |
| API contract       | Backend Lead                    | Agree integration contract      |
| React architecture | Frontend Lead                   | Recommend architecture          |
| Security controls  | Security / Backend Lead         | Identify frontend implications  |
| Test scenarios     | QA Lead                         | Review edge cases               |
| Sprint priority    | Product Owner                   | Explain effort and dependencies |
| Release approval   | Authorized release owner        | Confirm technical readiness     |

### **Real-world situation**

Suppose the BA says:

"Let's allow customers to transfer up to ₹5 lakh."

You should not independently finalize this business rule.

Instead:

1. Ask whether ₹5 lakh is a per-transaction or daily limit.
2. Ask whether different customer types have different limits.
3. Ask whether additional authentication is required.
4. Discuss security and compliance implications.
5. Get confirmation from the appropriate business and compliance owners.
6. Document the approved rule.

**Remember:** You can recommend a solution, but the authorized business owner must approve business rules.

# **4. How to document decisions before implementation**

This is where Jira becomes important.

Maintain a requirement clarification and decision tracker.

### **Example decision tracker**

| ID    | Question / Risk              | Decision                          | Owner              | Status    |
| ----- | ---------------------------- | --------------------------------- | ------------------ | --------- |
| D-101 | Daily transfer limit         | Awaiting confirmation             | BA                 | Pending   |
| D-102 | OTP requirement              | Required above approved threshold | Product / Security | Confirmed |
| D-103 | Duplicate requests           | Use idempotency key               | Backend Lead       | Confirmed |
| D-104 | API timeout                  | Check transaction status          | Backend Lead       | Confirmed |
| D-105 | Transfer confirmation design | Figma approved                    | Designer           | Confirmed |

Don't mark a decision as confirmed until the appropriate owner has agreed.

### **Jira documentation structure**

For each Epic or User Story, maintain:

1. Business requirement.
2. User story.
3. Acceptance criteria.
4. Business rules.
5. API contract and dependencies.
6. Technical implementation tasks.
7. Open questions.
8. Risk register.
9. Decision log.
10. QA test scenarios.

Here is an example of a decision record.

# Technical Decision Record – Fund Transfer

**Decision ID:** TDR-001

**Feature:** Fund Transfer

**Problem:**\
A transfer request may time out after the backend has processed the transaction.

**Risk:**\
Retrying the request could result in duplicate transactions.

**Options Discussed:**

1. Retry the transfer immediately.
2. Use an idempotency key and transaction-status verification.

**Agreed Decision:**\
Use backend-supported idempotency keys. If the request times out, retrieve the existing transaction status before allowing a new transfer attempt.

**Decision Owner:** Backend Lead

**Consulted:** Frontend Lead, BA, QA

**Frontend Impact:**

- Prevent repeated submission.
- Display a pending status where appropriate.
- Provide transaction-status verification.
- Display a clear message to the customer.

**QA Impact:**

- Test duplicate submissions.
- Test API timeout after successful processing.
- Test pending and completed statuses.

**Status:** Confirmed

**Date:** [Decision date]

# **5. How to decide whether development can start**

Not every question needs to be resolved before all development begins. Some work can proceed independently while other work is blocked.

Use a readiness checklist.

**Definition of Ready checklist**

# **0/12**

Business objective is understood

User roles and permissions are clarified

Main user journey is documented

Business validations are agreed

Acceptance criteria are written

API contract is available or mock contract is agreed

UI/UX design is approved or marked as a dependency

Security requirements are reviewed

Error and empty states are defined

QA scenarios are reviewed

Dependencies and owners are identified

Open questions have owners and due dates

12 items still need review.

This is a team readiness checklist, not a rule that every technical detail must be finalized before any work can begin. For example, the React UI skeleton may be developed using an agreed mock API while the backend completes its implementation.

# **6. How to handle disagreement in requirement meetings**

This is another common senior-level interview question.

**Scenario:** BA wants to show the transfer success message immediately after the user clicks Submit. Backend developer says the transfer is asynchronous and the final status may take a few seconds.

What would you do?

My approach:

1. Understand the BA's expectation.
2. Understand the backend processing behavior.
3. Explain why immediately showing success could mislead customers.
4. Suggest a pending state until the backend confirms completion.
5. Ask the Product Owner to approve the customer-facing behavior.
6. Document the agreed decision in Jira.

Possible UI behavior:

**Transfer processing**

Your transaction is being processed.

**Success**

Transfer completed

**Failed**

Show appropriate failure message

This demonstrates that you understand business requirements, backend behavior and customer experience.

# **7. Interview-ready answer**

**Question: How do you identify risks, challenge incomplete requirements and ensure decisions are documented?**

As a Senior React Developer, I don't start implementation immediately after receiving a requirement. I first analyze it from business, technical, security and user-experience perspectives.

During requirement discussions, I identify missing scenarios such as validation rules, API failures, authorization, duplicate submissions, network issues and edge cases.

If I find an incomplete requirement, I discuss it constructively with the business analyst or product owner, explain the possible impact and suggest suitable solutions.

For technical decisions, I coordinate with backend developers and architects. For business decisions, I get confirmation from the product owner or the appropriate business stakeholder.

Once decisions are agreed upon, I document them in Jira through user stories, acceptance criteria, technical tasks, dependencies and decision logs.

I also maintain an open-question tracker with assigned owners so that unresolved items are not missed.

Before development, I ensure the team has a common understanding of the requirement and that critical dependencies are addressed.

My objective is to reduce assumptions, prevent rework, identify risks early and ensure that the delivered functionality meets business expectations.

# **8. Senior developer practical exercise**

Let's practise a real requirement meeting.

**Business requirement:**

"Customers should be able to download their bank statements for any selected date range."

You are leading the meeting.

I want you to identify:

- Business questions for the BA.
- API questions for the backend developer.
- Potential risks.
- Missing acceptance criteria.
- Decisions that must be documented.

Start with this scenario:

**The BA says:** "Customers can select a start date and end date and download a PDF statement."

**Question:** What are the first five clarification questions you would ask the BA before starting development?

Try answering in your own words. I'll review your answers as an interviewer and explain what a senior developer should consider.
