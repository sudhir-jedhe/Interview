# What is the difference between git checkout <file> and git restore <file>?

**34. What is the difference between `git checkout <file>` and `git restore <file>`?**

* `git checkout -- <file>` discards working directory changes (overloaded).
* `git restore <file>` (Git 2.23+) specifically un-modifies or discards unstaged changes in the working directory.

