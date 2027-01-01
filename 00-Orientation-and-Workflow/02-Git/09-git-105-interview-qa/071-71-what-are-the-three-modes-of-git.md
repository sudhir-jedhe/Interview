# What are the three modes of git reset?

**71. What are the three modes of `git reset`?**

* **`--soft`:** Moves `HEAD` pointer to the target commit; leaves the Staging Area and Working Directory untouched.
* **`--mixed` (Default):** Moves `HEAD` and resets the Staging Area to match; leaves the Working Directory untouched.
* **`--hard`:** Moves `HEAD`, resets the Staging Area, and completely overwrites the Working Directory to match the target commit (destroys uncommitted changes).

