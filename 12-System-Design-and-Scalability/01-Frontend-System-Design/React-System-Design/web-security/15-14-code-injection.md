# 14. Code Injection

Code injection attacks include:

- SQL injection
- OS command injection
- JavaScript injection
- Template injection

Attacker executes arbitrary code on server or browser.

---

## Real Examples

- SQL Injection compromised Sony Pictures
- Command injection compromised e-commerce sites
- Server-side template injection led to RCE at large SaaS platforms

---

## Prevention

✅ Never trust user input

✅ Escape queries (parameterized SQL)

✅ Avoid `eval`, `Function()`

✅ Sanitize HTML

✅ Use secure templating engines

✅ Validate input strictly

✅ Use ORMs (Prisma, TypeORM)

---

## Example — Bad SQL

```js
db.query(`SELECT * FROM users WHERE id=${id}`);
```

Attackers inject:

```txt
1 OR 1=1
```

Fix:

```js
db.query("SELECT * FROM users WHERE id=?", [id]);
```

Standard best practice.

---

