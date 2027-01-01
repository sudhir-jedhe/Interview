# What is a Git Tag and what are the two types?

**102. What is a Git Tag and what are the two types?**

* A permanent bookmark pointing to a specific commit, typically used for releases (e.g., `v1.0.0`).
* **Lightweight Tag:** A simple pointer to a commit hash (`git tag v1.0.0`).
* **Annotated Tag:** A full Git object containing tagger name, email, date, GPG signature, and message (`git tag -a v1.0.0 -m "Release v1.0.0"`).

