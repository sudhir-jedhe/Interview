# **Agile Methodology – Senior React Developer Interview**

This question checks whether you understand Agile ceremonies, sprint planning, requirement changes, client communication and how you manage your development team.

## **1. Are you following Agile methodology?**

**Sample interview answer:**

Yes, I have worked in an Agile Scrum-based development environment.

We follow an iterative development approach where work is divided into smaller units called Sprints, generally lasting two weeks.

We maintain our product backlog in Jira, conduct sprint planning, daily stand-ups, sprint reviews and retrospectives.

As a React developer, I participate in requirement discussions, technical analysis, task estimation, development, code reviews, testing and sprint demos.

I also coordinate with the Business Analyst, QA, Backend Developers, Scrum Master and Product Owner to ensure that sprint commitments are delivered on time.

## **2. Can you explain the Agile methodology process?**

Agile is an iterative software development methodology where we deliver functionality in smaller increments, collect feedback and continuously improve the product.

## **Agile Scrum workflow**

1. **Requirement gathering**

   Understand business requirements and discuss them with the client, Product Owner and Business Analyst.
2. **Product backlog creation**

   Convert requirements into user stories and maintain priorities in Jira.
3. **Sprint planning**

   Select user stories, estimate effort and agree on the Sprint Goal.
4. **Development**

   Developers implement assigned tasks, integrate APIs and create reusable React components.
5. **Daily stand-up**

   Discuss completed work, today's plan and blockers.
6. **Testing and code review**

   Perform code reviews, unit testing, integration testing and functional testing.
7. **Sprint review / demo**

   Demonstrate completed functionality to stakeholders and collect feedback.
8. **Sprint retrospective**

   Discuss what went well, what did not go well and what can be improved.

Repeat for the next Sprint

### **Important Agile ceremonies**

| Ceremony           | Purpose                                        | Typical participants      |
| ------------------ | ---------------------------------------------- | ------------------------- |
| Sprint Planning    | Decide what to deliver                         | Scrum Team                |
| Daily Scrum        | Inspect progress and adapt the plan            | Developers                |
| Backlog Refinement | Clarify and prioritize upcoming work           | Product Owner, Developers |
| Sprint Review      | Demonstrate the increment and collect feedback | Scrum Team, stakeholders  |
| Retrospective      | Improve team processes                         | Scrum Team                |

## **3. How do you make changes to the Sprint process when the client changes the requirement?**

This is a very important senior-level scenario.

**Real-world banking scenario:**

Suppose we are developing a banking dashboard. During the second week of a two-week Sprint, the client requests an additional feature:

Initially:

- Display account balance.
- Display transaction history.
- Provide transaction filters.

New client requirement:

\- Add an Excel export option to the transaction history.

How would you handle it?

### **My approach**

**Step 1: Understand the change**

I discuss the new requirement with the client or Product Owner.

I clarify:

- What exactly needs to change?
- Is it business-critical?
- Is it required immediately?
- What is the expected delivery date?

**Step 2: Impact analysis**

As a Senior React Developer, I analyze the technical impact.

For example:

- Does the existing transaction API support export?
- Do we need a new backend API?
- Does the frontend need a new reusable export component?
- Will existing functionality be affected?
- What is the development and testing effort?

**Step 3: Discuss priority with Product Owner**

I explain the impact, estimated effort and possible delivery options.

We decide whether the requirement should be:

- Added to the product backlog for the next Sprint.
- Included in the current Sprint by swapping out lower-priority work.
- Treated as an urgent production issue if necessary.

**Step 4: Update Jira**

I ensure the new requirement is documented as a user story with acceptance criteria, estimates and dependencies.

**Step 5: Communicate with the team**

I discuss the revised priorities with developers and QA and make sure everyone understands the changes.

**Step 6: Track delivery**

We monitor the revised Sprint Backlog and ensure the Sprint Goal remains achievable.

## **4. Can the client change requirements during an ongoing Sprint?**

This is where you should demonstrate your Scrum knowledge.

According to Scrum principles, changes can be negotiated during a Sprint, but they should not endanger the Sprint Goal or reduce quality.

There are three possible situations:

