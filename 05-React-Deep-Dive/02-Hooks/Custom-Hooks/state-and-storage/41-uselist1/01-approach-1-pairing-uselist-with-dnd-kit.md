# Approach 1: Pairing useList with @dnd-kit

### Approach 1: Pairing `useList` with `@dnd-kit`

`@dnd-kit` exposes an `onDragEnd` event returning `active.id` and `over.id`. You find their indexes and pass them directly into `list.move(oldIndex, newIndex)`.

#### 1. Installation

```bash
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities lucide-react

```

#### 2. Reorderable List Component

```js
import React from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';
import { useList, ListItem } from './useList';

interface Task extends ListItem {
  title: string;
  tag: string;
}

const INITIAL_TASKS: Task[] = [
  { id: 'task-1', title: 'Draft API specification', tag: 'Architecture' },
  { id: 'task-2', title: 'Audit OAuth token lifetimes', tag: 'Security' },
  { id: 'task-3', title: 'Write integration test suites', tag: 'QA' },
  { id: 'task-4', title: 'Benchmark Redis serialization', tag: 'Backend' },
];

export const SortableTaskList = () => {
  const { items, move, remove } = useList<Task>(INITIAL_TASKS);

  // Require dragging 5px before initiating drag to avoid conflicting with button clicks
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        move(oldIndex, newIndex);
      }
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white border border-gray-200 rounded-xl shadow-xs space-y-3">
      <div className="flex items-center justify-between border-b pb-2">
        <h3 className="text-sm font-semibold text-gray-900">Sprint Backlog</h3>
        <span className="text-xs text-gray-500 font-medium">{items.length} items</span>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          <ul className="space-y-2">
            {items.map((task) => (
              <SortableItem
                key={task.id}
                task={task}
                onRemove={() => remove(task.id)}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
};

// Child Sortable Row
const SortableItem = ({ task, onRemove }: { task: Task; onRemove: () => void }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 20 : 1,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between p-2.5 rounded-lg border text-sm transition-colors ${
        isDragging
          ? 'bg-indigo-50/80 border-indigo-300 shadow-md opacity-90'
          : 'bg-white border-gray-200 hover:border-gray-300'
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        {/* Dedicated Drag Handle */}
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Drag to reorder ${task.title}`}
          className="text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing p-0.5 rounded focus:outline-hidden"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <div className="truncate">
          <p className="font-medium text-gray-800 truncate">{task.title}</p>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
            {task.tag}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onRemove}
        className="p-1 text-gray-400 hover:text-red-600 rounded transition-colors"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
};

```

---
