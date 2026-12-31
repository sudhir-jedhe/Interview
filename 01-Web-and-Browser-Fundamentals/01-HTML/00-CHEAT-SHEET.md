# HTML5 & Semantic Accessibility — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Semantic Landmarks
`<header>` · `<nav>` · `<main>` (one per page!) · `<article>` · `<section>` · `<aside>` · `<footer>`

## 2. Core Accessibility Rules (WCAG)
- Always prefer **native HTML** (`<button>`, `<a>`, `<label>`, `<table>`) over `<div role="button">`.
- Keep heading order sequential (`h1` → `h2` → `h3`), never skip just for font size.
- Form inputs need explicit `<label for="id">` or `aria-labelledby`.
- Meaningful images need descriptive `alt=""`; decorative images use `alt=""` (empty string).

## 3. Self-Check
### Q1. `<button>` vs `<a href>` — when do you use each?
<details><summary>Show Answer</summary>
Use **`<a>`** for navigation (changes URL / opens page) and **`<button>`** for actions (submit, open modal, toggle state).
</details>
