Yes. As a Senior React Developer, I participate in **story estimation during backlog refinement and sprint planning**.

### **Interview-ready answer**

"Yes, I regularly participate in story estimations with my team.

Before estimating a story, I make sure the requirements and acceptance criteria are clear.

My estimation process involves:

1. **Understand the requirement:** Discuss the business functionality with the Product Owner or BA.
2. **Break down the story:** Divide it into frontend, backend, integration and testing tasks.
3. **Identify dependencies:** Check API availability, third-party integrations and technical dependencies.
4. **Assess complexity:** Consider UI complexity, business logic, validations, state management and edge cases.
5. **Identify risks:** Consider unknown requirements, performance and security challenges.
6. **Estimate with the team:** Use Planning Poker and Fibonacci story points.
7. **Finalize the estimate:** Discuss differences and agree on the estimate as a team.

I don't estimate based only on coding effort. I also consider testing, integration, code reviews and potential rework."

### **Example: Banking transaction-history feature**

Suppose the requirement is to display transactions with date filters, pagination and transaction details.

| Task                          | Story points |
| ----------------------------- | ------------ |
| Transaction listing UI        | 3            |
| Date filter and validation    | 2            |
| API integration               | 3            |
| Pagination                    | 2            |
| Unit and integration testing  | 2            |
| **Total indicative estimate** | **12**       |

Illustrative estimates only. Actual estimates depend on team velocity, complexity and dependencies. Story points are relative effort, not hours.

### **Common estimation techniques**

| Technique              | Explanation                                                 |
| ---------------------- | ----------------------------------------------------------- |
| Planning Poker         | Team members independently estimate and discuss differences |
| Fibonacci sequence     | 1, 2, 3, 5, 8, 13, 21                                       |
| T-shirt sizing         | Small, Medium, Large, Extra Large                           |
| Three-point estimation | Optimistic, Most likely, Pessimistic                        |

### **Follow-up questions interviewers may ask**

1. What if two developers give different estimates?
2. What if a developer estimates 3 points but you estimate 8?
3. How do you estimate a technically unknown requirement?
4. How do you calculate sprint capacity?
5. What is the difference between story points and hours?
6. What is velocity, and how do you use it?
7. Who is responsible for finalizing story points?
8. What happens when a story exceeds its estimated effort?

**Important senior-level statement:**

"I facilitate estimation discussions, but I don't force developers to accept my estimates. The team collectively agrees on story points based on complexity, effort, risk and uncertainty."

This demonstrates technical ownership as well as collaborative leadership.

# **Senior React Developer Interview – Story Estimation (8 Follow-up Questions)**

These are common questions interviewers ask to check your estimation skills, technical judgment and leadership abilities.

Let's use a **banking transaction dashboard** as a practical example.

## **1. What if two developers give different estimates?**

**Interview answer:**

"If two developers provide different estimates, I encourage them to explain their assumptions rather than immediately choosing one estimate.

For example, one developer estimates 3 points and another estimates 8 points for a transaction-filter feature.

I ask both developers to explain their approach.

The difference might be because:

- One considered only UI development.
- The other considered API integration, validation and error handling.
- One identified additional technical dependencies.

We discuss the complexity, identify missing tasks and agree on a common understanding.

If necessary, we use Planning Poker and estimate again.

My objective is to reach a realistic team estimate, not force everyone to agree with my opinion."

## **2. What if a developer estimates 3 points but you estimate 8?**

**Interview answer:**

"I would first ask the developer how they arrived at 3 points.

I would explain why I estimated 8 points and discuss the areas that might have been overlooked.

For example, the developer may have considered only the transaction table UI, whereas I considered:

- API integration.
- Pagination.
- Date validation.
- Loading and error states.
- Empty response handling.
- Unit testing.
- Integration testing.

We would review the acceptance criteria and break down the work.

If the requirement is actually simple, I am happy to revise my estimate.

If there is hidden complexity, we agree on an estimate that reflects the complete requirement.

I believe estimation should be collaborative, not based on seniority."

**Senior-level point:** Never use your designation to force an estimate.

## **3. How do you estimate a technically unknown requirement?**

**Interview answer:**

"If a requirement involves an unfamiliar technology or technical uncertainty, I avoid giving an unrealistic estimate immediately.

First, I identify what is unknown and what needs investigation.

I may create a technical spike or POC.

For example, if we need to display 50,000 transaction records efficiently, I would investigate:

- API pagination support.
- React virtualization libraries.
- Browser rendering performance.
- Memory consumption.
- Search and filtering behavior.

I assign a time-boxed investigation, such as one or two days, depending on complexity.

After the POC, I share the findings, identify risks and estimate the actual implementation.

I distinguish investigation effort from development effort."

**Remember:** A technical spike is used to reduce uncertainty, not to deliver the complete feature.

## **4. How do you calculate sprint capacity?**

