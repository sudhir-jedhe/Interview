# What is git push --force-with-lease?

**63. What is `git push --force-with-lease`?**

* A safer alternative to `--force`. It only permits overwriting the remote branch if your local remote-tracking branch (`origin/feature`) matches the actual tip on the remote server, preventing you from overwriting teammates' un-fetched work.

