# What is the difference between git fetch and git pull?

**59. What is the difference between `git fetch` and `git pull`?**

* `git fetch`: Downloads new commits, files, and refs from the remote repository into remote-tracking branches (`origin/main`) without modifying your working tree.
* `git pull`: Combines `git fetch` followed immediately by `git merge FETCH_HEAD` (or `git rebase`).