**Interview answer:**

"I calculate sprint capacity by considering the team's available working days, planned leave, holidays and other commitments.

For example, suppose we have five developers and a two-week sprint.

| Particulars                    | Value          |
| ------------------------------ | -------------- |
| Developers                     | 5              |
| Sprint working days            | 10             |
| Total available person-days    | 50             |
| Leave and holidays             | 5 days         |
| Meetings and other commitments | 5 days         |
| Estimated capacity             | 40 person-days |

So our effective capacity is approximately 40 person-days.

I also consider historical velocity before committing to stories.

I don't fill 100% of capacity with development tasks because unexpected bugs, dependencies and support activities can affect delivery."

This is an illustrative person-day calculation. Some teams account for meetings and overhead differently.

## **5. What is the difference between story points and hours?**

**Interview answer:**

"Story points and hours are two different estimation approaches.

Hours estimate the time required to complete a task, whereas story points represent relative effort and complexity.

Story points consider:

- Complexity.
- Effort.
- Uncertainty.
- Risk.

For example:

| Story                   | Story points | Estimated duration |
| ----------------------- | ------------ | ------------------ |
| Simple button component | 1            | Varies             |
| Transaction filter      | 3            | Varies             |
| Transaction dashboard   | 8            | Varies             |

We use story points to understand relative complexity and sprint velocity.

We may use hours for task-level planning, but I avoid converting story points directly into hours because story points are team-relative."

**Important:** 5 story points does not universally mean 5 hours or 5 days.

## **6. What is velocity, and how do you use it?**

**Interview answer:**

"Velocity is the amount of work a team completes during a sprint, usually measured in completed story points.

For example:

| Sprint   | Completed story points |
| -------- | ---------------------- |
| Sprint 1 | 25                     |
| Sprint 2 | 28                     |
| Sprint 3 | 27                     |
| Sprint 4 | 30                     |

Average velocity:

\\[ \frac{25+28+27+30}{4}=27.5 \\]

So the team's average velocity is 27.5 story points per sprint.

I use historical velocity to support sprint planning and forecasting.

If the team has an average velocity of 27.5, I would use that as a planning reference rather than automatically committing to 35 points.

Velocity is useful for forecasting, not for comparing individual developers or measuring their productivity."

Illustrative completed story points across four sprints.

0 points8 points16 points24 points32 pointsSprint 1Sprint 2Sprint 3Sprint 4

## **7. Who is responsible for finalizing story points?**

**Interview answer:**

"In Agile, story-point estimation is generally a team responsibility.

Developers who will implement the work participate in the estimation.

QA can contribute by identifying testing complexity, and the BA or Product Owner clarifies business requirements and acceptance criteria.

As a Senior React Developer, I facilitate technical discussions, explain dependencies and help the team understand complexity.

However, I don't independently assign story points to everyone.

The team collectively agrees on the estimate.

The Scrum Master or facilitator may help manage the estimation process, depending on the team's working model."

## **8. What happens when a story exceeds its estimated effort?**

**Interview answer:**

"If a story exceeds its estimated effort, I first understand why it happened instead of blaming the developer.

I investigate whether:

- Requirements were incomplete.
- Technical complexity was underestimated.
- API dependencies caused delays.
- Unexpected bugs were discovered.
- Additional scope was introduced.
- Testing took longer than expected.

Then I discuss the impact with the team and Product Owner.

If the story cannot be completed within the sprint, we review what is complete and what remains.

We may split the remaining work into another story, depending on the team's Definition of Done and delivery policy.

I also update Jira and communicate the delivery risk.

After the sprint, I discuss the estimation gap during the retrospective and identify improvements for future estimation."

# **Quick revision – remember these concepts**

| Interview question      | Key concept                            |
| ----------------------- | -------------------------------------- |
| Different estimates?    | Discuss assumptions and complexity     |
| 3 vs 8 points?          | Break down tasks and compare reasoning |
| Unknown requirement?    | Technical spike / POC                  |
| Sprint capacity?        | Availability minus commitments         |
| Points vs hours?        | Relative effort vs time                |
| Velocity?               | Completed story points per sprint      |
| Who estimates?          | Development team collectively          |
| Story exceeds estimate? | Root-cause analysis and re-planning    |

## **Practical senior-level scenario**

Imagine your team has 6 developers and a two-week sprint.

- Average historical velocity: 30 story points.
- One developer is on leave for 3 days.
- A new banking feature is estimated at 13 points.
- The backend API contract is not finalized.
- The Product Owner wants the feature delivered in the current sprint.

**What would you do?**

A strong senior developer should explain how they would assess capacity, identify dependencies, request clarification, reduce uncertainty and negotiate sprint scope rather than simply promising delivery.

**My recommendation:** Practice answering this scenario aloud. It tests estimation, requirement ownership, risk management and team leadership together.
