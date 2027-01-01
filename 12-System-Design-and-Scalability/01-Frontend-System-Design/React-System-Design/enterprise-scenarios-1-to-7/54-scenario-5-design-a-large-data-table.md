# **Scenario 5: Design a Large Data Table**

Very common senior React interview scenario

[Online payments in South Africa: a look at the payments landscape](https://images.openai.com/static-rsc-4/WRAHeqnx_2DYMDsBwkPMQgOYB9Biwjm7jxLgb69mlv6h9yQxhUE0PAti90x6qEMGSL3-jz33l2hwfgae8sHeiwqzjs79bOceh5Qch4eDM6kyTxvU8DAHWkX5vMKOtuKcDOX2UDW9hzjxY_nZGo6v-3ZwlIKl4hx2tTCrrOxdPhk?purpose=inline)

[stitch.money](https://stitch.money/blog/payments-in-south-africa-a-look-at-the-landscape?utm_source=chatgpt.com)

## **5.1 Business requirements**

Imagine a financial application showing millions of transaction records.

Users need to:

- Search transactions.
- Filter by date.
- Filter by transaction type.
- Sort columns.
- Navigate pages.
- Select rows.
- Export data.
- View transaction details.
- Support responsive layouts.

### **Main challenge**

Rendering hundreds of thousands of DOM elements simultaneously can create severe performance problems.

For example:

```js
{
  transactions.map((transaction) => (
    <TransactionRow key={transaction.id} transaction={transaction} />
  ));
}
```

If `transactions` contains 100,000 records, React may need to manage an enormous number of elements.

## **5.2 Recommended architecture**

```text
TransactionPage
│
├── TransactionToolbar
│   ├── SearchInput
│   ├── DateRangeFilter
│   ├── TypeFilter
│   └── ExportButton
│
├── TransactionSummary
│
├── TransactionTable
│   ├── TableHeader
│   ├── VirtualizedRows
│   └── TableFooter
│
└── TransactionDetailsDrawer
```

## **5.3 Server-side pagination**

Instead of downloading every transaction, request a limited number of records.

Example API:

```text
GET /api/transactions?page=1&pageSize=50&sortBy=date&sortOrder=desc
```

Response:

```json
{
  "items": [
    {
      "id": "TXN001",
      "amount": 5000,
      "type": "CREDIT",
      "date": "2026-12-22"
    }
  ],
  "page": 1,
  "pageSize": 50,
  "totalRecords": 250000
}
```

React state:

```text
const [page, setPage] = useState(1);
const [pageSize, setPageSize] = useState(50);
```

When the user changes pages, fetch only the requested page.

## **5.4 Server-side filtering and sorting**

For large datasets, filtering and sorting should generally happen on the backend.

Example:

```text
GET /api/transactions
    ?page=1
    &pageSize=50
    &type=CREDIT
    &sortBy=amount
    &sortOrder=desc
```

Benefits:

- Reduced browser memory usage.
- Reduced network payload.
- Faster filtering across large datasets.
- Better database query optimization.

The backend must validate allowed sort fields and filter parameters rather than directly trusting arbitrary client-supplied SQL-like expressions.

## **5.5 Virtualization**

Virtualization renders only the rows visible in the viewport, plus a small buffer.

[Programming Blog & Tutorials - Unwired Learning](https://images.openai.com/static-rsc-4/F-z8GGWncU9Ej-A1z6zLX_vdApGixsHH-9niVkZ9TPNyvHzdGD0xUPeV9OSNUYGwLQ_VLZB7ke8aklvm4S9nRWJ9IEe5S9v065PKQc400jqzGHXO-YZEqY5CB8N00BbWc5F9Hv2I5zFNobO7yBa6rqoiDshElprlJXfpRkVvI4U?purpose=inline)

[unwiredlearning.com](https://unwiredlearning.com/blog/react-virtualized-lists?utm_source=chatgpt.com)

Popular libraries:

- `@tanstack/react-virtual`
- `react-window`
- `react-virtuoso`

Example using TanStack Virtual:

```js
import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

export default function TransactionList({ transactions }) {
  const parentRef = useRef(null);

  const rowVirtualizer = useVirtualizer({
    count: transactions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
    overscan: 5,
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: 500,
        overflow: "auto",
      }}
    >
      <div
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          position: "relative",
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const transaction = transactions[virtualRow.index];

          return (
            <div
              key={transaction.id}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: `${virtualRow.size}px`,
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              {transaction.id} - {transaction.amount}
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

### **Pagination vs virtualization**

| Pagination                          | Virtualization                              |
| ----------------------------------- | ------------------------------------------- |
| Loads records in separate pages     | Renders visible rows from available records |
| Limits API payload when server-side | Reduces rendered DOM nodes                  |
| Useful for large remote datasets    | Useful for long scrolling interfaces        |
| Users navigate pages                | Users scroll through rows                   |

They can be combined. Virtualization alone does not automatically reduce the number of records downloaded from the backend.

## **5.6 Debounced search**

Avoid making an API request for every keystroke.

```js
import { useEffect, useState } from "react";

function useDebouncedValue(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

Usage:

```js
function TransactionSearch() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebouncedValue(search);

  useEffect(() => {
    // Fetch transactions using debouncedSearch.
  }, [debouncedSearch]);

  return (
    <input
      value={search}
      onChange={(event) => setSearch(event.target.value)}
      placeholder="Search transactions"
    />
  );
}
```

In production, also cancel or ignore outdated requests so a slow previous search cannot overwrite newer results.

## **5.7 Exporting large datasets**

Do not download 250,000 records into React and create a huge CSV in the browser.

A better approach:

1. Submit export criteria to backend.
2. Backend generates the report asynchronously.
3. Backend stores the generated file securely.
4. Frontend receives an export job ID.
5. Frontend polls or receives completion notification.
6. User downloads the authorized file.

### **Interview questions**

- How do you render 100,000 rows efficiently?
- What is the difference between pagination and virtualization?
- When would you use server-side sorting?
- How do you implement debounced search?
- How would you handle exporting millions of records?
- How do you prevent stale API responses?

**Senior-level insight:** For large enterprise tables, combine server-side pagination/filtering with virtualization when the user experience benefits from continuous scrolling.
