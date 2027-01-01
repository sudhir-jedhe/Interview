# Windowed Row Virtualizer From Scratch

Here is the full implementation covering windowed row virtualization, multi-level nested column headers with recursive tree rows, and complete Storybook stories written in pure React and TypeScript without external table or UI dependencies.

---

## 1. Windowed Row Virtualizer From Scratch

This hook computes scroll offsets, dynamically slices visible rows based on container height, and adds top/bottom buffer space via CSS translateY transforms.

```typescript
// hooks/useRowVirtualizer.ts
import { useState, useEffect, useRef, useCallback } from "react";

interface VirtualizerOptions {
  count: number;
  itemHeight: number;
  overscan?: number;
}

export function useRowVirtualizer({
  count,
  itemHeight,
  overscan = 5,
}: VirtualizerOptions) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(600);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const handleScroll = () => {
      setScrollTop(element.scrollTop);
    };

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerHeight(entry.contentRect.height);
      }
    });

    element.addEventListener("scroll", handleScroll, { passive: true });
    resizeObserver.observe(element);

    return () => {
      element.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
    };
  }, []);

  const totalHeight = count * itemHeight;
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    count - 1,
    Math.floor((scrollTop + containerHeight) / itemHeight) + overscan,
  );

  const virtualItems = [];
  for (let i = startIndex; i <= endIndex; i++) {
    virtualItems.push({
      index: i,
      offsetTop: i * itemHeight,
      height: itemHeight,
    });
  }

  const scrollToIndex = useCallback(
    (index: number) => {
      if (containerRef.current) {
        containerRef.current.scrollTop = index * itemHeight;
      }
    },
    [itemHeight],
  );

  return {
    containerRef,
    virtualItems,
    totalHeight,
    startIndex,
    endIndex,
    scrollToIndex,
  };
}
```

---

## 2. Nested Column Grouping & Recursive Tree Rows

### 2.1 Types & Grid Math Utilities

```typescript
// types/treeAndGrouping.ts
export interface HierarchicalColumnDef<T> {
  id: string;
  header: string;
  accessorKey?: keyof T;
  columns?: HierarchicalColumnDef<T>[];
  width?: number;
  pin?: "left" | "right" | false;
}

export interface TreeRowNode<T> {
  id: string | number;
  data: T;
  children?: TreeRowNode<T>[];
  expanded?: boolean;
}

export interface FlattenedTreeRow<T> {
  id: string | number;
  data: T;
  depth: number;
  hasChildren: boolean;
  expanded: boolean;
  parentId?: string | number | null;
}

export interface ColumnHeaderCell<T> {
  column: HierarchicalColumnDef<T>;
  rowSpan: number;
  colSpan: number;
  depth: number;
  isLeaf: boolean;
}
```

