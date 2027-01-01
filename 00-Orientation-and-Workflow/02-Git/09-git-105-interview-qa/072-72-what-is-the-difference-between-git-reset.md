# What is the difference between git reset and git revert?

**72. What is the difference between `git reset` and `git revert`?**

* `git reset`: Rewrites history by moving the branch pointer backward, discarding commits.
* `git revert`: Forward-moving undo. Creates a brand-new commit that applies the exact inverse diff of target commit(s), preserving original history.

