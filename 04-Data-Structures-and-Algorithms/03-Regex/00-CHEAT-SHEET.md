# Regular Expressions (Regex) — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

## Core Tokens & Flags

| Token / Flag | Meaning | Example |
| :--- | :--- | :--- |
| `\d` / `\D` | Digit / non-digit | `\d{4}` → year |
| `\w` / `\W` | Word char `[a-zA-Z0-9_]` / non-word | `\w+` |
| `\s` / `\S` | Whitespace / non-whitespace | `\s+` |
| `^` / `$` | Start / end of string (or line with `m`) | `^\d+$` |
| `\b` | Word boundary | `\bcat\b` |
| `+?`, `*?` | Lazy (non-greedy) quantifier | `".*?"` |
| `(?:...)` | Non-capturing group | `(?:https?)://` |
| `(?=...)` / `(?!...)` | Positive / negative lookahead | `\d+(?=px)` |
| `(?<=...)` / `(?<!...)` | Positive / negative lookbehind | `(?<=\$)\d+` |
| `g` / `i` / `m` / `s` | Global / case-insensitive / multiline / dotAll | `/foo/gi` |

## ReDoS Safety Rule
Avoid nested quantifiers like `(a+)+$` or `([a-zA-Z]+)*` on untrusted user input — they cause **exponential catastrophic backtracking** and freeze the Node.js / browser main thread!