```typescript
// utils/treeAndColumns.ts
import {
  HierarchicalColumnDef,
  ColumnHeaderCell,
  TreeRowNode,
  FlattenedTreeRow,
} from "../types/treeAndGrouping";

export function getHeaderDepth<T>(columns: HierarchicalColumnDef<T>[]): number {
  let maxDepth = 0;
  function traverse(cols: HierarchicalColumnDef<T>[], currentDepth: number) {
    for (const col of cols) {
      if (col.columns && col.columns.length > 0) {
        traverse(col.columns, currentDepth + 1);
      } else {
        if (currentDepth > maxDepth) maxDepth = currentDepth;
      }
    }
  }
  traverse(columns, 1);
  return maxDepth;
}

export function getLeafColumns<T>(
  columns: HierarchicalColumnDef<T>[],
): HierarchicalColumnDef<T>[] {
  const leaves: HierarchicalColumnDef<T>[] = [];
  function traverse(cols: HierarchicalColumnDef<T>[]) {
    for (const col of cols) {
      if (col.columns && col.columns.length > 0) {
        traverse(col.columns);
      } else {
        leaves.push(col);
      }
    }
  }
  traverse(columns);
  return leaves;
}

export function buildHeaderMatrix<T>(
  columns: HierarchicalColumnDef<T>[],
): ColumnHeaderCell<T>[][] {
  const maxDepth = getHeaderDepth(columns);
  const matrix: ColumnHeaderCell<T>[][] = Array.from(
    { length: maxDepth },
    () => [],
  );

  function calculateColSpan(col: HierarchicalColumnDef<T>): number {
    if (!col.columns || col.columns.length === 0) return 1;
    return col.columns.reduce((sum, child) => sum + calculateColSpan(child), 0);
  }

  function traverse(cols: HierarchicalColumnDef<T>[], currentDepth: number) {
    for (const col of cols) {
      const isLeaf = !col.columns || col.columns.length === 0;
      const colSpan = calculateColSpan(col);
      const rowSpan = isLeaf ? maxDepth - currentDepth + 1 : 1;

      matrix[currentDepth - 1].push({
        column: col,
        rowSpan,
        colSpan,
        depth: currentDepth,
        isLeaf,
      });

      if (col.columns && col.columns.length > 0) {
        traverse(col.columns, currentDepth + 1);
      }
    }
  }

  traverse(columns, 1);
  return matrix;
}

export function flattenTreeRows<T>(
  nodes: TreeRowNode<T>[],
  expandedMap: Set<string | number>,
  depth = 0,
  parentId: string | number | null = null,
): FlattenedTreeRow<T>[] {
  const result: FlattenedTreeRow<T>[] = [];

  for (const node of nodes) {
    const isExpanded = expandedMap.has(node.id);
    const hasChildren = Boolean(node.children && node.children.length > 0);

    result.push({
      id: node.id,
      data: node.data,
      depth,
      hasChildren,
      expanded: isExpanded,
      parentId,
    });

    if (hasChildren && isExpanded && node.children) {
      result.push(
        ...flattenTreeRows(node.children, expandedMap, depth + 1, node.id),
      );
    }
  }

  return result;
}
```

---

## 3. Integrated Virtualized Tree Table Component

This component handles multi-level nested headers, sub-row collapsing/expanding, dynamic cell rendering, and high-performance row virtualization.

