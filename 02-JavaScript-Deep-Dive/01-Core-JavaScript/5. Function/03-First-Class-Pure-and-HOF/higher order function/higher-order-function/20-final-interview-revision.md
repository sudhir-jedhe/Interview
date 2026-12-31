# **Final interview revision**

| Question                               | Core concept                        | Difficulty            |
| -------------------------------------- | ----------------------------------- | --------------------- |
| Async once                             | Promise caching + closure           | Advanced              |
| Custom filter                          | Array iteration + sparse arrays     | Advanced              |
| Compose multiple arguments             | Function composition + reduceRight  | Advanced              |
| Retry HTTP errors                      | Async/await + error handling        | Advanced              |
| HOF vs callback vs closure vs currying | Functional programming fundamentals | Intermediate–Advanced |
| Memoization                            | Closure + Map + caching             | Advanced              |

## **Test your senior-level understanding**

**Senior JavaScript quiz**

6/6 answered

**1. Three components call the same onceAsync function simultaneously. How many API calls should happen?**

Three

Two

One

Incorrect – One

All callers receive the same cached Promise.

**2. Why does native filter skip sparse array holes?**

It checks whether each indexed property exists

It checks whether values are undefined

It uses JSON.stringify

Correct

The callback is invoked only for indexes that exist on the array or its prototype chain.

**3. Which function executes first in compose(square, double, add)?**

square

double

add

Incorrect – add

Composition executes right to left, so add receives the initial arguments.

**4. Should HTTP 400 normally be retried?**

Yes, always

No, it usually indicates an invalid request

Only after five seconds

Incorrect – No, it usually indicates an invalid request

Correct the request rather than retrying the same invalid input.

**5. Which concept explains why a counter function remembers its count?**

Currying

Closure

Callback

Incorrect – Closure

A closure retains access to its lexical environment.

**6. Why cache a Promise in memoizeAsync?**

To prevent duplicate concurrent requests

To convert the response to JSON

To avoid using async/await

Correct

Concurrent callers share the pending Promise rather than starting duplicate requests.

