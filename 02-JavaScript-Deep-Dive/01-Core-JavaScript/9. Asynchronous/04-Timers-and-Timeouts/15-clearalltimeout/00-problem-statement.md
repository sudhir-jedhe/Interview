# Problem Statement

To implement the `clearAllTimeout()` function, we need to keep track of all the active timers set by `setTimeout()`. Once we have that, we can clear each of those timers when `clearAllTimeout()` is invoked.

Here are a few different approaches to solving the problem, which leverage different methods for storing the timer IDs and overriding `setTimeout` to intercept and capture the timer IDs.