```js
// components/VirtualizedTreeTable.tsx
import React, { useState, useMemo } from 'react';
import { useRowVirtualizer } from '../hooks/useRowVirtualizer';
import { HierarchicalColumnDef, TreeRowNode } from '../types/treeAndGrouping';
import { buildHeaderMatrix, getLeafColumns, flattenTreeRows } from '../utils/treeAndColumns';

interface VirtualizedTreeTableProps<T> {
  data: TreeRowNode<T>[];
  columns: HierarchicalColumnDef<T>[];
  rowHeight?: number;
  viewportHeight?: number;
  onRowClick?: (row: T) => void;
}

export function VirtualizedTreeTable<T extends Record<string, any>>({
  data,
  columns,
  rowHeight = 40,
  viewportHeight = 500,
  onRowClick,
}: VirtualizedTreeTableProps<T>) {
  const [expandedIds, setExpandedIds] = useState<Set<string | number>>(new Set());

  const toggleExpand = (id: string | number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const headerMatrix = useMemo(() => buildHeaderMatrix(columns), [columns]);
  const leafColumns = useMemo(() => getLeafColumns(columns), [columns]);
  const flatRows = useMemo(() => flattenTreeRows(data, expandedIds), [data, expandedIds]);

  const { containerRef, virtualItems, totalHeight } = useRowVirtualizer({
    count: flatRows.length,
    itemHeight: rowHeight,
    overscan: 6,
  });

  return (
    <div
      style={{
        border: '1px solid #d1d5db',
        borderRadius: 8,
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui, sans-serif',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Scrollable Container */}
      <div
        ref={containerRef}
        style={{
          height: viewportHeight,
          overflowY: 'auto',
          overflowX: 'auto',
          position: 'relative',
        }}
      >
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            tableLayout: 'fixed',
          }}
        >
          {/* Header */}
          <thead
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 10,
              backgroundColor: '#f8fafc',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            }}
          >
            {headerMatrix.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <th
                    key={`${rIdx}-${cIdx}`}
                    rowSpan={cell.rowSpan}
                    colSpan={cell.colSpan}
                    style={{
                      border: '1px solid #e2e8f0',
                      padding: '8px 12px',
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#334155',
                      textAlign: 'left',
                      backgroundColor: '#f8fafc',
                      width: cell.column.width,
                    }}
                  >
                    {cell.column.header}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          {/* Virtual Body Spacer */}
          <tbody
            style={{
              height: `${totalHeight}px`,
              position: 'relative',
              width: '100%',
            }}
          >
            {virtualItems.map(({ index, offsetTop, height }) => {
              const row = flatRows[index];
              if (!row) return null;

              return (
                <tr
                  key={row.id}
                  onClick={() => onRowClick?.(row.data)}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: `${height}px`,
                    transform: `translateY(${offsetTop}px)`,
                    display: 'table',
                    tableLayout: 'fixed',
                    backgroundColor: index % 2 === 0 ? '#ffffff' : '#fcfcfd',
                    borderBottom: '1px solid #f1f5f9',
                    cursor: onRowClick ? 'pointer' : 'default',
                  }}
                >
                  {leafColumns.map((col, cIdx) => {
                    const isFirstCell = cIdx === 0;
                    const cellValue = col.accessorKey ? row.data[col.accessorKey] : '';

                    return (
                      <td
                        key={col.id}
                        style={{
                          padding: '0 12px',
                          height: `${height}px`,
                          borderRight: '1px solid #f1f5f9',
                          fontSize: 13,
                          color: '#0f172a',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          verticalAlign: 'middle',
                          width: col.width,
                        }}
                      >
                        {isFirstCell ? (
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              paddingLeft: `${row.depth * 20}px`,
                            }}
                          >
                            {row.hasChildren ? (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleExpand(row.id);
                                }}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  cursor: 'pointer',
                                  padding: '0 6px 0 0',
                                  fontSize: 12,
                                  color: '#64748b',
                                  lineHeight: 1,
                                }}
                              >
                                {row.expanded ? '▼' : '►'}
                              </button>
                            ) : (
                              <span style={{ display: 'inline-block', width: 14 }} />
                            )}
                            <span>{cellValue}</span>
                          </div>
                        ) : (
                          cellValue
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

```

---

## 4. Complete Storybook Configuration & Story States

### 4.1 Storybook Setup Files

```typescript
// .storybook/main.ts
import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  docs: {
    autodocs: "tag",
  },
};

export default config;
```

```typescript
// .storybook/preview.ts
import type { Preview } from "@storybook/react";

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    layout: "padded",
  },
};

export default preview;
```

---

### 4.2 Comprehensive Story Catalog

This single story file exports interactive implementations for Large-Scale Virtualization (50,000 items), Multi-Level Column Grouping, Deeply Nested Tree Rows, Faceted Filter Panels, and Inline Dynamic Cell Editing.

