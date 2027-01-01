# How does files in package.json interact with .npmignore?

**42. How does `files` in `package.json` interact with `.npmignore`?**

* The `files` field is an allowlist array. When declared, only specified files/directories are included in the build tarball, taking precedence over ignore rules.