| Situation                     | What I would do                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| Small change, no major impact | Discuss and accommodate it if the Sprint Goal remains achievable                     |
| Large new feature             | Add it to Product Backlog and prioritize it for a future Sprint                      |
| Critical production issue     | Discuss immediate action with Product Owner and team; replan the Sprint if necessary |

**Important Scrum concept:**

The Product Owner and Developers can negotiate the scope of the Sprint Backlog as more is learned. The Sprint Goal should not be put at risk.

If the Sprint Goal becomes obsolete, only the Product Owner can cancel the Sprint.

## **5. What if the client says the new requirement must be delivered immediately?**

I would not simply commit without analyzing the impact.

My approach:

1. Understand the business urgency.
2. Analyze the development effort and dependencies.
3. Explain the impact on current Sprint commitments.
4. Discuss priorities with the Product Owner.
5. Negotiate scope or swap lower-priority items where possible.
6. Communicate the revised delivery expectations.

For example, if the Excel export feature requires two days, we might move a lower-priority story out of the Sprint, provided the team agrees and the Sprint Goal remains achievable.

I would never silently add work and expect the team to deliver everything without adjusting capacity or scope.

## **6. How do you handle this as a Senior React Developer leading 5–8 developers?**

A good senior-level answer should demonstrate ownership, not just participation.

As a Senior React Developer, I first understand the business requirement and perform an impact analysis before accepting any changes.

I discuss the technical feasibility, dependencies, development effort and testing impact with the team.

If the requirement is important, I coordinate with the Product Owner to reprioritize the backlog and decide whether we should include it in the current Sprint or plan it for the next Sprint.

If we include it in the current Sprint, we discuss which existing lower-priority item can be moved out without compromising the Sprint Goal.

I update the Jira tasks, communicate the revised scope to developers and QA, and monitor the progress.

My focus is to maintain transparency, deliver business value and avoid compromising code quality or existing commitments.

## **7. Follow-up questions an interviewer may ask**

| Interview question                        | What they expect                                          |
| ----------------------------------------- | --------------------------------------------------------- |
| What is a Sprint Goal?                    | The main objective of a Sprint                            |
| What is a Product Backlog?                | Ordered list of product work                              |
| What is a Sprint Backlog?                 | Sprint Goal, selected items and delivery plan             |
| What is Story Point estimation?           | Relative effort, complexity and uncertainty               |
| What is Velocity?                         | Amount of work completed in previous Sprints              |
| What is a Burndown Chart?                 | Remaining work during a Sprint                            |
| What is Definition of Done?               | Shared quality criteria for completed work                |
| What happens if a story is not completed? | Reassess and return/replan it through the Product Backlog |
| Can a Sprint be extended?                 | No, Sprint duration is fixed                              |
| Who can cancel a Sprint?                  | Product Owner                                             |

**My recommendation for your interview:** Be ready to explain one actual example where a client changed a requirement midway through development. Explain the original requirement, the change, technical impact, Jira updates, team discussion and final delivery decision. Use only an example that reflects your real experience.

# **Agile Scrum – 10 Important Interview Questions with Detailed Answers**

These are important questions for a Senior React Developer interview. I'll explain each concept with a practical banking dashboard example, how it works in Jira, and an interview-ready answer.

## **1. What is a Sprint Goal?**

**Definition:** A Sprint Goal is the single objective that the Scrum Team commits to achieving during a Sprint.

It explains *why* the Sprint is valuable to the business.

It is not simply a list of development tasks.

**Real-world example: Banking dashboard**

Suppose the client wants customers to view their account information.

The Sprint Goal could be:

"Enable customers to view their account balances and transaction history through the banking dashboard."

The development team may have these tasks:

| User story / task               | Responsibility    |
| ------------------------------- | ----------------- |
| Create account summary UI       | React Developer   |
| Integrate account balance API   | React Developer   |
| Develop transaction history API | Backend Developer |
| Implement transaction table     | React Developer   |
| Write unit test cases           | Developers        |
| Perform functional testing      | QA                |

All these tasks contribute to the same Sprint Goal.

**What makes a good Sprint Goal?**

