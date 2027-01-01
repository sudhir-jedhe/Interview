# What are Git Submodules vs Git Subtrees?

**93. What are Git Submodules vs Git Subtrees?**

* **Submodule:** A pointer commit SHA tracking a specific external Git repository embedded inside your repo. Requires `git submodule update --init`.
* **Subtree:** Merges the external repository's code directly into your repository tree as standard files and commits, requiring no special client configs.

