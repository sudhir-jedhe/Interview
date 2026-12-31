# **Final revision – Quick interview cheat sheet**

| No. | Question                 | Key answer                                                         |
| --- | ------------------------ | ------------------------------------------------------------------ |
| 1   | Array vs Object          | Ordered collection vs key-value structure                          |
| 2   | typeof []                | Arrays are specialized objects                                     |
| 3   | Array(5) vs new Array(5) | Both create five holes                                             |
| 4   | Packed vs sparse         | Filled indexes vs missing indexes                                  |
| 5   | Assign beyond length     | Length increases; gaps become holes                                |
| 6   | fill([]) problem         | Shared object reference                                            |
| 7   | Shallow vs deep copy     | Shared nested references vs independent copies                     |
| 8   | slice vs splice          | Non-mutating extraction vs mutation                                |
| 9   | Mutating methods         | push, pop, shift, unshift, splice, sort, reverse, fill, copyWithin |
| 10  | Array comparison         | Reference equality                                                 |
| 11  | Array.from vs Array.of   | Convert vs construct from arguments                                |
| 12  | for...in vs for...of     | Keys vs values                                                     |
| 13  | Delete and length        | Delete does not reduce length                                      |
| 14  | delete vs splice         | Hole vs actual removal                                             |
| 15  | ES2023 methods           | toSorted, toReversed, toSpliced, with                              |

## **5 additional senior-level questions to practise**

1. Why does `map()` skip empty slots but `find()` can visit them as `undefined`?
2. What is the difference between `arr.length = 0` and `arr = []`?
3. How would you implement a custom `Array.prototype.map()` while preserving sparse-array behavior?
4. Why is `sort(() => Math.random() - 0.5)` not a reliable shuffle algorithm?
5. How would you efficiently update one item in a React array containing 100,000 objects?

These are good follow-ups because they test practical JavaScript behavior rather than just memorization.

