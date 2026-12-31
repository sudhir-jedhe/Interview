# 3. High-Frequency Charts

Consider:

```text
Stock Market Dashboard
```

receiving:

```text
100 updates/second
```

React approach:

```text
WebSocket Event
↓
State Update
↓
Virtual DOM
↓
Diff
↓
Commit
```

100 times every second.

Instead, charting libraries typically update the rendering surface directly.

---

## Examples

```text
TradingView
Bloomberg Terminals
Crypto Exchanges
Monitoring Dashboards
```

Libraries such as:

```text
D3
Canvas-based Charts
WebGL Charts
High-performance Graphing Engines
```

often bypass React rendering for the drawing layer.

---

