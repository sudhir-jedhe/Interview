# What are "exports" and "main" fields in package.json?

**46. What are `"exports"` and `"main"` fields in `package.json`?**

* `"main"`: Legacy CommonJS entry point file.
* `"exports"`: Modern Node.js standard providing conditional entry points (CJS vs ESM via `import`/`require`, types resolution, subpath encapsulation).

