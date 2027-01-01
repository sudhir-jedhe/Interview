# Solution 1: React Implementation

### Solution 1: React Implementation

#### 1. Recursive Data Structure & Tree Component

```js
import React, { useEffect, useRef } from 'react';

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

export type CheckedStateMap = Record<string, boolean>; // id -> isChecked

interface IndeterminateCheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  indeterminate: boolean;
  onChange: (checked: boolean) => void;
}

// Custom Checkbox that safely applies the DOM .indeterminate property
const Checkbox: React.FC<IndeterminateCheckboxProps> = ({
  id,
  label,
  checked,
  indeterminate,
  onChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <label className="flex items-center gap-2 cursor-pointer select-none py-1">
      <input
        ref={inputRef}
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
      />
      <span className="text-sm font-medium text-gray-800">{label}</span>
    </label>
  );
};

```

---

#### 2. Tree Traversal & State Computation Engine

```js
// Helper: Collect all descendant IDs under a node (including itself)
function getAllDescendantIds(node: TreeNode): string[] {
  const ids: string[] = [node.id];
  if (node.children) {
    for (const child of node.children) {
      ids.push(...getAllDescendantIds(child));
    }
  }
  return ids;
}

// Helper: Determine node's { checked, indeterminate } state based on descendants
function getNodeStatus(
  node: TreeNode,
  checkedMap: CheckedStateMap
): { checked: boolean; indeterminate: boolean } {
  // Leaf node
  if (!node.children || node.children.length === 0) {
    return {
      checked: Boolean(checkedMap[node.id]),
      indeterminate: false,
    };
  }

  // Intermediate node: Evaluate all children recursively
  let checkedCount = 0;
  let hasIndeterminateChild = false;

  for (const child of node.children) {
    const childStatus = getNodeStatus(child, checkedMap);
    if (childStatus.checked) checkedCount++;
    if (childStatus.indeterminate) hasIndeterminateChild = true;
  }

  const allChecked = checkedCount === node.children.length;
  const noneChecked = checkedCount === 0;

  if (allChecked) {
    return { checked: true, indeterminate: false };
  }
  if (noneChecked && !hasIndeterminateChild) {
    return { checked: false, indeterminate: false };
  }

  // Partially checked
  return { checked: false, indeterminate: true };
}

```

---

#### 3. Main Recursive Tree View

```js
interface NestedCheckboxesProps {
  data: TreeNode[];
}

export const NestedCheckboxes: React.FC<NestedCheckboxesProps> = ({ data }) => {
  const [checkedMap, setCheckedMap] = React.useState<CheckedStateMap>({});

  const handleToggle = (node: TreeNode, nextChecked: boolean) => {
    const descendantIds = getAllDescendantIds(node);
    setCheckedMap((prev) => {
      const next = { ...prev };
      for (const id of descendantIds) {
        next[id] = nextChecked;
      }
      return next;
    });
  };

  const renderNode = (node: TreeNode) => {
    const { checked, indeterminate } = getNodeStatus(node, checkedMap);

    return (
      <div key={node.id} className="ml-5">
        <Checkbox
          id={node.id}
          label={node.label}
          checked={checked}
          indeterminate={indeterminate}
          onChange={(newChecked) => handleToggle(node, newChecked)}
        />
        {node.children && node.children.length > 0 && (
          <div className="border-l border-gray-200 ml-2 pl-2">
            {node.children.map(renderNode)}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 max-w-md">
      {data.map(renderNode)}
    </div>
  );
};

```

---
