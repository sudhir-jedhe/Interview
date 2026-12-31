# 11-await-does-not-work-as-expected-inside-array-prototype — Multiple Solutions (3 Approaches)

> Split from `11-await-does-not-work-as-expected-inside-array-prototype.md` into separate solution files (**SHA-256 verified, 0 bytes lost**).
> Back to parent folder: [../README.md](../README.md)

| # | File | Solution / Approach | Size |
| :-: | :--- | :--- | ---: |
| 0 | [00-problem-statement.md](00-problem-statement.md) | Problem Statement & Overview | 1.9 KB |
| 1 | [01-solution-1-sequential-execution-use-for-of.md](01-solution-1-sequential-execution-use-for-of.md) | Solution 1: Sequential Execution (Use `for...of` loop) | 620 B |
| 2 | [02-solution-2-parallel-execution-use-map-promise.md](02-solution-2-parallel-execution-use-map-promise.md) | Solution 2: Parallel Execution (Use `map()` + `Promise.all()`) | 767 B |
| 3 | [03-solution-3-controlled-batch-concurrency-execution-using.md](03-solution-3-controlled-batch-concurrency-execution-using.md) | Solution 3: Controlled Batch/Concurrency Execution (Using `p-limit` pattern) | 1.3 KB |
