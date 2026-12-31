# Git — 105 Interview Questions & Answers

> Split from `09-interview.md` into **106** focused files (**SHA-256 verified, 0 bytes lost**).  
> Back to parent folder: [../README.md](../README.md)

| # | File | Topic / Question | Size |
| :-: | :--- | :--- | ---: |
| 0 | [00-intro-preamble.md](00-intro-preamble.md) | Introduction & Table of Contents | 296 B |
| 1 | [001-1-what-is-git-and-how-does-it.md](001-1-what-is-git-and-how-does-it.md) | 1. What is Git and how does it differ from Centralized Version Control Systems (CVCS like SVN)? | 457 B |
| 2 | [002-2-what-are-the-three-primary-states-areas.md](002-2-what-are-the-three-primary-states-areas.md) | 2. What are the three primary states/areas in Git? | 366 B |
| 3 | [003-3-what-is-the-git-stash-area-and.md](003-3-what-is-the-git-stash-area-and.md) | 3. What is the Git Stash area and how does it fit into the architecture? | 246 B |
| 4 | [004-4-what-are-the-four-core-internal-object.md](004-4-what-are-the-four-core-internal-object.md) | 4. What are the four core internal object types in Git? | 516 B |
| 5 | [005-5-how-does-git-track-content-integrity-sha.md](005-5-how-does-git-track-content-integrity-sha.md) | 5. How does Git track content integrity (SHA-1 / SHA-256)? | 253 B |
| 6 | [006-6-what-is-head-in-git.md](006-6-what-is-head-in-git.md) | 6. What is `HEAD` in Git? | 187 B |
| 7 | [007-7-what-is-a-detached-head-state.md](007-7-what-is-a-detached-head-state.md) | 7. What is a "Detached HEAD" state? | 256 B |
| 8 | [008-8-what-does-git-init-do-internally.md](008-8-what-does-git-init-do-internally.md) | 8. What does `git init` do internally? | 170 B |
| 9 | [009-9-what-is-the-difference-between-git-init.md](009-9-what-is-the-difference-between-git-init.md) | 9. What is the difference between `git init` and `git init --bare`? | 338 B |
| 10 | [010-10-what-is-git-index.md](010-10-what-is-git-index.md) | 10. What is `.git/index`? | 157 B |
| 11 | [011-11-what-is-the-gitignore-file-and-what.md](011-11-what-is-the-gitignore-file-and-what.md) | 11. What is the `.gitignore` file and what can it NOT do? | 245 B |
| 12 | [012-12-what-is-gitkeep.md](012-12-what-is-gitkeep.md) | 12. What is `.gitkeep`? | 209 B |
| 13 | [013-13-what-is-the-global-configuration-file-location.md](013-13-what-is-the-global-configuration-file-location.md) | 13. What is the global configuration file location? | 152 B |
| 14 | [014-14-what-are-the-three-configuration-levels-in.md](014-14-what-are-the-three-configuration-levels-in.md) | 14. What are the three configuration levels in Git and their precedence? | 242 B |
| 15 | [015-15-what-is-the-gitattributes-file.md](015-15-what-is-the-gitattributes-file.md) | 15. What is the `.gitattributes` file? | 254 B |
| 16 | [016-16-what-is-the-difference-between-git-add.md](016-16-what-is-the-difference-between-git-add.md) | 16. What is the difference between `git add .` and `git add -A` (or `git add --all`)? | 278 B |
| 17 | [017-17-what-does-git-add-p-patch-mode.md](017-17-what-does-git-add-p-patch-mode.md) | 17. What does `git add -p` (patch mode) do? | 180 B |
| 18 | [018-18-what-is-the-difference-between-git-status.md](018-18-what-is-the-difference-between-git-status.md) | 18. What is the difference between `git status` and `git status -s`? | 281 B |
| 19 | [019-19-what-is-git-commit-amend.md](019-19-what-is-git-commit-amend.md) | 19. What is `git commit --amend`? | 204 B |
| 20 | [020-20-when-should-you-never-use-git-commit.md](020-20-when-should-you-never-use-git-commit.md) | 20. When should you NEVER use `git commit --amend`? | 189 B |
| 21 | [021-21-what-does-git-commit-m-vs-git.md](021-21-what-does-git-commit-m-vs-git.md) | 21. What does `git commit -m` vs `git commit -am` do? | 257 B |
| 22 | [022-22-how-do-you-view-a-commit-graph.md](022-22-how-do-you-view-a-commit-graph.md) | 22. How do you view a commit graph in the terminal? | 105 B |
| 23 | [023-23-what-does-git-log-p-display.md](023-23-what-does-git-log-p-display.md) | 23. What does `git log -p` display? | 134 B |
| 24 | [024-24-what-does-git-log-stat-show.md](024-24-what-does-git-log-stat-show.md) | 24. What does `git log --stat` show? | 158 B |
| 25 | [025-25-how-do-you-limit-git-log-by.md](025-25-how-do-you-limit-git-log-by.md) | 25. How do you limit `git log` by date or author? | 126 B |
| 26 | [026-26-how-do-you-search-for-commits-that.md](026-26-how-do-you-search-for-commits-that.md) | 26. How do you search for commits that changed a specific string across history? | 142 B |
| 27 | [027-27-what-is-git-show.md](027-27-what-is-git-show.md) | 27. What is `git show <commit-hash>`? | 131 B |
| 28 | [028-28-how-do-you-view-changes-between-working.md](028-28-how-do-you-view-changes-between-working.md) | 28. How do you view changes between working directory and the staging area? | 95 B |
| 29 | [029-29-how-do-you-view-changes-between-the.md](029-29-how-do-you-view-changes-between-the.md) | 29. How do you view changes between the staging area and the last commit? | 128 B |
| 30 | [030-30-how-do-you-view-differences-between-two.md](030-30-how-do-you-view-differences-between-two.md) | 30. How do you view differences between two branches? | 152 B |
| 31 | [031-31-what-is-a-git-branch-under-the.md](031-31-what-is-a-git-branch-under-the.md) | 31. What is a Git branch under the hood? | 188 B |
| 32 | [032-32-what-is-the-difference-between-git-branch.md](032-32-what-is-the-difference-between-git-branch.md) | 32. What is the difference between `git branch -d` and `git branch -D`? | 265 B |
| 33 | [033-33-what-is-the-difference-between-git-checkout.md](033-33-what-is-the-difference-between-git-checkout.md) | 33. What is the difference between `git checkout <branch>` and `git switch <branch>`? | 321 B |
| 34 | [034-34-what-is-the-difference-between-git-checkout.md](034-34-what-is-the-difference-between-git-checkout.md) | 34. What is the difference between `git checkout <file>` and `git restore <file>`? | 280 B |
| 35 | [035-35-what-is-a-fast-forward-merge.md](035-35-what-is-a-fast-forward-merge.md) | 35. What is a Fast-Forward merge? | 252 B |
| 36 | [036-36-what-is-a-3-way-merge-true.md](036-36-what-is-a-3-way-merge-true.md) | 36. What is a 3-Way Merge (True Merge)? | 228 B |
| 37 | [037-37-how-do-you-force-a-merge-commit.md](037-37-how-do-you-force-a-merge-commit.md) | 37. How do you force a merge commit even if a Fast-Forward is possible? | 179 B |
| 38 | [038-38-what-is-a-merge-conflict-and-why.md](038-38-what-is-a-merge-conflict-and-why.md) | 38. What is a Merge Conflict and why does it happen? | 238 B |
| 39 | [039-39-how-do-you-abort-an-in-progress.md](039-39-how-do-you-abort-an-in-progress.md) | 39. How do you abort an in-progress merge during conflict resolution? | 98 B |
| 40 | [040-40-what-are-conflict-markers-in-git.md](040-40-what-are-conflict-markers-in-git.md) | 40. What are conflict markers in Git? | 163 B |
| 41 | [041-41-what-is-git-merge-squash.md](041-41-what-is-git-merge-squash.md) | 41. What is `git merge --squash <branch>`? | 229 B |
| 42 | [042-42-what-is-the-difference-between-git-branch.md](042-42-what-is-the-difference-between-git-branch.md) | 42. What is the difference between `git branch -r` and `git branch -a`? | 163 B |
| 43 | [043-43-how-do-you-rename-a-local-git.md](043-43-how-do-you-rename-a-local-git.md) | 43. How do you rename a local Git branch? | 150 B |
| 44 | [044-44-how-do-you-rename-a-remote-branch.md](044-44-how-do-you-rename-a-remote-branch.md) | 44. How do you rename a remote branch? | 207 B |
| 45 | [045-45-what-is-an-orphaned-branch.md](045-45-what-is-an-orphaned-branch.md) | 45. What is an orphaned branch? | 220 B |
| 46 | [046-46-what-is-git-rebase-and-how-does.md](046-46-what-is-git-rebase-and-how-does.md) | 46. What is `git rebase` and how does it work under the hood? | 318 B |
| 47 | [047-47-what-is-the-main-difference-between-git.md](047-47-what-is-the-main-difference-between-git.md) | 47. What is the main difference between `git merge` and `git rebase`? | 267 B |
| 48 | [048-48-what-is-the-golden-rule-of-rebasing.md](048-48-what-is-the-golden-rule-of-rebasing.md) | 48. What is the "Golden Rule of Rebasing"? | 183 B |
| 49 | [049-49-what-is-interactive-rebasing-git-rebase-i.md](049-49-what-is-interactive-rebasing-git-rebase-i.md) | 49. What is Interactive Rebasing (`git rebase -i`)? | 147 B |
| 50 | [050-50-what-do-these-interactive-rebase-commands-do.md](050-50-what-do-these-interactive-rebase-commands-do.md) | 50. What do these interactive rebase commands do? | 426 B |
| 51 | [051-51-how-do-you-resolve-a-conflict-during.md](051-51-how-do-you-resolve-a-conflict-during.md) | 51. How do you resolve a conflict during a rebase? | 199 B |
| 52 | [052-52-how-do-you-abort-an-ongoing-rebase.md](052-52-how-do-you-abort-an-ongoing-rebase.md) | 52. How do you abort an ongoing rebase? | 69 B |
| 53 | [053-53-what-is-git-pull-rebase-and-why.md](053-53-what-is-git-pull-rebase-and-why.md) | 53. What is `git pull --rebase` and why is it used? | 214 B |
| 54 | [054-54-what-is-git-rebase-onto.md](054-54-what-is-git-rebase-onto.md) | 54. What is `git rebase --onto`? | 185 B |
| 55 | [055-55-what-is-the-rerere-feature-in-git.md](055-55-what-is-the-rerere-feature-in-git.md) | 55. What is the `rerere` feature in Git? | 337 B |
| 56 | [056-56-what-is-origin-in-git.md](056-56-what-is-origin-in-git.md) | 56. What is `origin` in Git? | 141 B |
| 57 | [057-57-what-does-git-remote-v-do.md](057-57-what-does-git-remote-v-do.md) | 57. What does `git remote -v` do? | 135 B |
| 58 | [058-58-how-do-you-add-a-new-remote.md](058-58-how-do-you-add-a-new-remote.md) | 58. How do you add a new remote repository? | 167 B |
| 59 | [059-59-what-is-the-difference-between-git-fetch.md](059-59-what-is-the-difference-between-git-fetch.md) | 59. What is the difference between `git fetch` and `git pull`? | 334 B |
| 60 | [060-60-what-is-an-upstream-tracking-branch.md](060-60-what-is-an-upstream-tracking-branch.md) | 60. What is an upstream tracking branch? | 209 B |
| 61 | [061-61-how-do-you-set-an-upstream-tracking.md](061-61-how-do-you-set-an-upstream-tracking.md) | 61. How do you set an upstream tracking branch on push? | 123 B |
| 62 | [062-62-what-does-git-push-force-do-and.md](062-62-what-does-git-push-force-do-and.md) | 62. What does `git push --force` do and why is it dangerous? | 199 B |
| 63 | [063-63-what-is-git-push-force-with-lease.md](063-63-what-is-git-push-force-with-lease.md) | 63. What is `git push --force-with-lease`? | 292 B |
| 64 | [064-64-how-do-you-delete-a-remote-branch.md](064-64-how-do-you-delete-a-remote-branch.md) | 64. How do you delete a remote branch? | 127 B |
| 65 | [065-65-how-do-you-delete-a-remote-tag.md](065-65-how-do-you-delete-a-remote-tag.md) | 65. How do you delete a remote tag? | 86 B |
| 66 | [066-66-what-is-git-remote-prune-origin.md](066-66-what-is-git-remote-prune-origin.md) | 66. What is `git remote prune origin`? | 172 B |
| 67 | [067-67-what-is-git-fetch-prune.md](067-67-what-is-git-fetch-prune.md) | 67. What is `git fetch --prune`? | 144 B |
| 68 | [068-68-what-is-the-difference-between-an-ssh.md](068-68-what-is-the-difference-between-an-ssh.md) | 68. What is the difference between an SSH key and Personal Access Token (PAT) for Git auth? | 295 B |
| 69 | [069-69-how-do-you-change-the-url-of.md](069-69-how-do-you-change-the-url-of.md) | 69. How do you change the URL of an existing remote? | 166 B |
| 70 | [070-70-what-is-a-git-fork-vs-a.md](070-70-what-is-a-git-fork-vs-a.md) | 70. What is a Git Fork vs a Git Clone? | 316 B |
| 71 | [071-71-what-are-the-three-modes-of-git.md](071-71-what-are-the-three-modes-of-git.md) | 71. What are the three modes of `git reset`? | 447 B |
| 72 | [072-72-what-is-the-difference-between-git-reset.md](072-72-what-is-the-difference-between-git-reset.md) | 72. What is the difference between `git reset` and `git revert`? | 312 B |
| 73 | [073-73-when-should-you-use-git-revert-over.md](073-73-when-should-you-use-git-revert-over.md) | 73. When should you use `git revert` over `git reset`? | 185 B |
| 74 | [074-74-how-do-you-revert-a-merge-commit.md](074-74-how-do-you-revert-a-merge-commit.md) | 74. How do you revert a merge commit? | 152 B |
| 75 | [075-75-what-is-git-reflog.md](075-75-what-is-git-reflog.md) | 75. What is `git reflog`? | 240 B |
| 76 | [076-76-how-do-you-recover-a-deleted-commit.md](076-76-how-do-you-recover-a-deleted-commit.md) | 76. How do you recover a deleted commit or branch using `reflog`? | 208 B |
| 77 | [077-77-how-do-you-unstage-a-file-without.md](077-77-how-do-you-unstage-a-file-without.md) | 77. How do you unstage a file without losing modifications? | 135 B |
| 78 | [078-78-how-do-you-discard-all-local-unstaged.md](078-78-how-do-you-discard-all-local-unstaged.md) | 78. How do you discard all local unstaged modifications in the working tree? | 134 B |
| 79 | [079-79-how-do-you-clean-untracked-files-and.md](079-79-how-do-you-clean-untracked-files-and.md) | 79. How do you clean untracked files and directories from your working directory? | 183 B |
| 80 | [080-80-what-is-git-stash-pop-vs-git.md](080-80-what-is-git-stash-pop-vs-git.md) | 80. What is `git stash pop` vs `git stash apply`? | 241 B |
| 81 | [081-81-how-do-you-view-all-existing-stashes.md](081-81-how-do-you-view-all-existing-stashes.md) | 81. How do you view all existing stashes? | 67 B |
| 82 | [082-82-how-do-you-stash-untracked-or-ignored.md](082-82-how-do-you-stash-untracked-or-ignored.md) | 82. How do you stash untracked or ignored files? | 165 B |
| 83 | [083-83-how-do-you-inspect-what-is-inside.md](083-83-how-do-you-inspect-what-is-inside.md) | 83. How do you inspect what is inside a stash without applying it? | 105 B |
| 84 | [084-84-what-is-git-cherry-pick.md](084-84-what-is-git-cherry-pick.md) | 84. What is `git cherry-pick <commit-hash>`? | 177 B |
| 85 | [085-85-how-do-you-cherry-pick-a-range.md](085-85-how-do-you-cherry-pick-a-range.md) | 85. How do you cherry-pick a range of commits? | 219 B |
| 86 | [086-86-what-is-git-bisect-and-how-does.md](086-86-what-is-git-bisect-and-how-does.md) | 86. What is `git bisect` and how does it work? | 447 B |
| 87 | [087-87-what-is-git-blame.md](087-87-what-is-git-blame.md) | 87. What is `git blame <file>`? | 130 B |
| 88 | [088-88-what-is-the-difference-between-git-porcelain.md](088-88-what-is-the-difference-between-git-porcelain.md) | 88. What is the difference between Git Porcelain and Plumbing commands? | 371 B |
| 89 | [089-89-what-does-git-cat-file-p-do.md](089-89-what-does-git-cat-file-p-do.md) | 89. What does `git cat-file -p <hash>` do? | 176 B |
| 90 | [090-90-what-does-git-hash-object-w-do.md](090-90-what-does-git-hash-object-w-do.md) | 90. What does `git hash-object -w <file>` do? | 177 B |
| 91 | [091-91-what-is-git-gc-garbage-collection.md](091-91-what-is-git-gc-garbage-collection.md) | 91. What is `git gc` (Garbage Collection)? | 198 B |
| 92 | [092-92-what-is-git-fsck.md](092-92-what-is-git-fsck.md) | 92. What is `git fsck`? | 184 B |
| 93 | [093-93-what-are-git-submodules-vs-git-subtrees.md](093-93-what-are-git-submodules-vs-git-subtrees.md) | 93. What are Git Submodules vs Git Subtrees? | 356 B |
| 94 | [094-94-what-is-git-lfs-large-file-storage.md](094-94-what-is-git-lfs-large-file-storage.md) | 94. What is Git LFS (Large File Storage)? | 246 B |
| 95 | [095-95-what-are-git-worktrees.md](095-95-what-are-git-worktrees.md) | 95. What are Git Worktrees? | 261 B |
| 96 | [096-96-what-are-git-hooks-and-where-are.md](096-96-what-are-git-hooks-and-where-are.md) | 96. What are Git Hooks and where are they located? | 228 B |
| 97 | [097-97-what-is-the-difference-between-client-side.md](097-97-what-is-the-difference-between-client-side.md) | 97. What is the difference between client-side and server-side hooks? | 428 B |
| 98 | [098-98-what-is-the-conventional-commits-specification.md](098-98-what-is-the-conventional-commits-specification.md) | 98. What is the Conventional Commits specification? | 317 B |
| 99 | [099-99-what-is-gitflow-workflow.md](099-99-what-is-gitflow-workflow.md) | 99. What is GitFlow Workflow? | 171 B |
| 100 | [100-100-what-is-trunk-based-development.md](100-100-what-is-trunk-based-development.md) | 100. What is Trunk-Based Development? | 294 B |
| 101 | [101-101-what-is-github-flow.md](101-101-what-is-github-flow.md) | 101. What is GitHub Flow? | 171 B |
| 102 | [102-102-what-is-a-git-tag-and-what.md](102-102-what-is-a-git-tag-and-what.md) | 102. What is a Git Tag and what are the two types? | 380 B |
| 103 | [103-103-how-do-you-push-local-tags-to.md](103-103-how-do-you-push-local-tags-to.md) | 103. How do you push local tags to a remote repository? | 140 B |
| 104 | [104-104-what-is-gpg-signing-in-git-and.md](104-104-what-is-gpg-signing-in-git-and.md) | 104. What is GPG signing in Git and why is it used? | 240 B |
| 105 | [105-105-how-do-you-fix-a-commit-pushed.md](105-105-how-do-you-fix-a-commit-pushed.md) | 105. How do you fix a commit pushed with the wrong author email? | 288 B |
