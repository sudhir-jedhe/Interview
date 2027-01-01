# NormalizedFileExplorer.tsx

In a nested tree, renaming or adding a deeply nested file forces you to clone every ancestor array up to the root. Even with `React.memo`, passing a new `node` object reference down invalidates every ancestor along that path.

Normalizing the tree into a flat `Record<string, FileNode>` (the same pattern Redux Toolkit and VS Code use) solves this:

- **O(1) updates:** Renaming `Button.jsx` only creates a new object reference for `id: "3"`. Every other node reference stays identical.
- **Persistent expand/collapse:** `isExpanded` lives directly on each folder node in the map—collapsing a parent never wipes a child's `isExpanded` flag.
- **Targeted re-renders:** Each `FileNode` receives its own `node` by `id`, so `React.memo` skips every untouched branch in the tree.

### `NormalizedFileExplorer.tsx`

```js
import React, { useState, useCallback, memo, FormEvent } from "react";

// --- Normalized Types ---
export type NodeType = "file" | "folder";

export interface NormalizedNode {
  id: string;
  name: string;
  type: NodeType;
  parentId: string | null;
  childrenIds?: string[]; // Only present on folders
  isExpanded?: boolean; // Persists even when parent is collapsed
}

export type FileTreeMap = Record<string, NormalizedNode>;

// --- Initial Flat State (matching previous mock data) ---
const ROOT_ID = "root";

const initialNodes: FileTreeMap = {
  [ROOT_ID]: {
    id: ROOT_ID,
    name: "root",
    type: "folder",
    parentId: null,
    childrenIds: ["1", "6"],
    isExpanded: true,
  },
  "1": {
    id: "1",
    name: "src",
    type: "folder",
    parentId: ROOT_ID,
    childrenIds: ["2", "5"],
    isExpanded: true,
  },
  "2": {
    id: "2",
    name: "components",
    type: "folder",
    parentId: "1",
    childrenIds: ["3", "4"],
    isExpanded: false,
  },
  "3": { id: "3", name: "Button.jsx", type: "file", parentId: "2" },
  "4": { id: "4", name: "Modal.jsx", type: "file", parentId: "2" },
  "5": { id: "5", name: "App.jsx", type: "file", parentId: "1" },
  "6": { id: "6", name: "package.json", type: "file", parentId: ROOT_ID },
};

// --- Helper: Collect a node and all descendants for clean deletion ---
function collectSubtreeIds(nodes: FileTreeMap, targetId: string): string[] {
  const target = nodes[targetId];
  if (!target) return [];
  const ids = [targetId];
  if (target.childrenIds) {
    for (const childId of target.childrenIds) {
      ids.push(...collectSubtreeIds(nodes, childId));
    }
  }
  return ids;
}

// --- Memoized Node Component ---
interface FileNodeProps {
  nodeId: string;
  nodes: FileTreeMap;
  onToggle: (id: string) => void;
  onAdd: (parentId: string, name: string, type: NodeType) => void;
  onRename: (id: string, newName: string) => void;
  onDelete: (id: string) => void;
}

const FileNode = memo(function FileNode({
  nodeId,
  nodes,
  onToggle,
  onAdd,
  onRename,
  onDelete,
}: FileNodeProps) {
  const node = nodes[nodeId];
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState(node?.name ?? "");
  const [creatingType, setCreatingType] = useState<NodeType | null>(null);
  const [newName, setNewName] = useState("");

  if (!node) return null;

  const isFolder = node.type === "folder";
  const isExpanded = Boolean(node.isExpanded);

  const handleRenameSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = renameValue.trim();
    if (trimmed && trimmed !== node.name) {
      onRename(node.id, trimmed);
    }
    setIsRenaming(false);
  };

  const handleCreateSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (trimmed && creatingType) {
      onAdd(node.id, trimmed, creatingType);
    }
    setNewName("");
    setCreatingType(null);
  };

  return (
    <div style={{ marginLeft: "16px", lineHeight: "1.9" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <div
          onClick={isFolder && !isRenaming ? () => onToggle(node.id) : undefined}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            cursor: isFolder ? "pointer" : "default",
            userSelect: "none",
            flex: 1,
          }}
        >
          <span>{isFolder ? (isExpanded ? "📂" : "📁") : "📄"}</span>

          {isRenaming ? (
            <form onSubmit={handleRenameSubmit} style={{ display: "inline" }}>
              <input
                type="text"
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                onBlur={() => setIsRenaming(false)}
                onKeyDown={(e) => e.key === "Escape" && setIsRenaming(false)}
                autoFocus
                style={{ fontFamily: "monospace", fontSize: "13px" }}
              />
            </form>
          ) : (
            <span style={{ fontWeight: isFolder ? 500 : 400 }}>{node.name}</span>
          )}
        </div>

        <div style={{ display: "flex", gap: "4px" }}>
          {isFolder && (
            <>
              <button
                type="button"
                title="New File"
                onClick={() => {
                  setCreatingType("file");
                  if (!isExpanded) onToggle(node.id);
                }}
              >
                +📄
              </button>
              <button
                type="button"
                title="New Folder"
                onClick={() => {
                  setCreatingType("folder");
                  if (!isExpanded) onToggle(node.id);
                }}
              >
                +📁
              </button>
            </>
          )}
          <button
            type="button"
            title="Rename"
            onClick={() => {
              setRenameValue(node.name);
              setIsRenaming(true);
            }}
          >
            ✏️
          </button>
          <button type="button" title="Delete" onClick={() => onDelete(node.id)}>
            🗑️
          </button>
        </div>
      </div>

      {isFolder && creatingType && (
        <form onSubmit={handleCreateSubmit} style={{ marginLeft: "20px" }}>
          <span>{creatingType === "folder" ? "📁 " : "📄 "}</span>
          <input
            type="text"
            placeholder={`New ${creatingType} name...`}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onBlur={() => setCreatingType(null)}
            onKeyDown={(e) => e.key === "Escape" && setCreatingType(null)}
            autoFocus
            style={{ fontFamily: "monospace", fontSize: "13px" }}
          />
        </form>
      )}

      {isFolder && isExpanded && node.childrenIds && (
        <div>
          {node.childrenIds.map((childId) => (
            <FileNode
              key={childId}
              nodeId={childId}
              nodes={nodes}
              onToggle={onToggle}
              onAdd={onAdd}
              onRename={onRename}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
});

// --- Main Component ---
export default function NormalizedFileExplorer() {
  const [nodes, setNodes] = useState<FileTreeMap>(initialNodes);

  // O(1) toggle — does not touch any other node in the map
  const handleToggle = useCallback((id: string) => {
    setNodes((prev) => ({
      ...prev,
      [id]: { ...prev[id], isExpanded: !prev[id].isExpanded },
    }));
  }, []);

  // O(1) insert — updates only the parent's childrenIds + adds new entry
  const handleAdd = useCallback(
    (parentId: string, name: string, type: NodeType) => {
      const newId = crypto.randomUUID();
      setNodes((prev) => {
        const parent = prev[parentId];
        if (!parent || parent.type !== "folder") return prev;

        return {
          ...prev,
          [parentId]: {
            ...parent,
            isExpanded: true,
            childrenIds: [...(parent.childrenIds ?? []), newId],
          },
          [newId]: {
            id: newId,
            name,
            type,
            parentId,
            ...(type === "folder" ? { childrenIds: [], isExpanded: false } : {}),
          },
        };
      });
    },
    []
  );

  // O(1) rename — updates only the single target key
  const handleRename = useCallback((id: string, newName: string) => {
    setNodes((prev) => ({
      ...prev,
      [id]: { ...prev[id], name: newName },
    }));
  }, []);

  // Detaches from parent and removes orphaned descendants
  const handleDelete = useCallback((id: string) => {
    setNodes((prev) => {
      const target = prev[id];
      if (!target || target.parentId === null) return prev;

      const idsToRemove = new Set(collectSubtreeIds(prev, id));
      const next: FileTreeMap = {};

      for (const [key, value] of Object.entries(prev)) {
        if (!idsToRemove.has(key)) {
          next[key] = value;
        }
      }

      const parent = next[target.parentId];
      if (parent && parent.childrenIds) {
        next[target.parentId] = {
          ...parent,
          childrenIds: parent.childrenIds.filter((cid) => cid !== id),
        };
      }

      return next;
    });
  }, []);

  const rootChildren = nodes[ROOT_ID]?.childrenIds ?? [];

  return (
    <div style={{ fontFamily: "monospace", fontSize: "14px", maxWidth: "420px" }}>
      <div style={{ marginBottom: "8px", display: "flex", gap: "8px" }}>
        <button type="button" onClick={() => handleAdd(ROOT_ID, "new-file.ts", "file")}>
          + Root File
        </button>
        <button type="button" onClick={() => handleAdd(ROOT_ID, "new-folder", "folder")}>
          + Root Folder
        </button>
      </div>

      {rootChildren.map((childId) => (
        <FileNode
          key={childId}
          nodeId={childId}
          nodes={nodes}
          onToggle={handleToggle}
          onAdd={handleAdd}
          onRename={handleRename}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

```

