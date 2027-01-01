# What is git bisect and how does it work?

**86. What is `git bisect` and how does it work?**

* A binary-search debugging tool to find the exact commit that introduced a bug.
* Workflow:

1. `git bisect start`
2. `git bisect bad` (current version has the bug)
3. `git bisect good <known-good-commit>`
4. Git checks out intermediate commits; you test and mark `git bisect good` or `git bisect bad` until it isolates the offending commit.
5. `git bisect reset` to return to original state.

