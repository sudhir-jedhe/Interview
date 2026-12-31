***autoCompleteUpiId.md***

```js
import React, { useState } from "react";

const UpiAutoComplete = ({ upiIds }) => {
  const [inputValue, setInputValue] = useState("");
  const [filteredUpiIds, setFilteredUpiIds] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    if (value) {
      const filtered = upiIds.filter((upiId) =>
        upiId.toLowerCase().includes(value.toLowerCase()),
      );
      setFilteredUpiIds(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (upiId) => {
    setInputValue(upiId);
    setShowSuggestions(false);
  };

  const handleBlur = () => {
    // Hide suggestions when input loses focus
    setShowSuggestions(false);
  };

  return (
    <div className="upi-autocomplete">
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder="Enter UPI ID"
      />
      {showSuggestions && inputValue && (
        <ul className="suggestions-list">
          {filteredUpiIds.map((upiId, index) => (
            <li key={index} onClick={() => handleSuggestionClick(upiId)}>
              {upiId}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// Example usage (uncomment to test)
// const upiIds = ['example@upi', 'user@bank', 'john.doe@upi', 'jane.doe@bank', 'test@upi'];
// <UpiAutoComplete upiIds={upiIds} />;

// Do not edit below this line
export default UpiAutoComplete;
```

*************************

Your UPI autocomplete component is a good starting point for a React machine-coding round. It handles basic filtering and suggestion selection.

However, for a **Senior React Developer interview**, the interviewer may expect keyboard navigation, accessibility, performance, and correct handling of input focus.

# **1. Issues in the current implementation**

| Issue                  | Why it matters                                              | Improvement                                           |
| ---------------------- | ----------------------------------------------------------- | ----------------------------------------------------- |
| `key={index}`          | Index is not a reliable identity                            | Use `key={upiId}`                                     |
| `onBlur` on input      | Clicking a suggestion can hide the list before selection    | Handle `onMouseDown` or manage focus at the container |
| No keyboard navigation | Users cannot select suggestions using arrow keys            | Support ArrowUp, ArrowDown, Enter, Escape             |
| No empty state         | No feedback when there are no results                       | Display "No suggestions found"                        |
| Duplicate state        | `filteredUpiIds` can be derived from input and props        | Use `useMemo`                                         |
| No result limit        | Large arrays can render too many suggestions                | Limit visible results                                 |
| No accessibility       | Screen readers cannot identify the suggestion list properly | Add ARIA combobox attributes                          |

# **2. Improved senior-level implementation**

This implementation supports:

- Case-insensitive filtering.
- Keyboard navigation.
- Enter to select.
- Escape to close.
- Mouse selection.
- Outside-click handling.
- Accessible combobox semantics.
- Duplicate-free suggestions.
- Configurable result limit.

```javascript

import React, { useMemo, useState, useRef, useEffect } from "react";

const UpiAutoComplete = ({ upiIds = [], maxResults = 10 }) => {
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const listboxId = "upi-suggestions";

  // Derive suggestions instead of maintaining duplicate state.
  const filteredUpiIds = useMemo(() => {
    const query = inputValue.trim().toLowerCase();

    if (!query) return [];

    return [...new Set(upiIds)]
      .filter((upiId) =>
        upiId.toLowerCase().includes(query)
      )
      .slice(0, maxResults);
  }, [upiIds, inputValue, maxResults]);

  // Close when clicking outside the component.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  const selectSuggestion = (upiId) => {
    setInputValue(upiId);
    setIsOpen(false);
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  const handleChange = (event) => {
    setInputValue(event.target.value);
    setIsOpen(true);
    setActiveIndex(-1);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (filteredUpiIds.length === 0) return;

      setIsOpen(true);
      setActiveIndex((current) =>
        current >= filteredUpiIds.length - 1
          ? 0
          : current + 1
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (filteredUpiIds.length === 0) return;

      setIsOpen(true);
      setActiveIndex((current) =>
        current <= 0
          ? filteredUpiIds.length - 1
          : current - 1
      );
    }

    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      selectSuggestion(filteredUpiIds[activeIndex]);
    }

    if (event.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div className="upi-autocomplete" ref={containerRef}>
      <label htmlFor="upi-input">UPI ID</label>

      <input
        id="upi-input"
        ref={inputRef}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={isOpen && filteredUpiIds.length > 0}
        aria-controls={listboxId}
        aria-activedescendant={
          activeIndex >= 0
            ? `upi-option-${activeIndex}`
            : undefined
        }
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => {
          if (inputValue.trim()) setIsOpen(true);
        }}
        placeholder="Enter UPI ID"
        autoComplete="off"
      />

      {isOpen && inputValue.trim() && (
        <ul id={listboxId} role="listbox">
          {filteredUpiIds.length > 0 ? (
            filteredUpiIds.map((upiId, index) => (
              <li
                id={`upi-option-${index}`}
                key={upiId}
                role="option"
                aria-selected={activeIndex === index}
                className={
                  activeIndex === index ? "active" : ""
                }
                onMouseDown={(event) => {
                  // Prevent input blur before selection.
                  event.preventDefault();
                  selectSuggestion(upiId);
                }}
              >
                {upiId}
              </li>
            ))
          ) : (
            <li role="presentation">
              No suggestions found
            </li>
          )}
        </ul>
      )}
    </div>
  );
};

export default UpiAutoComplete;

```

