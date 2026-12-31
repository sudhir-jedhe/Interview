# **Part 5: Important Senior-Level Follow-up Questions**

These are particularly important because interviewers often use the 14 basic questions to test deeper knowledge.

| No. | Follow-up question                                                          | Expected knowledge          |
| --- | --------------------------------------------------------------------------- | --------------------------- |
| 1   | What is the difference between callback and Promise?                        | Asynchronous programming    |
| 2   | What is the difference between a stub and a mock?                           | Unit testing                |
| 3   | What is the difference between V8 and Libuv?                                | Node.js architecture        |
| 4   | What is the difference between `Buffer.alloc()` and `Buffer.allocUnsafe()`? | Memory management           |
| 5   | What is the difference between `pipe()` and `pipeline()`?                   | Streams                     |
| 6   | What is backpressure?                                                       | Stream performance          |
| 7   | Can middleware execute without calling `next()`?                            | Express lifecycle           |
| 8   | What happens when an async middleware throws an error?                      | Express error handling      |
| 9   | What happens when the event loop is blocked?                                | Performance                 |
| 10  | What is the difference between concurrency and parallelism?                 | Threading                   |
| 11  | What is the difference between `process.nextTick()` and Promise microtasks? | Microtask scheduling        |
| 12  | How do you implement graceful shutdown?                                     | Production reliability      |
| 13  | How do you prevent memory leaks?                                            | Heap and garbage collection |
| 14  | How do you scale Node.js across multiple CPU cores?                         | Cluster and deployment      |

## **Part 6: Senior Node.js Mock Interview**

Let's test your understanding with a practical production scenario.

**Scenario-based question**

Senior level

**Scenario:**

Your banking application has a Node.js API running in production.

Suddenly, customers report that all API requests are taking 10–15 seconds, even though the database is responding normally.

You discover that one endpoint generates a large Excel report using synchronous JavaScript processing.

**How would you investigate and fix this issue?**

Explain:

1. Why does one endpoint affect other endpoints?
2. How would you confirm event-loop blocking?
3. Would you use `setImmediate()`, worker threads or cluster?
4. How would you redesign report generation?
5. How would you monitor the improvement?

Submit for interview evaluation

**My advice:** Pay special attention to Questions 6, 8, 9, 11, 12, 13 and 14. These topics connect directly to Node.js production performance, architecture and senior-level system design.

