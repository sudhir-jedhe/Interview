# Best Use Cases for Shadow DOM

Not every React application needs Shadow DOM.

Its biggest value appears when **true encapsulation** is required.

---

## 1. Design Systems

Example:

```text
Company UI Library
Button
Modal
Date Picker
Dropdown
```

Requirements:

```text
Reusable
Framework Independent
Protected from Host CSS
```

Shadow DOM is ideal.

---

## 2. Web Components

Web Components are built around:

```text
Custom Elements
Templates
Slots
Shadow DOM
```

Shadow DOM is a core browser capability used to encapsulate Web Components.

---

## 3. Third-Party Widgets

Examples:

```text
Live Chat Widget
Payment Widget
Analytics Widget
Feedback Widget
```

Installed on:

```text
Thousands of Unknown Websites
```

You cannot trust host-page CSS.

Shadow DOM protects the widget from customer styles.

---

## 4. Micro-Frontends

Multiple teams:

```text
Angular
React
Vue
Lit
```

on the same page.

Benefits:

```text
Style Isolation
DOM Isolation
Reduced CSS Conflicts
```

---

## 5. Browser Extensions

Examples:

```text
Grammarly
Password Managers
Browser Toolbars
```

Need to inject UI into arbitrary pages.

Shadow DOM prevents site CSS from breaking extension UI.

---

## 6. Enterprise Embedded Components

Example:

```text
Shared Date Picker
Chart Component
User Profile Card
```

used across:

```text
20+ Applications
```

Shadow DOM ensures consistent behaviour regardless of the host application.

---