- Clearly communicates the business objective.
- Provides direction to the team.
- Allows flexibility in implementation.
- Helps the team make decisions when requirements change.
- Should be achievable within the Sprint.

**Interview-ready answer:**

A Sprint Goal is the main business objective that the team wants to achieve during a Sprint.

For example, in a banking dashboard project, our Sprint Goal could be to enable customers to view their account balances and transaction history.

To achieve this, we break the requirement into smaller user stories and technical tasks, such as UI development, API integration and testing.

The Sprint Goal helps the team stay focused on business value rather than just completing individual tasks.

## **2. What is a Product Backlog?**

**Definition:** A Product Backlog is an ordered and continuously evolving list of everything that may be needed to improve or deliver a product.

It is managed by the Product Owner.

It can contain:

- New business features.
- Technical improvements.
- Bugs and defects.
- Performance improvements.
- Security enhancements.
- Research and technical spikes.

**Real-world example: Banking application**

Suppose we are developing a banking portal.

The Product Backlog could look like this:

| Priority | Product backlog item          | Type                  |
| -------- | ----------------------------- | --------------------- |
| 1        | Customer login                | Feature               |
| 2        | Account balance display       | Feature               |
| 3        | Transaction history           | Feature               |
| 4        | Fund transfer                 | Feature               |
| 5        | Download account statement    | Feature               |
| 6        | Improve dashboard performance | Technical improvement |
| 7        | Fix transaction filter bug    | Bug                   |
| 8        | Add two-factor authentication | Security enhancement  |

The Product Owner continuously reviews and orders the backlog based on business value, risk, dependencies and stakeholder feedback.

**How do you create a Product Backlog item?**

A common user story format is:

```plaintext
As a customer,
I want to view my account balance,
So that I can understand my available funds.
```

Acceptance criteria:

```plaintext
1. Customer should see account balance.
2. Balance should come from the account API.
3. Loading indicator should appear while fetching data.
4. Appropriate error message should appear if API fails.
5. Only authorized customers should access their accounts.
```

**Who manages the Product Backlog?**

The Product Owner is accountable for effective Product Backlog management. Developers and stakeholders contribute information and clarification.

**Interview-ready answer:**

A Product Backlog is an ordered list of all the features, enhancements, technical improvements and bugs required for the product.

The Product Owner is accountable for managing and ordering the backlog based on business priorities.

For example, in a banking application, the backlog may contain customer login, account balance, transaction history, fund transfer and statement download.

We convert requirements into user stories with acceptance criteria, discuss dependencies and estimate the work so that the team can select appropriate items during Sprint Planning.

## **3. What is a Sprint Backlog?**

**Definition:** A Sprint Backlog is the set of work selected for the current Sprint, together with the plan for delivering it.

It contains three elements:

1. Sprint Goal.
2. Selected Product Backlog items.
3. Actionable plan for delivering the selected work.

**Example:**

Suppose the team has a two-week Sprint.

The Sprint Goal is to implement account balance and transaction history.

The Sprint Backlog could be:

| Task                        | Owner           | Estimate |
| --------------------------- | --------------- | -------- |
| Account summary UI          | Developer A     | 5 points |
| Transaction table           | Developer B     | 5 points |
| Account API integration     | Developer C     | 3 points |
| Transaction API integration | Developer A     | 3 points |
| Unit testing                | Developers      | 3 points |
| QA testing and bug fixes    | QA + Developers | 3 points |

The team uses this backlog to plan and track daily progress.

**Product Backlog vs Sprint Backlog**

| Product Backlog                     | Sprint Backlog                                |
| ----------------------------------- | --------------------------------------------- |
| Contains all potential product work | Contains work selected for the current Sprint |
| Owned and managed by Product Owner  | Created and managed by Developers             |
| Continuously changes                | Updated throughout the Sprint                 |
| No fixed Sprint commitment          | Focused on achieving the Sprint Goal          |

**Important:** The Sprint Backlog is not a frozen task list. Developers update it as they learn more about the work.

**Interview-ready answer:**

A Sprint Backlog contains the work selected by the Developers for the current Sprint, along with the Sprint Goal and the plan to deliver that work.

For example, if our Sprint Goal is to implement account balance and transaction history, the Sprint Backlog contains UI development, API integration, validation and testing tasks.