### One Extra Performance Step for Large Trees

In the snippet above, `FileNode` receives the whole `nodes` map as a prop so `React.memo` still sees a new `nodes` reference on updates. In a 10,000-node tree, swap `useState` for **Zustand** (or `useSyncExternalStore`) so each `FileNode` subscribes strictly to its own slice:

```js
const node = useFileStore((state) => state.nodes[nodeId]);
```

With that one-line change, toggling `components` or renaming `Button.jsx` re-renders **only that single row**—not the rest of the tree.

Here is the upgraded **TypeScript** version of the Recursive File Explorer with full **Create, Rename, and Delete (CRUD)** support, while keeping the centralized `expandedIds` `Set` so nested folder states persist when a parent collapses.

### Key Architectural Upgrades

- **Pure Recursive Tree Helpers:** `insertNode`, `renameNode`, and `deleteNode` return new immutable arrays so React detects changes cleanly without mutating nested objects in place.
- **Discriminated Union Types:** `FileNodeData` cleanly separates `file` and `folder` nodes in TypeScript.
- **Auto-expand on Create:** Creating a file or folder inside a collapsed folder automatically adds that folder's `id` to `expandedIds` so the user immediately sees the new item.
- **Inline Rename & Create:** Pressing `Enter` confirms and `Escape` cancels—no jarring browser `prompt()` dialogs.

