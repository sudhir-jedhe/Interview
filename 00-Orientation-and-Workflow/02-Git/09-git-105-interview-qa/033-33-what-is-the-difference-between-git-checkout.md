# What is the difference between git checkout <branch> and git switch <branch>?

**33. What is the difference between `git checkout <branch>` and `git switch <branch>`?**

* `git checkout` is an overloaded legacy command (handles branches, commits, and file restorations).
* `git switch` (introduced in Git 2.23) is dedicated exclusively to switching and creating branches (`git switch -c <branch>`).

