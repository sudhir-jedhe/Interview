# **5. Composition over Inheritance**

## **What is Composition over Inheritance?**

Composition over Inheritance means building complex functionality by combining smaller, reusable functions or components instead of relying heavily on class inheritance.

In React, composition is particularly important because React encourages reusable components and component composition.

### **Real-world scenario**

Imagine an enterprise application with different types of dashboard cards:

- Revenue card.
- Customer card.
- Investment card.
- Transaction card.

All cards share common features:

- Header.
- Content.
- Footer.
- Optional actions.

But each card has different content and behavior.

Instead of creating a large inheritance hierarchy, we can compose reusable components.

### **Example 1: Inheritance approach**

```text
class DashboardCard {
  renderHeader() {
    return "Dashboard";
  }

  renderFooter() {
    return "View Details";
  }
}

class RevenueCard extends DashboardCard {
  render() {
    return {
      header: this.renderHeader(),
      content: "Revenue: ₹500000",
      footer: this.renderFooter()
    };
  }
}

class CustomerCard extends DashboardCard {
  render() {
    return {
      header: this.renderHeader(),
      content: "Customers: 1000",
      footer: this.renderFooter()
    };
  }
}
```

Problems:

- Inheritance creates a parent-child dependency.
- Subclasses may inherit methods they don't need.
- Complex hierarchies become difficult to extend.
- Different variations of behavior become difficult to manage.

### **Example 2: Composition approach in React**

Create a reusable Card component.

```jsx
function Card({ title, children, footer }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{title}</h3>
      </div>

      <div className="card-content">
        {children}
      </div>

      <div className="card-footer">
        {footer}
      </div>
    </div>
  );
}
```

Revenue card:

```jsx
function RevenueCard() {
  return (
    <Card
      title="Revenue"
      footer={<button>View Details</button>}
    >
      <h2>₹5,00,000</h2>
      <p>Monthly Revenue</p>
    </Card>
  );
}
```

Customer card:

```jsx
function CustomerCard() {
  return (
    <Card
      title="Customers"
      footer={<button>View Customers</button>}
    >
      <h2>1000</h2>
      <p>Total Customers</p>
    </Card>
  );
}
```

**Composition architecture**

**Reusable Card**

Header + Content + Footer

**RevenueCard**

# **₹5L**

Monthly revenue

**CustomerCard**