We track these tasks in Jira and update their status during the Sprint based on actual progress.

The Developers own and continuously adapt the Sprint Backlog to achieve the Sprint Goal.

## **4. What is Story Point Estimation?**

**Definition:** Story Points are a relative measure used to estimate the effort, complexity, uncertainty and risk involved in completing a user story.

Story Points do not directly represent hours or days.

For estimation, teams commonly use the Fibonacci sequence:

## **1**

## **2**

## **3**

## **5**

## **8**

## **13**

## **21**

**Real-world React example:**

Suppose you are estimating these stories:

| User story                                            | Story points | Reason                                             |
| ----------------------------------------------------- | ------------ | -------------------------------------------------- |
| Change button label                                   | 1            | Very simple                                        |
| Create reusable input component                       | 3            | Moderate implementation                            |
| Develop transaction table with sorting                | 5            | UI and interaction complexity                      |
| Integrate transaction API with filters and pagination | 8            | Multiple dependencies and edge cases               |
| Implement complete fund transfer workflow             | 13           | Complex business logic and security considerations |

The points depend on the team's agreed reference stories and estimation practices.

### **How do you estimate Story Points?**

One commonly used technique is Planning Poker.

1. Product Owner explains the user story.
2. Developers discuss acceptance criteria.
3. Team members independently select story points.
4. Everyone reveals their estimates.
5. Developers discuss differences.
6. The team agrees on an estimate.

**Example:**

Developer A estimates a transaction table at 3 points.

Developer B estimates 5 points.

Developer C estimates 8 points.

Why the difference?

- Developer A may consider only the UI.
- Developer B may consider sorting and pagination.
- Developer C may consider API integration, error handling, accessibility and testing.

After discussion, the team agrees on 8 points.

### **Important interview follow-up: Are Story Points equal to hours?**

No.

One team may estimate a story at 5 points while another team estimates the same story at 8 points.

Story Points are relative to the team's own estimation scale.

**Interview-ready answer:**

Story Point estimation is a relative estimation technique used to measure the complexity, effort and uncertainty of a user story.

We commonly use Fibonacci numbers such as 1, 2, 3, 5, 8 and 13.

For example, creating a simple reusable React button may take 1 or 2 points, whereas implementing a transaction table with API integration, filtering, sorting and pagination may require more points.

We use techniques such as Planning Poker to discuss different estimates and reach a team consensus.

Story Points are not directly equivalent to hours. They help us plan Sprint capacity based on the team's historical performance.

## **5. What is Velocity?**

**Definition:** Velocity is the amount of work, measured in completed Story Points, that a team finishes during a Sprint.

It helps the team understand its historical delivery capacity and plan future Sprints.

**Example:**

Suppose the team has completed the following Story Points:

Team velocity across Sprints

Completed Story Points in each two-week Sprint.

0 points8 points16 points24 points32 pointsSprint 1Sprint 2Sprint 3Sprint 4Sprint 5

Average velocity:

\\[ \frac{24+28+26+30+27}{5}=27 \\]

So the team's average historical velocity is 27 Story Points per Sprint.

During future Sprint Planning, the team may use this information as one input when deciding how much work it can take on.

**Important points:**

- Velocity is a team-level metric.
- Only completed work that meets the Definition of Done counts.
- Do not compare velocity between different teams.
- Do not use velocity to judge individual developer performance.
- It is a planning aid, not a productivity target.

**Interview-ready answer:**

Velocity measures how many Story Points a team completes during a Sprint.

For example, if our team completes 24 points in Sprint 1, 28 in Sprint 2 and 26 in Sprint 3, the average velocity is 26 points.

We use historical velocity to understand our delivery capacity and make realistic commitments during future Sprint Planning.

Velocity is a team-level planning metric, not an individual performance measurement.

## **6. What is a Burndown Chart?**

**Definition:** A Burndown Chart visually represents the amount of remaining work in a Sprint over time.

It helps the team understand whether work is progressing towards Sprint completion.

**Example:**

Suppose a two-week Sprint starts with 40 Story Points.

Sprint burndown example

Illustrative remaining work during a 10-working-day Sprint.

