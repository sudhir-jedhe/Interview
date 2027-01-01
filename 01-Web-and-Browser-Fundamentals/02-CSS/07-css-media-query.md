# CSS Media Query example

Sure! Here is a practical **CSS Media Query example** to make a React application responsive across mobile, tablet and desktop screens.

## **1. CSS Media Query example**

```css
.container {
  width: 80%;
  margin: auto;
  background-color: lightblue;
  padding: 20px;
}

/* Tablet */
@media (max-width: 768px) {
  .container {
    width: 90%;
    background-color: lightgreen;
  }
}

/* Mobile */
@media (max-width: 480px) {
  .container {
    width: 100%;
    background-color: lightcoral;
    padding: 10px;
  }
}
```

## **2. How it works**

| Screen size     | Applied CSS    |
| --------------- | -------------- |
| Above 768px     | Desktop styles |
| 481px – 768px   | Tablet styles  |
| 480px and below | Mobile styles  |

## **3. Practical React example – Responsive dashboard**

```js
function Dashboard() {
  return (
    <div className="dashboard">
      <div className="card">Account Balance</div>
      <div className="card">Transactions</div>
      <div className="card">Investments</div>
    </div>
  );
}
```

```css
.dashboard {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.card {
  padding: 20px;
  background: #e5e7eb;
  border-radius: 8px;
}

/* Tablet */
@media (max-width: 768px) {
  .dashboard {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile */
@media (max-width: 480px) {
  .dashboard {
    grid-template-columns: 1fr;
  }
}
```

## **4. Other useful media queries**

```css
/* Landscape orientation */
@media (orientation: landscape) {
  body {
    background: lightblue;
  }
}

/* Portrait orientation */
@media (orientation: portrait) {
  body {
    background: lightyellow;
  }
}

/* Dark mode preference */
@media (prefers-color-scheme: dark) {
  body {
    background: #111827;
    color: white;
  }
}

/* Print styles */
@media print {
  .no-print {
    display: none;
  }
}
```

## **5. Senior React interview question**

**Q: How do you make a React banking dashboard responsive?**

Interview answer:

I use a mobile-first responsive design approach with CSS media queries, Flexbox and CSS Grid.

For desktop, I display multiple dashboard cards in columns. For tablets, I reduce the number of columns, and for mobile devices, I switch to a single-column layout.

I also handle responsive navigation, tables, forms, modals and typography. I test the layouts using browser developer tools and different viewport sizes.

**Interview tip:** Media queries are not limited to screen width. You can also use them for orientation, dark mode, print styles and accessibility preferences such as reduced motion.
