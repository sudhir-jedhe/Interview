# How do you run npm audit in CI without breaking builds for low-level warnings?

**22. How do you run `npm audit` in CI without breaking builds for low-level warnings?**

* Use the severity flag: `npm audit --audit-level=high` or `--audit-level=critical`.