Ideal remaining workActual remaining work

0 points10 points20 points30 points40 pointsStartDay 2Day 4Day 6Day 8Day 10

The chart generally has:

- X-axis: Sprint days.
- Y-axis: Remaining work.
- Ideal line: Expected progress.
- Actual line: Current remaining work.

**How do you interpret it?**

| Situation                          | Meaning                                       |
| ---------------------------------- | --------------------------------------------- |
| Actual line follows ideal line     | Progress is broadly on track                  |
| Actual line stays above ideal line | Work is burning down more slowly than planned |
| Actual line falls below ideal line | Work is burning down faster than planned      |
| Remaining work increases           | New work was added or estimates changed       |

**What would you do if the burndown chart is not on track?**

As a senior developer:

1. Identify blockers.
2. Check API or backend dependencies.
3. Discuss delays with the team.
4. Reassess remaining effort.
5. Communicate risks early.
6. Discuss scope adjustments with the Product Owner if necessary.

**Interview-ready answer:**

A Burndown Chart tracks the remaining work throughout a Sprint.

It generally shows the ideal progress against the actual remaining work.

For example, if our Sprint starts with 40 Story Points, the chart helps us understand how much work remains each day.

If actual progress is behind the ideal line, I investigate blockers, dependencies and estimation gaps.

I discuss the situation with the team and communicate risks early rather than waiting until the last day of the Sprint.

## **7. What is Definition of Done (DoD)?**

**Definition:** Definition of Done is a shared, formal description of the quality criteria that a Product Backlog item or Increment must meet to be considered complete.

It ensures that the team has a common understanding of what "done" means.

### **Real-world React example**

Suppose a developer implements a transaction history component.

Is it done just because the UI is visible?

No.

The team may define these completion criteria:

**React component – Definition of Done**

Example completion checklist

0/12

UI implementation completed according to approved design

API integration completed

Loading and error states handled

Form and data validation implemented where required

Responsive design verified

Accessibility checks completed

Unit tests written and passing

Code review approved

Integration testing completed

No critical or high-priority defects remain

Changes merged into the agreed branch

Acceptance criteria satisfied

**Definition of Done vs Acceptance Criteria**

| Definition of Done              | Acceptance Criteria                     |
| ------------------------------- | --------------------------------------- |
| Shared quality standard         | Specific conditions for a user story    |
| Applies consistently to work    | Varies for each story                   |
| Covers quality and completeness | Covers required business behavior       |
| Example: unit tests pass        | Example: balance is displayed correctly |

**Interview-ready answer:**

Definition of Done is a common set of quality standards that a user story must satisfy before we consider it completed.

For a React component, it may include UI implementation, API integration, loading and error handling, unit testing, code review, accessibility and successful integration testing.

We follow the agreed Definition of Done to ensure that the delivered functionality meets the expected quality standards.

A component being coded is not enough to mark the user story as Done.

## **8. What happens if a story is not completed during a Sprint?**

Suppose a user story was estimated at 8 points, but the team completed only the UI development. API integration and testing are still pending.

Can we mark the story as Done?

No. If it does not meet the Definition of Done, it is not complete.

**What happens next?**

1. Identify why the story was not completed.
2. Discuss blockers and dependencies.
3. Do not count its Story Points towards completed velocity.
4. Reassess the remaining work.
5. Return the unfinished item to the Product Backlog for the Product Owner to reorder.
6. The team may select it again in a future Sprint.

The team should not automatically carry the unfinished story into the next Sprint as a committed item.

**Example:**

| Story              | Estimate | Status      |
| ------------------ | -------- | ----------- |
| Account summary UI | 5        | Done        |
| Transaction table  | 8        | In Progress |
| API integration    | 5        | Done        |

If the transaction table remains incomplete, its 8 points do not count towards completed velocity.

**Interview-ready answer:**

If a user story is not completed during the Sprint, we first understand the reason, such as technical complexity, dependency issues or unexpected changes.

We do not mark it as Done unless it meets the Definition of Done.

The unfinished item goes back to the Product Backlog, where the Product Owner reorders it based on priority.

The team can select it again during a future Sprint Planning session.

