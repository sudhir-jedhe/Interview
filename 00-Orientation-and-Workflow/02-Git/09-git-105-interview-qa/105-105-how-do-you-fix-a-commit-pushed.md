# How do you fix a commit pushed with the wrong author email?

**105. How do you fix a commit pushed with the wrong author email?**

* For the latest commit: `git commit --amend --author="Name <email@example.com>" --no-edit` followed by `git push --force-with-lease`.
* For older commits across history: Use `git filter-repo` (or interactive rebase).
