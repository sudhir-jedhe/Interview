# What is .npmrc and what are its priority levels?

**23. What is `.npmrc` and what are its priority levels?**

* Config file for npm settings. Order of resolution:

1. Project-level (`/path/to/project/.npmrc`)
2. User-level (`~/.npmrc`)
3. Global-level (`$PREFIX/etc/npmrc`)
4. Built-in npm defaults.