```js
// src/stories/EnterpriseTable.stories.tsx
import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { VirtualizedTreeTable } from '../components/VirtualizedTreeTable';
import { HierarchicalColumnDef, TreeRowNode } from '../types/treeAndGrouping';

const meta: Meta<typeof VirtualizedTreeTable> = {
  title: 'Enterprise Engine/Table States',
  component: VirtualizedTreeTable,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof VirtualizedTreeTable>;

// ==========================================
// 1. STATE: 50,000 VIRTUALIZED ROWS
// ==========================================
interface PerformanceRow {
  id: number;
  task: string;
  assignedTo: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  progress: number;
  budget: number;
}

const generateLargeDataSet = (rowCount: number): TreeRowNode<PerformanceRow>[] => {
  const priorities: ('Low' | 'Medium' | 'High' | 'Critical')[] = ['Low', 'Medium', 'High', 'Critical'];
  return Array.from({ length: rowCount }, (_, i) => ({
    id: i + 1,
    data: {
      id: i + 1,
      task: `System Task #${i + 1}`,
      assignedTo: `Engineer ${Math.floor(i % 50) + 1}`,
      priority: priorities[i % 4],
      progress: (i * 7) % 100,
      budget: Math.floor((i + 1) * 34.5),
    },
  }));
};

const virtualColumns: HierarchicalColumnDef<PerformanceRow>[] = [
  { id: 'id', header: 'ID', accessorKey: 'id', width: 80 },
  { id: 'task', header: 'Task Title', accessorKey: 'task', width: 220 },
  { id: 'assignedTo', header: 'Assignee', accessorKey: 'assignedTo', width: 160 },
  { id: 'priority', header: 'Priority', accessorKey: 'priority', width: 120 },
  { id: 'progress', header: 'Progress (%)', accessorKey: 'progress', width: 130 },
  { id: 'budget', header: 'Budget ($)', accessorKey: 'budget', width: 140 },
];

export const LargeScaleVirtualization: Story = {
  name: '1. Fully Virtualized (50,000 Rows)',
  render: () => (
    <div style={{ padding: 24 }}>
      <h3 style={{ margin: '0 0 12px 0' }}>Stress Test: 50,000 Virtualized Data Rows</h3>
      <VirtualizedTreeTable
        data={generateLargeDataSet(50000)}
        columns={virtualColumns}
        rowHeight={36}
        viewportHeight={550}
      />
    </div>
  ),
};

// ==========================================
// 2. STATE: MULTI-TIER NESTED COLUMN HEADERS
// ==========================================
interface EmployeeStats {
  id: number;
  department: string;
  name: string;
  email: string;
  q1Sales: number;
  q2Sales: number;
  q3Sales: number;
  q4Sales: number;
  bonus: number;
  health: string;
}

const groupedColumns: HierarchicalColumnDef<EmployeeStats>[] = [
  {
    id: 'dept',
    header: 'Organization',
    columns: [
      { id: 'department', header: 'Dept Name', accessorKey: 'department', width: 150 },
      {
        id: 'employeeInfo',
        header: 'Personal Details',
        columns: [
          { id: 'name', header: 'Full Name', accessorKey: 'name', width: 160 },
          { id: 'email', header: 'Corporate Email', accessorKey: 'email', width: 220 },
        ],
      },
    ],
  },
  {
    id: 'financials',
    header: 'Performance & Compensation',
    columns: [
      {
        id: 'salesMetrics',
        header: 'Sales Figures (Quarterly)',
        columns: [
          { id: 'q1Sales', header: 'Q1', accessorKey: 'q1Sales', width: 90 },
          { id: 'q2Sales', header: 'Q2', accessorKey: 'q2Sales', width: 90 },
          { id: 'q3Sales', header: 'Q3', accessorKey: 'q3Sales', width: 90 },
          { id: 'q4Sales', header: 'Q4', accessorKey: 'q4Sales', width: 90 },
        ],
      },
      { id: 'bonus', header: 'Annual Bonus ($)', accessorKey: 'bonus', width: 130 },
      { id: 'health', header: 'Plan Status', accessorKey: 'health', width: 110 },
    ],
  },
];

