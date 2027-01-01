# Approach 2: Lightweight Native HTML5 Drag-and-Drop

### Approach 2: Lightweight Native HTML5 Drag-and-Drop

When zero external dependencies are required, rely directly on HTML5 `dragstart`, `dragover`, and `drop` events with an indicator line showing the target insertion boundary.

```js
import React, { useState } from 'react';
import { GripVertical, Trash2 } from 'lucide-react';
import { useList, ListItem } from './useList';

interface PipelineStage extends ListItem {
  name: string;
}

const INITIAL_STAGES: PipelineStage[] = [
  { id: 'stg_1', name: 'Lead Qualified' },
  { id: 'stg_2', name: 'Discovery Demo' },
  { id: 'stg_3', name: 'Proposal Sent' },
  { id: 'stg_4', name: 'Negotiation' },
];

export const NativeDraggableList = () => {
  const { items, move, remove } = useList<PipelineStage>(INITIAL_STAGES);

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dropIndicator, setDropIndicator] = useState<{
    targetIndex: number;
    position: 'before' | 'after';
  } | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    if (draggedIndex === null || draggedIndex === index) {
      setDropIndicator(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    const position = e.clientY < midY ? 'before' : 'after';

    setDropIndicator({ targetIndex: index, position });
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();

    if (draggedIndex !== null && dropIndicator) {
      const { position } = dropIndicator;
      let destination = position === 'after' ? targetIndex : targetIndex;

      // Adjust index offset when moving downwards
      if (draggedIndex < targetIndex && position === 'before') {
        destination = targetIndex - 1;
      } else if (draggedIndex > targetIndex && position === 'after') {
        destination = targetIndex + 1;
      }

      move(draggedIndex, destination);
    }

    setDraggedIndex(null);
    setDropIndicator(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDropIndicator(null);
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white border border-gray-200 rounded-xl shadow-xs space-y-3">
      <h3 className="text-sm font-semibold text-gray-900 border-b pb-2">Deal Pipeline Stages</h3>

      <ul className="space-y-1.5">
        {items.map((stage, idx) => {
          const isDragging = draggedIndex === idx;
          const isTarget = dropIndicator?.targetIndex === idx;

          return (
            <li
              key={stage.id}
              draggable
              onDragStart={(e) => handleDragStart(e, idx)}
              onDragOver={(e) => handleDragOver(e, idx)}
              onDrop={(e) => handleDrop(e, idx)}
              onDragEnd={handleDragEnd}
              className={`relative flex items-center justify-between p-2.5 rounded-lg border text-sm transition select-none ${
                isDragging ? 'opacity-30 bg-gray-100 border-dashed border-gray-400' : 'bg-white border-gray-200'
              }`}
            >
              {/* Drop Insertion Bar */}
              {isTarget && (
                <div
                  className={`absolute left-0 right-0 h-0.5 bg-indigo-600 rounded-full z-10 ${
                    dropIndicator.position === 'before' ? '-top-1' : '-bottom-1'
                  }`}
                />
              )}

              <div className="flex items-center gap-2 cursor-grab active:cursor-grabbing">
                <GripVertical className="h-4 w-4 text-gray-400" />
                <span className="font-medium text-gray-800">{stage.name}</span>
              </div>

              <button
                type="button"
                onClick={() => remove(stage.id)}
                className="p-1 text-gray-400 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

```

---

### Comparison of Approaches

| Feature              | `@dnd-kit`                                        | HTML5 Drag-and-Drop                         |
| -------------------- | ------------------------------------------------- | ------------------------------------------- |
| **Bundle Impact**    | ~10 KB min/gzip                                   | **0 KB** (Native browser API)               |
| **Touch / Mobile**   | Native pointer support                            | Requires manual touch listeners / polyfills |
| **Animation**        | Smooth layout transformations via `CSS.Transform` | None by default (instant DOM swap)          |
| **Accessibility**    | Built-in keyboard sorting (Space + Arrow keys)    | Must be implemented manually                |
| **Activation Guard** | `distance: 5` prevents conflicting click events   | Drag begins on browser threshold            |
