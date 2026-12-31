# **Senior-level JavaScript interview practice**

Try answering these before looking up the solutions.

**JavaScript output quiz**

6/6 revealed

**1. What is the output of console.log(typeof NaN)?**

Hide answer

**number**

NaN is a special numeric value, not a separate JavaScript type.

**2. What is the output of [] == false?**

Hide answer

**true**

Abstract equality performs coercion. An empty array converts to an empty string, then to zero.

**3. What is the output of Promise.resolve().then(() => console.log('A')); console.log('B')?**

Hide answer

**B, then A**

Synchronous code executes before the Promise microtask.

**4. Why does const obj = {}; obj.name = 'Alex' work?**

Hide answer

**const prevents rebinding, not object mutation.**

The object reference remains unchanged even though its properties can be changed.

**5. What is the output of [1, 2, 3].map(parseInt)?**

Hide answer

**[1, NaN, NaN]**

map passes value, index, and array. parseInt interprets the index as its radix.

**6. What is the difference between Promise.all and Promise.allSettled?**

Hide answer

**all rejects on the first rejection; allSettled waits for every input to settle.**

Use all when every operation must succeed; allSettled when you need individual outcomes.

**Next part:** React interview questions — components, props, state, lifecycle, hooks, controlled forms, routing, API integration, rendering, performance, and React 18/19.

