# What are the four core internal object types in Git?

**4. What are the four core internal object types in Git?**

* **Blob:** Stores pure raw file contents (unnamed, no permissions).
* **Tree:** Represents a directory; maps filenames, file modes/permissions, and pointers to blobs or child trees.
* **Commit:** Contains a pointer to a root tree object, parent commit hash(es), author/committer metadata, timestamps, and the commit message.
* **Annotated Tag:** A permanent pointer to a specific commit object containing tagger metadata, GPG signatures, and a message.

