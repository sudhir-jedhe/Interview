# NPM — 50 Interview Questions & Answers

> Split from `09-npm-interview.md` into **51** focused files (**SHA-256 verified, 0 bytes lost**).  
> Return to parent folder to continue.

| # | File | Topic / Question | Size |
| :-: | :--- | :--- | ---: |
| 0 | [00-intro-preamble.md](00-intro-preamble.md) | Introduction & Table of Contents | 4.5 KB |
| 1 | [01-1-what-is-npm-and-what-are-its.md](01-1-what-is-npm-and-what-are-its.md) | 1. What is npm and what are its main components? | 236 B |
| 2 | [02-2-what-is-the-role-of-package-json.md](02-2-what-is-the-role-of-package-json.md) | 2. What is the role of `package.json`? | 163 B |
| 3 | [03-3-what-does-npm-init-y-do.md](03-3-what-does-npm-init-y-do.md) | 3. What does `npm init -y` do? | 135 B |
| 4 | [04-4-where-are-globally-installed-packages-stored.md](04-4-where-are-globally-installed-packages-stored.md) | 4. Where are globally installed packages stored? | 191 B |
| 5 | [05-5-how-does-npm-resolve-package-execution-in.md](05-5-how-does-npm-resolve-package-execution-in.md) | 5. How does npm resolve package execution in npm scripts? | 258 B |
| 6 | [06-6-what-is-the-difference-between-npm-start.md](06-6-what-is-the-difference-between-npm-start.md) | 6. What is the difference between `npm start` / `npm test` and custom scripts? | 257 B |
| 7 | [07-7-what-is-npm-dedupe.md](07-7-what-is-npm-dedupe.md) | 7. What is `npm dedupe`? | 169 B |
| 8 | [08-8-what-does-npm-ls-or-npm-list.md](08-8-what-does-npm-ls-or-npm-list.md) | 8. What does `npm ls` (or `npm list`) do? | 185 B |
| 9 | [09-9-what-is-npm-doctor.md](09-9-what-is-npm-doctor.md) | 9. What is `npm doctor`? | 171 B |
| 10 | [10-10-what-is-bundleddependencies-in-package-json.md](10-10-what-is-bundleddependencies-in-package-json.md) | 10. What is `bundledDependencies` in `package.json`? | 289 B |
| 11 | [11-11-what-is-overrides-or-resolutions-in-package.md](11-11-what-is-overrides-or-resolutions-in-package.md) | 11. What is `overrides` (or `resolutions`) in `package.json`? | 262 B |
| 12 | [12-12-what-does-semver-0-x-x-versioning.md](12-12-what-does-semver-0-x-x-versioning.md) | 12. What does SemVer `0.x.x` versioning mean with `^` and `~`? | 218 B |
| 13 | [13-13-what-is-the-difference-between-npm-update.md](13-13-what-is-the-difference-between-npm-update.md) | 13. What is the difference between `npm update` and `npm install`? | 312 B |
| 14 | [14-14-what-is-npm-pack.md](14-14-what-is-npm-pack.md) | 14. What is `npm pack`? | 143 B |
| 15 | [15-15-what-is-the-difference-between-installing-via.md](15-15-what-is-the-difference-between-installing-via.md) | 15. What is the difference between installing via Git URL vs Registry? | 271 B |
| 16 | [16-16-what-is-npm-explain.md](16-16-what-is-npm-explain.md) | 16. What is `npm explain <pkg>`? | 160 B |
| 17 | [17-17-how-do-you-install-an-exact-version.md](17-17-how-do-you-install-an-exact-version.md) | 17. How do you install an exact version without semver prefixes? | 131 B |
| 18 | [18-18-what-are-git-dependency-prefixes-git-https.md](18-18-what-are-git-dependency-prefixes-git-https.md) | 18. What are Git dependency prefixes (`git+https`, `git+ssh`, `github:`)? | 200 B |
| 19 | [19-19-what-is-npm-ping.md](19-19-what-is-npm-ping.md) | 19. What is `npm ping`? | 107 B |
| 20 | [20-20-what-is-npm-view-versions.md](20-20-what-is-npm-view-versions.md) | 20. What is `npm view <package> versions`? | 199 B |
| 21 | [21-21-what-are-integrity-hashes-in-package-lock.md](21-21-what-are-integrity-hashes-in-package-lock.md) | 21. What are integrity hashes in `package-lock.json`? | 209 B |
| 22 | [22-22-how-do-you-run-npm-audit-in.md](22-22-how-do-you-run-npm-audit-in.md) | 22. How do you run `npm audit` in CI without breaking builds for low-level warnings? | 176 B |
| 23 | [23-23-what-is-npmrc-and-what-are-its.md](23-23-what-is-npmrc-and-what-are-its.md) | 23. What is `.npmrc` and what are its priority levels? | 251 B |
| 24 | [24-24-how-do-you-authenticate-with-private-registries.md](24-24-how-do-you-authenticate-with-private-registries.md) | 24. How do you authenticate with private registries (like Nexus, JFrog, GitHub Packages) in `.npmrc` | 262 B |
| 25 | [25-25-what-is-the-difference-between-production-and.md](25-25-what-is-the-difference-between-production-and.md) | 25. What is the difference between `--production` and `NODE_ENV=production` during `npm i`? | 184 B |
| 26 | [26-26-how-do-you-ignore-lifecycle-scripts-during.md](26-26-how-do-you-ignore-lifecycle-scripts-during.md) | 26. How do you ignore lifecycle scripts during install for security? | 160 B |
| 27 | [27-27-what-is-npm-shrinkwrap.md](27-27-what-is-npm-shrinkwrap.md) | 27. What is `npm shrinkwrap`? | 201 B |
| 28 | [28-28-how-do-you-fix-permission-errors-without.md](28-28-how-do-you-fix-permission-errors-without.md) | 28. How do you fix permission errors without `sudo npm install -g`? | 184 B |
| 29 | [29-29-what-is-npm-cache-verify.md](29-29-what-is-npm-cache-verify.md) | 29. What is `npm cache verify`? | 148 B |
| 30 | [30-30-how-does-npm-handle-supply-chain-2fa.md](30-30-how-does-npm-handle-supply-chain-2fa.md) | 30. How does npm handle supply-chain 2FA on publishing? | 205 B |
| 31 | [31-31-what-are-pre-and-post-lifecycle-scripts.md](31-31-what-are-pre-and-post-lifecycle-scripts.md) | 31. What are `pre` and `post` lifecycle scripts in npm? | 231 B |
| 32 | [32-32-how-do-you-pass-arguments-to-npm.md](32-32-how-do-you-pass-arguments-to-npm.md) | 32. How do you pass arguments to npm scripts? | 123 B |
| 33 | [33-33-what-are-npm-workspaces.md](33-33-what-are-npm-workspaces.md) | 33. What are npm Workspaces? | 190 B |
| 34 | [34-34-how-do-you-run-a-command-in.md](34-34-how-do-you-run-a-command-in.md) | 34. How do you run a command in a specific workspace? | 129 B |
| 35 | [35-35-what-is-npm-link-and-how-does.md](35-35-what-is-npm-link-and-how-does.md) | 35. What is `npm link` and how does it work internally? | 218 B |
| 36 | [36-36-how-do-you-unlink-an-npm-link.md](36-36-how-do-you-unlink-an-npm-link.md) | 36. How do you unlink an `npm link` package? | 120 B |
| 37 | [37-37-what-does-npm-version-do.md](37-37-what-does-npm-version-do.md) | 37. What does `npm version <major/minor/patch>` do? | 178 B |
| 38 | [38-38-what-is-npm-exec.md](38-38-what-is-npm-exec.md) | 38. What is `npm exec`? | 116 B |
| 39 | [39-39-what-is-npm-diff.md](39-39-what-is-npm-diff.md) | 39. What is `npm diff`? | 146 B |
| 40 | [40-40-what-is-npm-find-dupes.md](40-40-what-is-npm-find-dupes.md) | 40. What is `npm find-dupes`? | 160 B |
| 41 | [41-41-what-is-the-npmignore-file.md](41-41-what-is-the-npmignore-file.md) | 41. What is the `.npmignore` file? | 162 B |
| 42 | [42-42-how-does-files-in-package-json-interact.md](42-42-how-does-files-in-package-json-interact.md) | 42. How does `files` in `package.json` interact with `.npmignore`? | 236 B |
| 43 | [43-43-what-is-the-purpose-of-private-true.md](43-43-what-is-the-purpose-of-private-true.md) | 43. What is the purpose of `"private": true` in `package.json`? | 159 B |
| 44 | [44-44-what-are-npm-distribution-tags-dist-tag.md](44-44-what-are-npm-distribution-tags-dist-tag.md) | 44. What are npm distribution tags (`dist-tag`)? | 194 B |
| 45 | [45-45-what-is-a-scoped-package-e-g.md](45-45-what-is-a-scoped-package-e-g.md) | 45. What is a Scoped Package (e.g., `@angular/core`, `@types/node`)? | 247 B |
| 46 | [46-46-what-are-exports-and-main-fields-in.md](46-46-what-are-exports-and-main-fields-in.md) | 46. What are `"exports"` and `"main"` fields in `package.json`? | 268 B |
| 47 | [47-47-what-is-type-module-in-package-json.md](47-47-what-is-type-module-in-package-json.md) | 47. What is `"type": "module"` in `package.json`? | 185 B |
| 48 | [48-48-what-is-npm-unpublish-policy.md](48-48-what-is-npm-unpublish-policy.md) | 48. What is `npm unpublish` policy? | 250 B |
| 49 | [49-49-what-is-npm-deprecate-message.md](49-49-what-is-npm-deprecate-message.md) | 49. What is `npm deprecate <pkg> "message"`? | 167 B |
| 50 | [50-50-what-is-the-difference-between-npm-yarn.md](50-50-what-is-the-difference-between-npm-yarn.md) | 50. What is the difference between npm, Yarn, and pnpm? | 15.5 KB |
