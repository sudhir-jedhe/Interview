# Why do CSS selectors mixed up with cases fail to apply styles?

### 5. Why do CSS selectors mixed up with cases fail to apply styles?

While CSS keywords and standard tag names are case-insensitive, **parts that reference external markup identifiers can be case-sensitive depending on the document type**:

* **Class and ID selectors:** In HTML documents, `.myClass` and `.myclass` are strictly case-sensitive.
* **Attribute selectors:** Attribute values like `[data-status="active"]` or `[href="file.PDF"]` are case-sensitive unless explicitly flagged with the `i` flag: `[data-status="active" i]`.

---