# **3. How keyboard navigation works**

| Key         | Expected behavior             |
| ----------- | ----------------------------- |
| Arrow Down  | Move to next suggestion       |
| Arrow Up    | Move to previous suggestion   |
| Enter       | Select highlighted suggestion |
| Escape      | Close suggestions             |
| Mouse click | Select suggestion             |

Example:

## **UPI autocomplete preview**

sudhir\@okaxissudhir\@oksbisudhir\@okhdfcbanksudhir\@paytm

Interactive illustration of filtering and mouse selection.

# **4. Important senior-level considerations**

For a real UPI payment application, autocomplete is only a convenience feature.

**Never treat a suggested UPI ID as proof that the payment recipient is valid.**

The backend/payment provider should independently validate the recipient and, where supported, resolve the beneficiary details before payment authorization.

Other considerations:

1. **Debouncing:** If suggestions come from an API, debounce input requests.
2. **Cancellation:** Abort outdated API requests to prevent stale results.
3. **Race conditions:** Ensure an older response cannot overwrite a newer search result.
4. **Performance:** Use server-side search for very large datasets.
5. **Accessibility:** Follow the WAI-ARIA combobox pattern, including focus and active-option behavior.
6. **Privacy:** Avoid unnecessarily logging UPI IDs or exposing another user's saved payment identifiers.

# **5. Senior React interview questions**

**Practice questions**

8/8 answered

**Q1. Why should filtered suggestions use useMemo instead of useState?**

Filtered suggestions are derived from the input and source list. Maintaining them separately creates duplicate state and synchronization problems. useMemo can avoid unnecessary filtering when dependencies have not changed.

**Q2. Why can onBlur cause a suggestion-click bug?**

The input loses focus before the click handler executes. The dropdown may unmount before selection. Preventing the mouse-down default or managing focus at the container solves this.

**Q3. How do you handle 100,000 UPI IDs?**

Avoid filtering and rendering the entire dataset in the browser. Use an API with debouncing, cancellation, result limits, and possibly server-side indexing.

**Q4. What happens when API responses arrive out of order?**

Use AbortController and/or a request sequence identifier. Only the latest request should update the displayed results.

**Q5. Why use aria-activedescendant?**

It communicates the currently highlighted suggestion to assistive technology while DOM focus remains on the input.

**Q6. Should the frontend validate the selected UPI ID?**

It can perform basic format validation, but recipient verification and payment authorization must happen through the trusted backend/payment provider.

**Q7. Why use a stable key instead of an array index?**

A stable key allows React to associate list elements with their actual identities when results are reordered, filtered, or removed.

**Q8. Would you use a custom hook here?**

Yes, if autocomplete behavior is shared. A useAutocomplete hook can manage query, filtering, active index, keyboard navigation, and selection independently of the UI.

**Interview takeaway:** A basic autocomplete filters an array. A senior-level autocomplete handles keyboard accessibility, focus management, asynchronous race conditions, large datasets, and reliable selection.
