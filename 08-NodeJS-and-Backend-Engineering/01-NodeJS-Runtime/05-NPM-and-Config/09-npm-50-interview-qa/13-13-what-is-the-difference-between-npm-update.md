# What is the difference between npm update and npm install?

**13. What is the difference between `npm update` and `npm install`?**

* `npm install` installs missing dependencies based on `package-lock.json`.
* `npm update` checks registry and updates dependencies up to the maximum version allowed by SemVer prefixes in `package.json`, then rewrites `package-lock.json`.

