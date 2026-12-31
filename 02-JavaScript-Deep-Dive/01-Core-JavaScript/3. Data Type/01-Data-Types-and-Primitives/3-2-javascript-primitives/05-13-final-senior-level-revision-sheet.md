# **13. Final senior-level revision sheet**

| No. | Topic                            | Key answer                                                            |
| --- | -------------------------------- | --------------------------------------------------------------------- |
| 1   | Pass-by-value vs reference       | JavaScript always passes values; object references are copied values. |
| 2   | Object vs reference copy         | New object vs another reference to the same object.                   |
| 3   | Shallow copy                     | Outer object is new; nested references are shared.                    |
| 4   | Object.assign vs structuredClone | Shallow copy vs deep clone of supported values.                       |
| 5   | React immutability               | Helps React detect changes and keeps state predictable.               |
| 6   | React object identity            | Uses identity comparisons in state and optimization decisions.        |
| 7   | Object.is vs ===                 | Differences for NaN and positive/negative zero.                       |
| 8   | Garbage collection               | Unreachable objects become eligible, not immediately collected.       |
| 9   | Closure memory retention         | Reachable closures can retain captured data.                          |
| 10  | Memory leak                      | Unnecessary objects remain reachable.                                 |
| 11  | Deep clone special objects       | Use structuredClone for supported values.                             |
| 12  | JSON cloning limitations         | Cannot faithfully represent many JavaScript values.                   |

## **14. Quick assessment: Senior React interview**

**Test your knowledge**

6 / 6 answered

**1. What happens when an object is passed to a function?**

The object is always deep-copied

A copy of its reference value is passed

JavaScript uses true pass-by-reference

**Correct**

JavaScript passes the object reference by value.

**2. What happens to nested objects after using {...original}?**

They are automatically deep-cloned

Their references are shared

They become immutable

**Incorrect — Their references are shared**

Spread syntax performs a shallow copy.

**3. Which comparison does React use for state equality?**

Object.is

JSON.stringify

Deep equality

**Correct**

React uses Object.is for state equality checks.

**4. Which API supports circular references and Map/Set cloning?**

Object.assign

JSON.parse(JSON.stringify())

structuredClone

**Incorrect — structuredClone**

structuredClone supports circular references, Map and Set.

**5. Does an unreachable object get collected immediately?**

Always

No, collection timing is not guaranteed

Only after page reload

**Correct**

Unreachable objects are eligible for collection; the collector decides when to reclaim memory.

**6. Can a closure legitimately retain a large object?**

No, closures never retain memory

Yes, if the closure needs access to it

Only in React

**Correct**

Closures retain access to captured bindings as needed.

Submit answers