const employeeData: TreeRowNode<EmployeeStats>[] = [
  {
    id: 1,
    data: {
      id: 1,
      department: 'Engineering',
      name: 'Sarah Connor',
      email: 's.connor@cyberdyne.io',
      q1Sales: 12000,
      q2Sales: 14500,
      q3Sales: 19000,
      q4Sales: 24000,
      bonus: 8500,
      health: 'Platinum',
    },
  },
  {
    id: 2,
    data: {
      id: 2,
      department: 'Product',
      name: 'Miles Dyson',
      email: 'm.dyson@cyberdyne.io',
      q1Sales: 8000,
      q2Sales: 9500,
      q3Sales: 11000,
      q4Sales: 13000,
      bonus: 4200,
      health: 'Gold',
    },
  },
];

export const NestedColumnHeaders: Story = {
  name: '2. Multi-Level Column Grouping',
  render: () => (
    <div style={{ padding: 24 }}>
      <h3 style={{ margin: '0 0 12px 0' }}>3-Level Hierarchical Column Grouping with Row/Col Spans</h3>
      <VirtualizedTreeTable
        data={employeeData}
        columns={groupedColumns}
        rowHeight={40}
        viewportHeight={400}
      />
    </div>
  ),
};

// ==========================================
// 3. STATE: RECURSIVE SUB-ROWS / TREE HIERARCHY
// ==========================================
interface FileSystemNode {
  id: string;
  name: string;
  size: string;
  type: 'Folder' | 'TypeScript' | 'JSON' | 'Asset';
  modified: string;
}

const fileSystemTree: TreeRowNode<FileSystemNode>[] = [
  {
    id: 'src',
    data: { id: 'src', name: 'src', size: '--', type: 'Folder', modified: '2026-08-10' },
    children: [
      {
        id: 'src/components',
        data: { id: 'src/components', name: 'components', size: '--', type: 'Folder', modified: '2026-08-12' },
        children: [
          {
            id: 'src/components/Table.tsx',
            data: { id: 'src/components/Table.tsx', name: 'Table.tsx', size: '24 KB', type: 'TypeScript', modified: '2026-08-20' },
          },
          {
            id: 'src/components/Header.tsx',
            data: { id: 'src/components/Header.tsx', name: 'Header.tsx', size: '12 KB', type: 'TypeScript', modified: '2026-08-19' },
          },
        ],
      },
      {
        id: 'src/types.ts',
        data: { id: 'src/types.ts', name: 'types.ts', size: '8 KB', type: 'TypeScript', modified: '2026-08-22' },
      },
    ],
  },
  {
    id: 'package.json',
    data: { id: 'package.json', name: 'package.json', size: '2 KB', type: 'JSON', modified: '2026-08-01' },
  },
];

const fileColumns: HierarchicalColumnDef<FileSystemNode>[] = [
  { id: 'name', header: 'File / Folder Name', accessorKey: 'name', width: 280 },
  { id: 'size', header: 'File Size', accessorKey: 'size', width: 120 },
  { id: 'type', header: 'Type', accessorKey: 'type', width: 140 },
  { id: 'modified', header: 'Last Modified', accessorKey: 'modified', width: 150 },
];

export const DeepTreeHierarchy: Story = {
  name: '3. Deep Recursive Sub-Rows (Tree Table)',
  render: () => (
    <div style={{ padding: 24 }}>
      <h3 style={{ margin: '0 0 12px 0' }}>File Explorer: Nested Directory Expansion</h3>
      <VirtualizedTreeTable
        data={fileSystemTree}
        columns={fileColumns}
        rowHeight={38}
        viewportHeight={450}
      />
    </div>
  ),
};

