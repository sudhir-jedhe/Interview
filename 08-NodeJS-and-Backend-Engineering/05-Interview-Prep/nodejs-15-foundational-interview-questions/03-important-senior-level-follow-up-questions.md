# **Important senior-level follow-up questions**

These are likely follow-ups after the interviewer asks the above questions.

| Topic         | Follow-up question                                                               |
| ------------- | -------------------------------------------------------------------------------- |
| Event Loop    | What happens if a synchronous operation blocks the Event Loop?                   |
| Streams       | What is backpressure, and how do you handle it?                                  |
| nextTick      | Why can recursive `process.nextTick()` calls cause starvation?                   |
| spawn/fork    | Difference between child processes and worker threads?                           |
| Cluster       | How do you handle worker crashes in production?                                  |
| Modules       | Can CommonJS and ES modules work together?                                       |
| Callback Hell | Difference between `Promise.all()`, `Promise.allSettled()` and `Promise.race()`? |
| Buffers       | Difference between Buffer and Stream?                                            |
| Directories   | How do you get the equivalent of `__dirname` in ES modules?                      |
| Timers        | Difference between `setTimeout(fn, 0)` and `setImmediate()`?                     |

## **Test your senior-level understanding**

**Senior Node.js knowledge check**

0/5 answered

**1. A Node.js API becomes unresponsive while generating a large PDF synchronously. What is the likely issue?**

Database connection pooling

Event Loop blocking

Buffer allocation only

Cluster configuration

**2. A file is several GB in size. Which approach is generally most memory-efficient?**

fs.readFile()

JSON.parse()

fs.createReadStream()

Buffer.alloc() for the entire file

**3. What does write() returning false indicate?**

The data was rejected

The writable buffer reached its backpressure threshold

The stream is closed

The file was deleted

**4. Which is the key difference between fork() and worker_threads?**

Both always share the same V8 heap

fork() starts a separate process; worker_threads run threads within one process

worker_threads execute shell commands

fork() cannot communicate with its parent

**5. Why can recursive process.nextTick() calls be dangerous?**

They delete pending timers

They can starve I/O and prevent the Event Loop from progressing

They automatically terminate Node.js

They create additional worker processes

Submit answers

**My recommendation:** For a senior Node.js interview, don't stop at definitions. Be ready to explain how you would diagnose Event Loop blocking, manage backpressure, handle worker crashes, and prevent memory leaks in a production banking API.