### `FileExplorer.tsx`

```js
import React, { useState, useCallback, memo, FormEvent } from "react";

// --- Types ---
export type NodeType = "file" | "folder";

export interface FileNodeData {
  id: number;
  name: string;
  type: NodeType;
  children?: FileNodeData[];
}

// --- Initial Mock Data ---
const initialData: FileNodeData[] = [
  {
    id: 1,
    name: "src",
    type: "folder",
    children: [
      {
        id: 2,
        name: "components",
        type: "folder",
        children: [
          { id: 3, name: "Button.jsx", type: "file" },
          { id: 4, name: "Modal.jsx", type: "file" },
        ],
      },
      { id: 5, name: "App.jsx", type: "file" },
    ],
  },
  { id: 6, name: "package.json", type: "file" },
];

// --- Pure Recursive Tree Helpers ---
function insertNode(
  nodes: FileNodeData[],
  parentId: number | null,
  newNode: FileNodeData
): FileNodeData[] {
  if (parentId === null) {
    return [...nodes, newNode];
  }

  return nodes.map((node) => {
    if (node.id === parentId && node.type === "folder") {
      return {
        ...node,
        children: [...(node.children ?? []), newNode],
      };
    }
    if (node.children) {
      return {
        ...node,
        children: insertNode(node.children, parentId, newNode),
      };
    }
    return node;
  });
}

function renameNode(
  nodes: FileNodeData[],
  targetId: number,
  newName: string
): FileNodeData[] {
  return nodes.map((node) => {
    if (node.id === targetId) {
      return { ...node, name: newName };
    }
    if (node.children) {
      return {
        ...node,
        children: renameNode(node.children, targetId, newName),
      };
    }
    return node;
  });
}

function deleteNode(nodes: FileNodeData[], targetId: number): FileNodeData[] {
  return nodes
    .filter((node) => node.id !== targetId)
    .map((node) => {
      if (node.children) {
        return {
          ...node,
          children: deleteNode(node.children, targetId),
        };
      }
      return node;
    });
}

// --- Recursive Node Component ---
interface FileNodeProps {
  node: FileNodeData;
  expandedIds: Set<number>;
  onToggle: (id: number) => void;
  onAdd: (parentId: number, name: string, type: NodeType) => void;
  onRename: (id: number, newName: string) => void;
  onDelete: (id: number) => void;
}

const FileNode = memo(function FileNode({
  node,
  expandedIds,
  onToggle,
  onAdd,
  onRename,
  onDelete,
}: FileNodeProps) {
  const isFolder = node.type === "folder";
  const isExpanded = expandedIds.has(node.id);

  // Local UI state for inline rename & create inputs
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState(node.name);
  const [creatingType, setCreatingType] = useState<NodeType | null>(null);
  const [newName, setNewName] = useState("");

  const handleRenameSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = renameValue.trim();
    if (trimmed && trimmed !== node.name) {
      onRename(node.id, trimmed);
    }
    setIsRenaming(false);
  };

  const handleCreateSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (trimmed && creatingType) {
      onAdd(node.id, trimmed, creatingType);
    }
    setNewName("");
    setCreatingType(null);
  };

  return (
    <div style={{ marginLeft: "16px", lineHeight: "1.9" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          userSelect: "none",
        }}
      >
        {/* Expand/Collapse + Icon + Name */}
        <div
          onClick={isFolder && !isRenaming ? () => onToggle(node.id) : undefined}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            cursor: isFolder ? "pointer" : "default",
            flex: 1,
          }}
        >
          <span>{isFolder ? (isExpanded ? "📂" : "📁") : "📄"}</span>

          {isRenaming ? (
            <form onSubmit={handleRenameSubmit} style={{ display: "inline" }}>
              <input
                type="text"
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                onBlur={() => setIsRenaming(false)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setIsRenaming(false);
                }}
                autoFocus
                style={{ fontFamily: "monospace", fontSize: "13px" }}
              />
            </form>
          ) : (
            <span style={{ fontWeight: isFolder ? 500 : 400 }}>{node.name}</span>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "4px" }}>
          {isFolder && (
            <>
              <button
                type="button"
                title="New File"
                onClick={() => {
                  setCreatingType("file");
                  if (!isExpanded) onToggle(node.id);
                }}
              >
                +📄
              </button>
              <button
                type="button"
                title="New Folder"
                onClick={() => {
                  setCreatingType("folder");
                  if (!isExpanded) onToggle(node.id);
                }}
              >
                +📁
              </button>
            </>
          )}
          <button
            type="button"
            title="Rename"
            onClick={() => {
              setRenameValue(node.name);
              setIsRenaming(true);
            }}
          >
            ✏️
          </button>
          <button
            type="button"
            title="Delete"
            onClick={() => onDelete(node.id)}
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Inline Create Input */}
      {isFolder && creatingType && (
        <form
          onSubmit={handleCreateSubmit}
          style={{ marginLeft: "20px", marginTop: "2px", marginBottom: "4px" }}
        >
          <span>{creatingType === "folder" ? "📁 " : "📄 "}</span>
          <input
            type="text"
            placeholder={`New ${creatingType} name...`}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onBlur={() => setCreatingType(null)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setCreatingType(null);
            }}
            autoFocus
            style={{ fontFamily: "monospace", fontSize: "13px" }}
          />
        </form>
      )}

      {/* Recursive Children */}
      {isFolder && isExpanded && node.children && (
        <div>
          {node.children.map((child) => (
            <FileNode
              key={child.id}
              node={child}
              expandedIds={expandedIds}
              onToggle={onToggle}
              onAdd={onAdd}
              onRename={onRename}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
});

// --- Main File Explorer Component ---
export default function FileExplorer() {
  const [tree, setTree] = useState<FileNodeData[]>(initialData);
  const [expandedIds, setExpandedIds] = useState<Set<number>>(() => new Set([1]));

  const handleToggle = useCallback((id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleAdd = useCallback(
    (parentId: number | null, name: string, type: NodeType) => {
      const newNode: FileNodeData = {
        id: Date.now(),
        name,
        type,
        ...(type === "folder" ? { children: [] } : {}),
      };

      setTree((prev) => insertNode(prev, parentId, newNode));

      if (parentId !== null) {
        setExpandedIds((prev) => {
          if (prev.has(parentId)) return prev;
          const next = new Set(prev);
          next.add(parentId);
          return next;
        });
      }
    },
    []
  );

  const handleRename = useCallback((id: number, newName: string) => {
    setTree((prev) => renameNode(prev, id, newName));
  }, []);

  const handleDelete = useCallback((id: number) => {
    setTree((prev) => deleteNode(prev, id));
    setExpandedIds((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  return (
    <div style={{ fontFamily: "monospace", fontSize: "14px", maxWidth: "420px" }}>
      <div style={{ marginBottom: "8px", display: "flex", gap: "8px" }}>
        <button
          type="button"
          onClick={() => handleAdd(null, "new-file.ts", "file")}
        >
          + Root File
        </button>
        <button
          type="button"
          onClick={() => handleAdd(null, "new-folder", "folder")}
        >
          + Root Folder
        </button>
      </div>

      {tree.map((node) => (
        <FileNode
          key={node.id}
          node={node}
          expandedIds={expandedIds}
          onToggle={handleToggle}
          onAdd={handleAdd}
          onRename={handleRename}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

```

### Interview Edge Case to Mention

Notice `handleDelete` cleans up the deleted `id` from `expandedIds`, and `handleAdd` uses `Date.now()` for quick uniqueness—in a production app, you'd swap that for `crypto.randomUUID()` (and switch `id` from `number` to `string`).
