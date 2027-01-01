# Types & Component Implementation

Here is a complete, lightweight, zero-dependency **Custom Select / Dropdown** component built from scratch in React with TypeScript.

It includes **click-outside dismissal**, **keyboard navigation** (Arrow keys, Enter, Escape), **search/filter**, and **custom option rendering**.

---

### 1. Types & Component Implementation

```js
// components/CustomSelect.tsx
import React, { useState, useRef, useEffect, useId } from 'react';

export interface SelectOption<T = string | number> {
  value: T;
  label: string;
  disabled?: boolean;
}

interface CustomSelectProps<T = string | number> {
  options: SelectOption<T>[];
  value?: T;
  placeholder?: string;
  onChange: (value: T) => void;
  searchable?: boolean;
  disabled?: boolean;
}

export function CustomSelect<T extends string | number>({
  options,
  value,
  placeholder = 'Select an option...',
  onChange,
  searchable = false,
  disabled = false,
}: CustomSelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  // Selected Option Resolution
  const selectedOption = options.find((opt) => opt.value === value);

  // Filtered Options for Search
  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Close on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Auto-focus search input when opened
  useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen, searchable]);

  // Keyboard Navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    if (!isOpen) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
        e.preventDefault();
        setIsOpen(true);
        setHighlightedIndex(0);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < filteredOptions.length - 1 ? prev + 1 : 0
        );
        break;

      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredOptions.length - 1
        );
        break;

      case 'Enter':
      case ' ':
        e.preventDefault();
        if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
          const opt = filteredOptions[highlightedIndex];
          if (!opt.disabled) {
            onChange(opt.value);
            setIsOpen(false);
            setSearchQuery('');
          }
        }
        break;

      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        setSearchQuery('');
        break;

      case 'Tab':
        setIsOpen(false);
        setSearchQuery('');
        break;
    }
  };

  const handleSelectOption = (opt: SelectOption<T>) => {
    if (opt.disabled) return;
    onChange(opt.value);
    setIsOpen(false);
    setSearchQuery('');
    setHighlightedIndex(-1);
  };

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 280,
        fontFamily: 'Inter, system-ui, sans-serif',
        userSelect: 'none',
      }}
    >
      {/* Control / Trigger Box */}
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 12px',
          fontSize: '14px',
          textAlign: 'left',
          background: disabled ? '#f1f5f9' : '#ffffff',
          border: `1px solid ${isOpen ? '#2563eb' : '#cbd5e1'}`,
          borderRadius: '6px',
          cursor: disabled ? 'not-allowed' : 'pointer',
          outline: 'none',
          boxShadow: isOpen ? '0 0 0 2px rgba(37, 99, 235, 0.2)' : 'none',
          color: selectedOption ? '#0f172a' : '#94a3b8',
          transition: 'border-color 0.15s, box-shadow 0.15s',
        }}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span
          style={{
            marginLeft: 8,
            fontSize: 10,
            color: '#64748b',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.15s ease',
          }}
        >
          ▼
        </span>
      </button>

      {/* Floating Dropdown Menu */}
      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            right: 0,
            zIndex: 1000,
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
            maxHeight: 220,
            overflowY: 'auto',
            padding: '4px',
          }}
        >
          {/* Optional Search Filter */}
          {searchable && (
            <div style={{ padding: '4px', borderBottom: '1px solid #f1f5f9', marginBottom: 4 }}>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: '100%',
                  padding: '6px 8px',
                  fontSize: '13px',
                  border: '1px solid #cbd5e1',
                  borderRadius: '4px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>
          )}

          {/* Options List */}
          {filteredOptions.length === 0 ? (
            <div style={{ padding: '8px 12px', fontSize: '13px', color: '#94a3b8', textAlign: 'center' }}>
              No results found
            </div>
          ) : (
            filteredOptions.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlightedIndex;

              return (
                <div
                  key={String(opt.value)}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelectOption(opt)}
                  onMouseEnter={() => !opt.disabled && setHighlightedIndex(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 10px',
                    fontSize: '13px',
                    borderRadius: '4px',
                    cursor: opt.disabled ? 'not-allowed' : 'pointer',
                    color: opt.disabled ? '#cbd5e1' : isSelected ? '#2563eb' : '#1e293b',
                    fontWeight: isSelected ? 600 : 400,
                    backgroundColor: isHighlighted
                      ? '#eff6ff'
                      : isSelected
                      ? '#f8fafc'
                      : 'transparent',
                  }}
                >
                  <span>{opt.label}</span>
                  {isSelected && <span style={{ fontSize: 12 }}>✓</span>}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

```

---

### 2. Example Usage

```js
// App.tsx
import React, { useState } from 'react';
import { CustomSelect, SelectOption } from './components/CustomSelect';

const ROLE_OPTIONS: SelectOption<string>[] = [
  { value: 'admin', label: 'Administrator' },
  { value: 'dev', label: 'Developer' },
  { value: 'designer', label: 'UI/UX Designer' },
  { value: 'pm', label: 'Product Manager' },
  { value: 'guest', label: 'Guest (Read Only)', disabled: true },
];

export default function App() {
  const [selectedRole, setSelectedRole] = useState<string>('dev');

  return (
    <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h3>Custom Select Example</h3>

      <CustomSelect
        options={ROLE_OPTIONS}
        value={selectedRole}
        onChange={(val) => setSelectedRole(val)}
        searchable
        placeholder="Select a user role..."
      />

      <div style={{ fontSize: 13, color: '#64748b' }}>
        Selected Value: <strong>{selectedRole}</strong>
      </div>
    </div>
  );
}

```
