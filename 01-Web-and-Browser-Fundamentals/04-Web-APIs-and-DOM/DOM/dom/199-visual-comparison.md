# Visual Comparison

## Virtual DOM Only

```text
100,000 Rows

VDOM:
100,000 Nodes

DOM:
100,000 Nodes
```

Diffing is efficient.

Memory is not.

---

## Virtual DOM + Virtualization

```text
100,000 Rows

VDOM:
40 Nodes

DOM:
40 Nodes
```

Now React has far less work to perform.

---

