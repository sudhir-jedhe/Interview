# How do you revert a merge commit?

**74. How do you revert a merge commit?**

* You must specify the parent mainline number using `-m`:

```bash
git revert -m 1 <merge-commit-hash>

```

