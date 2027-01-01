# What is the difference between git add . and git add -A (or git add --all)?

**16. What is the difference between `git add .` and `git add -A` (or `git add --all`)?**

* In modern Git (v2.0+), both stage all new, modified, and deleted files across the entire repository tree. In legacy Git, `git add .` only staged files within the current subdirectory.