// ==========================================
// 4. STATE: FACETED COLUMN FILTERS
// ==========================================
export const FacetedFiltersState: Story = {
  name: '4. Faceted Multi-Filter Drawer',
  render: () => {
    const [selectedStatuses, setSelectedStatuses] = useState<string[]>(['Active', 'Pending']);
    const [minPrice, setMinPrice] = useState(0);

    const items = [
      { id: 1, product: 'Compute Node XL', status: 'Active', price: 420 },
      { id: 2, product: 'Database Cluster', status: 'Pending', price: 850 },
      { id: 3, product: 'Edge Gateway', status: 'Decommissioned', price: 120 },
      { id: 4, product: 'Storage Bucket', status: 'Active', price: 65 },
    ];

    const filtered = items
      .filter((item) => selectedStatuses.includes(item.status))
      .filter((item) => item.price >= minPrice);

    return (
      <div style={{ padding: 24, display: 'flex', gap: 20 }}>
        {/* Facet Sidebar */}
        <div style={{ width: 220, borderRight: '1px solid #e2e8f0', paddingRight: 16 }}>
          <h4 style={{ margin: '0 0 12px 0' }}>Status Facet</h4>
          {['Active', 'Pending', 'Decommissioned'].map((status) => (
            <label key={status} style={{ display: 'block', marginBottom: 8, fontSize: 13 }}>
              <input
                type="checkbox"
                checked={selectedStatuses.includes(status)}
                onChange={(e) => {
                  setSelectedStatuses(
                    e.target.checked
                      ? [...selectedStatuses, status]
                      : selectedStatuses.filter((s) => s !== status)
                  );
                }}
              />{' '}
              {status}
            </label>
          ))}
          <h4 style={{ margin: '16px 0 8px 0' }}>Min Price: ${minPrice}</h4>
          <input
            type="range"
            min={0}
            max={1000}
            step={50}
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        {/* Table View */}
        <div style={{ flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #e2e8f0' }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                <th style={{ padding: 8, textAlign: 'left', border: '1px solid #e2e8f0' }}>Product</th>
                <th style={{ padding: 8, textAlign: 'left', border: '1px solid #e2e8f0' }}>Status</th>
                <th style={{ padding: 8, textAlign: 'left', border: '1px solid #e2e8f0' }}>Price</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td style={{ padding: 8, border: '1px solid #e2e8f0' }}>{r.product}</td>
                  <td style={{ padding: 8, border: '1px solid #e2e8f0' }}>{r.status}</td>
                  <td style={{ padding: 8, border: '1px solid #e2e8f0' }}>${r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  },
};

// ==========================================
// 5. STATE: INLINE CELL EDITING
// ==========================================
export const InlineCellEditingState: Story = {
  name: '5. Fast Inline Cell Editing',
  render: () => {
    const [rows, setRows] = useState([
      { id: 1, title: 'Alpha Release', owner: 'Alice', priority: 'High' },
      { id: 2, title: 'Security Audit', owner: 'Bob', priority: 'Critical' },
    ]);

    const handleUpdate = (id: number, field: string, value: string) => {
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
    };

    return (
      <div style={{ padding: 24 }}>
        <h3 style={{ margin: '0 0 12px 0' }}>Direct Focus Cell Mutation</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #e2e8f0' }}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={{ padding: 8, border: '1px solid #e2e8f0' }}>Task</th>
              <th style={{ padding: 8, border: '1px solid #e2e8f0' }}>Owner</th>
              <th style={{ padding: 8, border: '1px solid #e2e8f0' }}>Priority</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td style={{ padding: 4, border: '1px solid #e2e8f0' }}>
                  <input
                    defaultValue={row.title}
                    onBlur={(e) => handleUpdate(row.id, 'title', e.target.value)}
                    style={{ width: '100%', border: 'none', padding: 4 }}
                  />
                </td>
                <td style={{ padding: 4, border: '1px solid #e2e8f0' }}>
                  <input
                    defaultValue={row.owner}
                    onBlur={(e) => handleUpdate(row.id, 'owner', e.target.value)}
                    style={{ width: '100%', border: 'none', padding: 4 }}
                  />
                </td>
                <td style={{ padding: 4, border: '1px solid #e2e8f0' }}>
                  <select
                    value={row.priority}
                    onChange={(e) => handleUpdate(row.id, 'priority', e.target.value)}
                    style={{ width: '100%', border: 'none', padding: 4 }}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  },
};

```
