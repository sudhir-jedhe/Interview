# **9. Practical interview exercise**

Try identifying which SOLID principle is being violated.

**Identify the SOLID violation**

5/5 answered

**1. A React component fetches API data, validates it, calculates tax, formats currency, and renders the dashboard.**

SRP

OCP

LSP

DIP

**Correct**

The component has several unrelated responsibilities and reasons to change.

**2. Every time a new payment method is added, developers must modify a large existing switch statement.**

SRP

OCP

ISP

LSP

**Correct**

The existing implementation is not designed to be extended without modifying stable code.

**3. A child account class overrides a withdrawal method and throws an error, even though the parent promises withdrawal is supported.**

DIP

LSP

SRP

ISP

**Correct**

The subtype cannot safely substitute for the parent behavior.

**4. A customer service implementation must implement admin-only operations that it does not support.**

OCP

DIP

ISP

SRP

**Correct**

The client is forced to depend on methods it does not need.

**5. A portfolio business service directly constructs a REST API client inside its constructor.**

LSP

SRP

DIP

OCP

**Correct**

The high-level business service is coupled to a low-level implementation.

# **Score: 5/5**

Try again

