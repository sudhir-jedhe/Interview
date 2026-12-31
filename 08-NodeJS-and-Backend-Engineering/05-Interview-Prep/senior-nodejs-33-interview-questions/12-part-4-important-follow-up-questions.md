# **Part 4: Important Follow-up Questions**

These are the questions I would expect an interviewer to ask after the 15 questions.

| No. | Follow-up question                                              | Concept being tested     |
| --- | --------------------------------------------------------------- | ------------------------ |
| 1   | Is JavaScript synchronous or asynchronous?                      | Execution model          |
| 2   | Is Node.js really single-threaded?                              | Threads and Libuv        |
| 3   | What happens when the call stack is busy?                       | Event-loop blocking      |
| 4   | What is callback hell?                                          | Asynchronous programming |
| 5   | What is a closure?                                              | JavaScript fundamentals  |
| 6   | What is the difference between `require` and `import`?          | Module systems           |
| 7   | What happens when a module is imported twice?                   | Module caching           |
| 8   | What is the difference between `spawn`, `exec` and `fork`?      | Child processes          |
| 9   | What is the difference between `setImmediate` and `setTimeout`? | Event loop               |
| 10  | What happens if a Promise is rejected without a handler?        | Error handling           |
| 11  | How do you prevent unlimited concurrent API calls?              | Concurrency control      |
| 12  | How do you prevent a memory leak?                               | Memory management        |
| 13  | How do you handle uncaught exceptions?                          | Process stability        |
| 14  | How do you handle graceful shutdown?                            | Production reliability   |
| 15  | How do you implement rate limiting?                             | API security             |

## **Part 5: Test Your Understanding**

Let's do a small senior-level mock interview, one question at a time.

**Node.js knowledge check**

Question 1 of 4

**What will be the output?**

console.log('A');\
\
setTimeout(() => console.log('B'), 0);\
\
Promise.resolve().then(() => console.log('C'));\
\
process.nextTick(() => console.log('D'));\
\
console.log('E');

A, E, D, C, B

A, D, E, C, B

A, E, C, D, B

A, E, B, D, C

Check answer

**Preparation tip:** For a senior Node.js interview, focus especially on Questions 6, 8, 9, 10, 12 and 15. Interviewers often use these basic questions to move into event-loop internals, worker threads, production performance and system design.