We also discuss the reason during the retrospective so that we can improve our estimation and planning process.

## **9. Can a Sprint be extended?**

**Answer: No. A Sprint cannot be extended just because the team has unfinished work.**

In Scrum, a Sprint has a fixed duration.

For example:

- Sprint duration: 2 weeks.
- Sprint start: Monday.
- Sprint end: Friday of the following week.

If a story is not completed by the end date, we do not extend the Sprint by two or three days.

Instead:

- Review the completed Increment.
- Return unfinished work to the Product Backlog.
- Discuss what went wrong.
- Replan in the next Sprint.

**Why shouldn't we extend a Sprint?**

Because it can:

- Affect future Sprint planning.
- Make velocity and delivery predictability less useful.
- Hide estimation or planning problems.
- Disrupt stakeholder feedback cycles.

**Interview-ready answer:**

No, we should not extend a Sprint because some user stories remain incomplete.

In Scrum, the Sprint has a fixed duration, such as one or two weeks.

If a story is not completed, we reassess it and return it to the Product Backlog for prioritization.

We also analyze the reason during the Sprint Retrospective and improve our estimation and planning for future Sprints.

## **10. Who can cancel a Sprint?**

**Answer: Only the Product Owner has the authority to cancel a Sprint.**

A Sprint may be cancelled when its Sprint Goal becomes obsolete.

**Real-world example:**

Suppose our Sprint Goal is:

"Develop the existing bank account transfer functionality."

During the Sprint, the client decides to discontinue that transfer product and replace it with a completely different payment solution.

The original Sprint Goal may no longer make sense.

In that situation:

1. Product Owner evaluates whether the Sprint Goal has become obsolete.
2. Product Owner discusses the situation with relevant stakeholders and the Scrum Team.
3. Product Owner decides whether to cancel the Sprint.
4. Completed work is reviewed and potentially accepted if it is usable.
5. Remaining Product Backlog items return to the Product Backlog.
6. The team replans based on the new priority.

**Important Scrum point:**

- Product Owner: Can cancel the Sprint.
- Scrum Master: Helps ensure Scrum is understood and followed.
- Developers: Collaborate, provide technical information and adapt their plan.

A client cannot directly cancel a Sprint unless that authority is held by the Product Owner.

**Interview-ready answer:**

Only the Product Owner has the authority to cancel a Sprint.

A Sprint may be cancelled if its Sprint Goal becomes obsolete.

For example, if the client discontinues the business functionality that the team is currently developing, the Product Owner may decide that the original Sprint Goal is no longer relevant.

After cancellation, completed work is reviewed, unfinished work returns to the Product Backlog, and the team plans the next steps based on the updated business priorities.

# **Final interview revision – Remember these differences**

| Concept             | One-line explanation                                  |
| ------------------- | ----------------------------------------------------- |
| Sprint Goal         | Why we are doing this Sprint                          |
| Product Backlog     | What the product may need                             |
| Sprint Backlog      | What the team plans to deliver in this Sprint and how |
| Story Points        | Relative estimate of work                             |
| Velocity            | Completed Story Points per Sprint                     |
| Burndown Chart      | Remaining work over time                              |
| Definition of Done  | Quality standard for completion                       |
| Unfinished story    | Not Done; reassess and reorder                        |
| Sprint extension    | Not allowed                                           |
| Sprint cancellation | Product Owner only                                    |

## **Senior-level scenario question**

Suppose your team has 7 developers and a two-week Sprint.

- Sprint commitment: 40 Story Points.
- After one week: Only 15 points are completed.
- Two developers are blocked due to backend API dependencies.
- Client introduces a new urgent requirement worth 8 points.
- QA reports defects in the existing functionality.

**Interviewer asks:** As a Senior React Developer, how would you manage the situation?

A strong answer should cover:

1. Identify the blockers and resolve dependencies.
2. Assess defects and their impact.
3. Discuss the new requirement with the Product Owner.
4. Reassess scope and priorities.
5. Avoid blindly adding 8 points to the Sprint.
6. Communicate delivery risks.
7. Protect the Sprint Goal and Definition of Done.

You can answer this scenario in your own words, and I'll evaluate it as a senior developer interviewer.
