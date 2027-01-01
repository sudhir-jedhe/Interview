# How do you recover a deleted commit or branch using reflog?

**76. How do you recover a deleted commit or branch using `reflog`?**

1. Run `git reflog` and find the commit SHA before the deletion/reset.
2. Recover via: `git checkout -b recovered-branch <commit-sha>`.

