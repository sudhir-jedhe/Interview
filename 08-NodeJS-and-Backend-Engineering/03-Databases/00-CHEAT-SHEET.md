# Databases: SQL, NoSQL, Redis & Indexing — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Indexing & Query Performance Rules
- Index columns used in **`WHERE`**, **`JOIN ON`**, and **`ORDER BY`** (watch leftmost prefix rule on composite indexes `(a, b)`!).
- Eliminate **N+1 queries** with SQL `JOIN`s, `WHERE id IN (...)`, or GraphQL `DataLoader`.
- Run **`EXPLAIN ANALYZE`** before adding blind indexes (every index slows writes!).
