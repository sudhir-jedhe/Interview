# 9. CSS Styling

```css
.container {
  max-width: 600px;
  margin: 30px auto;

  background: #fff;
  padding: 20px;
  border-radius: 8px;

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.accordion {
  border: 1px solid #e5e7eb;

  border-radius: 8px;

  overflow: hidden;

  margin-bottom: 8px;
}

.accordion-header {
  width: 100%;

  display: flex;
  justify-content: space-between;

  align-items: center;

  padding: 12px 16px;

  background: #f9fafb;

  border: none;
  cursor: pointer;

  font-size: 16px;
  font-weight: 600;

  color: #111827;
}

.accordion-header:hover {
  background: #f3f4f6;
}

.accordion-content {
  max-height: 0;

  overflow: hidden;

  transition: max-height 0.3s ease-in-out;

  background: white;
}

.content-inner {
  padding: 12px 16px;
  color: #374151;
}

.icon {
  font-size: 22px;

  transition: transform 0.3s;
}

.accordion.open .icon {
  transform: rotate(180deg);
}
```

---

