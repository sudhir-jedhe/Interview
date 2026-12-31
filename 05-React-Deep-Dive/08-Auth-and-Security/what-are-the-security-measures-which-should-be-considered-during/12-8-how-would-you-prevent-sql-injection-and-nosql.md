# **8. How would you prevent SQL Injection and NoSQL Injection?**

Both attacks happen when untrusted input changes the meaning of a database query.

## **A. SQL Injection**

### **Vulnerable implementation**

```javascript
const email = req.body.email;

const query = `
  SELECT * FROM users
  WHERE email = '${email}'
`;

const result = await db.query(query);
```

An attacker can manipulate the input to change the SQL query.

### **Secure implementation: Parameterized queries**

```javascript
const email = req.body.email;

const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
```

The database treats the email as a parameter rather than executable SQL.

### **Using Sequelize**

```javascript
const users = await sequelize.query(
  "SELECT * FROM users WHERE email = :email",
  {
    replacements: {
      email: req.body.email,
    },
    type: QueryTypes.SELECT,
  },
);
```

## **B. NoSQL Injection**

Consider MongoDB.

### **Vulnerable implementation**

```javascript
app.post("/login", async (req, res) => {
  const user = await User.findOne({
    email: req.body.email,
    password: req.body.password,
  });

  res.json(user);
});
```

The application accepts arbitrary objects instead of validating expected string values.

### **Secure implementation**

```javascript
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      message: "Invalid input",
    });
  }

  const user = await User.findOne({
    email,
  });

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  res.json({
    message: "Login successful",
  });
});
```

### **Additional protections**

- Use schema validation with Zod or Joi.
- Never accept arbitrary database query objects.
- Allowlist sortable and filterable fields.
- Avoid constructing raw database queries from user input.
- Use least-privilege database credentials.
- Keep database libraries updated.

### **Comparison**

| SQL Injection              | NoSQL Injection                    |
| -------------------------- | ---------------------------------- |
| Manipulates SQL statements | Manipulates NoSQL query structures |
| Parameterized queries      | Strict query construction          |
| Prepared statements        | Schema and type validation         |
| ORM query binding          | Safe MongoDB filters               |

**Interview takeaway:** Input validation is important, but it does not replace parameterized queries or safe database query construction.

