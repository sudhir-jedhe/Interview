# What is git rebase and how does it work under the hood?

**46. What is `git rebase` and how does it work under the hood?**

* Replays commits from the current branch on top of another base tip. Git finds the common ancestor, stores current branch commits as temporary patches (`.git/rebase-apply`), resets the branch to the target base, and applies each patch sequentially.

