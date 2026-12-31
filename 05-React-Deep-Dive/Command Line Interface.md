***Command Line Interface.md***

A complete, interactive Command Line Interface (CLI) / Terminal component in React with command parsing, history scrolling ($\uparrow$/$\downarrow$), auto-focus, and custom output support.

### 1. Terminal Component (`Terminal.jsx`)

```jsx
import React, { useState, useRef, useEffect } from 'react';

const AVAILABLE_COMMANDS = {
  help: () => (
    <div>
      Available commands:
      <br />• <strong>help</strong> - Show all commands
      <br />• <strong>about</strong> - Overview of the developer
      <br />• <strong>skills</strong> - List tech stack
      <br />• <strong>clear</strong> - Clear the terminal output
      <br />• <strong>date</strong> - Display current date & time
    </div>
  ),
  about: () => 'Full-stack software engineer passionate about interactive UIs and React systems.',
  skills: () => 'JavaScript (ES6+), React, TypeScript, Node.js, Next.js, CSS/Tailwind',
  date: () => new Date().toLocaleString(),
};

export default function Terminal() {
  const [history, setHistory] = useState([
    {
      command: '',
      output: 'Welcome to React CLI Terminal [Version 1.0.0]. Type "help" for a list of commands.',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyPointer, setHistoryPointer] = useState(null);

  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);

  // Auto-scroll to the bottom when new logs appear
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Keep focus on input when clicking inside terminal container
  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleCommand = (rawInput) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    // Track command history for Up/Down arrow navigation
    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryPointer(null);

    const [cmd, ...args] = trimmed.toLowerCase().split(' ');

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let output;
    if (AVAILABLE_COMMANDS[cmd]) {
      output = AVAILABLE_COMMANDS[cmd](args);
    } else {
      output = `command not found: ${trimmed}. Type "help" for available commands.`;
    }

    setHistory((prev) => [...prev, { command: trimmed, output }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!commandHistory.length) return;

      const nextPointer =
        historyPointer === null
          ? commandHistory.length - 1
          : Math.max(0, historyPointer - 1);

      setHistoryPointer(nextPointer);
      setInputVal(commandHistory[nextPointer]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyPointer === null) return;

      const nextPointer = historyPointer + 1;
      if (nextPointer >= commandHistory.length) {
        setHistoryPointer(null);
        setInputVal('');
      } else {
        setHistoryPointer(nextPointer);
        setInputVal(commandHistory[nextPointer]);
      }
    }
  };

  return (
    <div style={styles.window} onClick={focusInput}>
      {/* Terminal Title Bar */}
      <div style={styles.titleBar}>
        <div style={styles.windowControls}>
          <span style={{ ...styles.dot, backgroundColor: '#ff5f56' }} />
          <span style={{ ...styles.dot, backgroundColor: '#ffbd2e' }} />
          <span style={{ ...styles.dot, backgroundColor: '#27c93f' }} />
        </div>
        <span style={styles.windowTitle}>bash — 80x24</span>
      </div>

      {/* Terminal Body */}
      <div style={styles.body}>
        {history.map((item, index) => (
          <div key={index} style={styles.entry}>
            {item.command && (
              <div style={styles.promptLine}>
                <span style={styles.promptSymbol}>guest@react-terminal:~$</span>
                <span>{item.command}</span>
              </div>
            )}
            <div style={styles.output}>{item.output}</div>
          </div>
        ))}

        {/* Active Input Line */}
        <div style={styles.inputContainer}>
          <span style={styles.promptSymbol}>guest@react-terminal:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            style={styles.input}
            autoFocus
            spellCheck="false"
            autoCapitalize="off"
            autoComplete="off"
          />
        </div>

        <div ref={terminalEndRef} />
      </div>
    </div>
  );
}

const styles = {
  window: {
    maxWidth: '750px',
    width: '100%',
    margin: '30px auto',
    backgroundColor: '#0d1117',
    borderRadius: '10px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
    overflow: 'hidden',
    border: '1px solid #30363d',
    fontFamily: '"Fira Code", "Courier New", Courier, monospace',
    cursor: 'text',
  },
  titleBar: {
    backgroundColor: '#161b22',
    padding: '10px 14px',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    borderBottom: '1px solid #30363d',
    userSelect: 'none',
  },
  windowControls: {
    display: 'flex',
    gap: '8px',
  },
  dot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    display: 'inline-block',
  },
  windowTitle: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    color: '#8b949e',
    fontSize: '0.8rem',
  },
  body: {
    padding: '18px',
    minHeight: '320px',
    maxHeight: '480px',
    overflowY: 'auto',
    fontSize: '0.92rem',
    lineHeight: '1.5',
    color: '#c9d1d9',
  },
  entry: {
    marginBottom: '12px',
  },
  promptLine: {
    display: 'flex',
    gap: '8px',
    color: '#f0f6fc',
    fontWeight: '600',
  },
  promptSymbol: {
    color: '#58a6ff',
    userSelect: 'none',
  },
  output: {
    marginTop: '4px',
    color: '#8b949e',
    wordBreak: 'break-word',
  },
  inputContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  input: {
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: '#f0f6fc',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    flexGrow: 1,
    padding: 0,
    margin: 0,
  },
};

```

---

### Core Mechanics

* **Command Registry Dictionary:** `AVAILABLE_COMMANDS` maps text tokens directly to execution functions, making it trivial to add new commands without touching the rendering logic.
* **Shell History Navigation:** Pressing `ArrowUp` or `ArrowDown` navigates previous commands using the `historyPointer` index, mirroring standard Unix shell behavior.
* **Focus Trap:** Clicking anywhere inside the terminal window triggers `focusInput()` to bring keyboard focus right back to the `<input>`.
* **Smooth Auto-Scroll:** The `terminalEndRef` element paired with `scrollIntoView()` guarantees the user always sees the newest command output.

# **React CLI / Terminal Component – Senior-Level Code Review**

Your implementation is a good starting point for a portfolio-style interactive terminal. It demonstrates several useful React concepts:

* `useState` for terminal output and command history.
* `useRef` for input focus and scrolling.
* `useEffect` for automatic scrolling.
* A command registry for extensible command execution.
* Keyboard events for shell-like history navigation.

However, there are some important bugs and production-level improvements.

## **1. Issues in the current implementation**

| Issue                         | Why it matters                                          | Recommended fix                                                      |
| ----------------------------- | ------------------------------------------------------- | -------------------------------------------------------------------- |
| `split(' ')`                  | Multiple spaces create empty arguments                  | Use `trim().split(/\s+/)`                                            |
| `toLowerCase()` on full input | Changes case-sensitive arguments                        | Normalize only the command name                                      |
| `clear` handling              | Command is added to history but not displayed           | Add the command line before clearing or define the intended behavior |
| `key={index}`                 | Unstable keys when entries are removed                  | Use unique IDs                                                       |
| Arrow history                 | Doesn't preserve partially typed input                  | Save the draft before navigating history                             |
| Duplicate commands            | Same consecutive command is stored repeatedly           | Optional consecutive duplicate filtering                             |
| Focus behavior                | Clicking title bar or other controls may steal focus    | Focus only when appropriate                                          |
| Auto-scroll                   | Smooth scrolling can be distracting during rapid output | Use automatic scrolling or respect reduced motion                    |
| No command validation         | Unknown arguments are silently accepted                 | Add argument validation                                              |
| No output limit               | History can grow indefinitely                           | Add a maximum output size                                            |

### **A particularly important bug: command parsing**

Your current code:

```javascript
const [cmd, ...args] = trimmed.toLowerCase().split(' ');
```

Input:

```plaintext
about    developer
```

Can produce empty arguments because the string contains multiple spaces.

Also:

```plaintext
search React
```

Becomes:

```javascript
["search", "react"]
```

This changes the user's original argument casing.

Better:

```javascript
const [command, ...args] = trimmed.split(/\s+/);

const normalizedCommand = command.toLowerCase();
```

## **2. Improved command registry**

A senior-level implementation should separate command execution from UI rendering.

```javascript
const COMMANDS = {
  help: {
    description: "Show available commands",
    execute: () => [
      "Available commands:",
      "help    - Show commands",
      "about   - About developer",
      "skills  - Technical skills",
      "date    - Current date",
      "clear   - Clear terminal"
    ]
  },

  about: {
    description: "About developer",
    execute: () =>
      "Full-stack developer passionate about building scalable applications."
  },

  skills: {
    description: "Show technical skills",
    execute: () =>
      "React, JavaScript, TypeScript, Node.js, Next.js"
  },

  date: {
    description: "Display current date",
    execute: () => new Date().toLocaleString()
  }
};
```

This makes adding commands straightforward.

For example:

```javascript
const COMMANDS = {
  ...existingCommands,

  contact: {
    description: "Display contact information",
    execute: () => "Contact: developer@example.com"
  }
};
```

In a real portfolio, use actual contact details only when the developer intentionally provides them.

## **3. Improved implementation**

This version fixes command parsing, history navigation, stable keys, focus handling, and output growth.

**Terminal.jsx**

```javascript
import React, { useEffect, useRef, useState } from "react";

const MAX_OUTPUT_ENTRIES = 200;

const COMMANDS = {
  help: {
    description: "Show available commands",
    execute: () =>
      Object.entries(COMMANDS).map(
        ([name, command]) => `${name} - ${command.description}`
      )
  },

  about: {
    description: "About the developer",
    execute: () =>
      "Full-stack developer passionate about interactive applications."
  },

  skills: {
    description: "Show technical skills",
    execute: () =>
      "JavaScript, React, TypeScript, Node.js, Next.js, CSS"
  },

  date: {
    description: "Display current date and time",
    execute: () => new Date().toLocaleString()
  }
};

export default function Terminal() {
  const [output, setOutput] = useState([
    {
      id: 1,
      command: "",
      result: 'Welcome! Type "help" to see available commands.'
    }
  ]);

  const [input, setInput] = useState("");
  const [commands, setCommands] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(null);

  const inputRef = useRef(null);
  const endRef = useRef(null);
  const outputIdRef = useRef(2);
  const draftRef = useRef("");

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "auto",
      block: "end"
    });
  }, [output]);

  const addOutput = (command, result) => {
    const entry = {
      id: outputIdRef.current++,
      command,
      result
    };

    setOutput(previous => [
      ...previous,
      entry
    ].slice(-MAX_OUTPUT_ENTRIES));
  };

  const executeCommand = async (rawInput) => {
    const trimmed = rawInput.trim();

    if (!trimmed) return;

    // Keep command history separate from displayed output.
    setCommands(previous => [
      ...previous,
      trimmed
    ]);

    setHistoryIndex(null);
    draftRef.current = "";

    // Preserve argument casing.
    const [commandName, ...args] = trimmed.split(/\s+/);
    const command = commandName.toLowerCase();

    if (command === "clear") {
      setOutput([]);
      return;
    }

    const registeredCommand = COMMANDS[command];

    if (!registeredCommand) {
      addOutput(
        trimmed,
        `Command not found: ${commandName}. Type "help".`
      );
      return;
    }

    try {
      const result = await registeredCommand.execute(args);

      addOutput(trimmed, result);
    } catch (error) {
      addOutput(
        trimmed,
        "An error occurred while executing the command."
      );
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const currentInput = input;

    setInput("");
    executeCommand(currentInput);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (!commands.length) return;

      if (historyIndex === null) {
        draftRef.current = input;
      }

      const nextIndex =
        historyIndex === null
          ? commands.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(nextIndex);
      setInput(commands[nextIndex]);
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex === null) return;

      const nextIndex = historyIndex + 1;

      if (nextIndex >= commands.length) {
        setHistoryIndex(null);
        setInput(draftRef.current);
      } else {
        setHistoryIndex(nextIndex);
        setInput(commands[nextIndex]);
      }
    }
  };

  return (
    <div
      className="terminal"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="terminal-title">
        <span>● ● ●</span>
        <span>React Terminal</span>
      </div>

      <div
        className="terminal-body"
        role="region"
        aria-label="Terminal output"
      >
        {output.map(entry => (
          <div key={entry.id} className="terminal-entry">
            {entry.command && (
              <div className="terminal-command">
                <span>guest@react:~$</span>
                {entry.command}
              </div>
            )}

            <div className="terminal-output">
              {Array.isArray(entry.result)
                ? entry.result.map((line, index) => (
                    <div key={index}>{line}</div>
                  ))
                : entry.result}
            </div>
          </div>
        ))}

        <form
          className="terminal-input"
          onSubmit={handleSubmit}
        >
          <label htmlFor="terminal-command">
            guest@react:~$
          </label>

          <input
            id="terminal-command"
            ref={inputRef}
            value={input}
            onChange={event => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Enter terminal command"
          />
        </form>

        <div ref={endRef} />
      </div>
    </div>
  );
}
```

This is still an illustrative local terminal, not a full shell. Its parser separates arguments by whitespace and does not yet support quoted arguments such as `search "React developer"`.

### **What changed?**

1. **Stable output IDs:** avoids using array indexes as keys.
2. **Command parsing:** preserves argument casing and handles multiple spaces.
3. **Draft preservation:** pressing Arrow Up and then Arrow Down restores the text you were typing before browsing history.
4. **Output limit:** retains only the latest 200 entries.
5. **Form submission:** Enter submits through a form, which is more natural than handling Enter alone.
6. **Error handling:** command failures don't crash the terminal.
7. **Focus behavior:** the input receives focus when the terminal is clicked.

Note: the output auto-scrolls on every output change. For a production terminal, consider scrolling only when the user is already near the bottom, so reading older output isn't interrupted.

## **4. Important React concepts in this component**

| Concept                 | Why it is used                                      |
| ----------------------- | --------------------------------------------------- |
| `useState`              | Stores input, output and command history            |
| `useRef`                | References the input and scrolling target           |
| `useEffect`             | Scrolls when output changes                         |
| Functional state update | Prevents stale state when appending output          |
| Command registry        | Separates command logic from rendering              |
| Controlled input        | Keeps the input value synchronized with React state |
| Stable keys             | Helps React reconcile output entries correctly      |

## **5. Important production considerations**

### **A. Don't execute arbitrary commands**

A portfolio terminal should use an allowlisted command registry.

Avoid:

```javascript
eval(input);
```

Never execute arbitrary user input as JavaScript or as a server-side shell command. If commands eventually call backend APIs, validate the command, arguments, authorization, and rate limits on the server.

### **B. Support asynchronous commands**

Some commands may take time:

```plaintext
$ projects

Loading projects...
```

For asynchronous commands, add:

* Pending state.
* Error output.
* Request cancellation where appropriate.
* A policy for handling commands submitted while another command is running.

### **C. Add a proper parser**

A whitespace split is enough for simple commands:

```plaintext
skills
about
date
```

But it isn't sufficient for:

```plaintext
search "React developer"
```

A production parser should understand quoted arguments, escaped quotes, and invalid syntax.

### **D. Accessibility**

A terminal is a custom interactive interface, so consider:

* Visible keyboard focus.
* A properly labeled input.
* Screen-reader announcements for new output.
* A way to pause or control rapid output.
* Avoiding an overly aggressive focus behavior.

Also, clicking inside the terminal is a focus convenience, not a true focus trap. A focus trap is generally used for modal dialogs and restricts keyboard focus to a defined region.

## **6. Eight senior-level interview scenarios**

| #   | Scenario                                                  | Expected approach                                                           |
| --- | --------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1   | User presses Arrow Up before entering a command           | Do nothing if history is empty.                                             |
| 2   | User types text, browses history, then presses Arrow Down | Restore the original draft.                                                 |
| 3   | User enters 100 commands                                  | Limit retained output and consider virtualization.                          |
| 4   | An asynchronous command finishes after `clear`            | Use execution IDs or cancellation to prevent stale output from reappearing. |
| 5   | User submits multiple commands quickly                    | Decide whether commands execute sequentially or concurrently.               |
| 6   | A command returns an API error                            | Display a readable error without breaking the terminal.                     |
| 7   | User enters an unknown command                            | Display a helpful message and suggest `help`.                               |
| 8   | User enters malicious input                               | Use an allowlist and never execute arbitrary shell commands or JavaScript.  |

### **A particularly important scenario: asynchronous commands finishing out of order**

Imagine:

```plaintext
projects
skills
```

The `skills` request finishes first, but `projects` finishes later.

If you append output immediately when each request finishes, the display order differs from the submission order.

A senior implementation should decide on a clear execution model:

* **Sequential:** execute one command at a time, preserving submission order.
* **Concurrent:** allow multiple commands, but associate each result with its command ID and display it according to a defined ordering policy.

For a terminal-like experience, sequential execution is often simpler.

## **7. Additional features worth implementing**

* `projects` – display portfolio projects.
* `experience` – display employment history.
* `contact` – display contact information.
* `education` – display education.
* `whoami` – display current user.
* `history` – display previously entered commands.
* `clear` – clear output.
* `help` – display command descriptions.
* Tab completion – suggest available commands.
* Ctrl+C – cancel a running command.
* Command aliases – support alternative command names.

## **8. Interview-ready explanation**

"I built a terminal interface using React hooks. I use controlled state for the input, command history, and terminal output. A command registry separates command execution from UI rendering. `useRef` manages input focus and scrolling, while `useEffect` handles scrolling when new output arrives. Keyboard events implement command history navigation. For production, I would add asynchronous execution management, command parsing, output limits, accessibility, cancellation, and strict command validation."

**Most important senior-level distinction:** A React terminal is a command-driven UI, not an actual operating-system shell. Keep command execution isolated from rendering, validate every input, and define how asynchronous commands, cancellation, and output ordering behave.

# **React CLI Terminal – Additional Features and Senior-Level Improvements**

These features will turn your basic terminal into a more realistic, extensible React CLI component.

Your current architecture already has a good foundation: a command registry, command history, keyboard navigation, controlled input, and output rendering.

The next step is to separate **command execution, command parsing, terminal state, and rendering**.

## **1. Recommended command registry**

Add the following commands:

| Command      | Description                         |
| ------------ | ----------------------------------- |
| `help`       | Display available commands          |
| `about`      | Developer overview                  |
| `whoami`     | Display current user                |
| `skills`     | Display technical skills            |
| `projects`   | Display portfolio projects          |
| `experience` | Display employment history          |
| `education`  | Display education                   |
| `contact`    | Display contact information         |
| `history`    | Display previously entered commands |
| `date`       | Display current date and time       |
| `clear`      | Clear terminal output               |

Keep the registry separate from the terminal UI.

## **2. Improved command registry with aliases and arguments**

Use a `Map` for command definitions. Each command can have aliases, a description, and an execution function.

```javascript
const COMMANDS = new Map([
  [
    "help",
    {
      description: "Display available commands",
      aliases: ["?", "commands"],
      execute: () => "Available commands: help, about, skills, projects, experience, contact, education, whoami, history, date, clear"
    }
  ],
  [
    "about",
    {
      description: "Developer overview",
      aliases: ["bio"],
      execute: () =>
        "Full-stack developer passionate about React and modern web applications."
    }
  ],
  [
    "whoami",
    {
      description: "Display current user",
      aliases: ["user"],
      execute: () => "guest"
    }
  ],
  [
    "skills",
    {
      description: "Display technical skills",
      aliases: ["stack"],
      execute: () =>
        "JavaScript, TypeScript, React, Node.js, Next.js, CSS"
    }
  ],
  [
    "projects",
    {
      description: "Display portfolio projects",
      aliases: ["work"],
      execute: () => [
        "1. Financial Dashboard",
        "2. E-learning Platform",
        "3. Banking Application"
      ]
    }
  ],
  [
    "experience",
    {
      description: "Display employment history",
      aliases: ["exp"],
      execute: () => "Employment history goes here."
    }
  ],
  [
    "education",
    {
      description: "Display education",
      aliases: ["edu"],
      execute: () => "Computer Engineering"
    }
  ],
  [
    "contact",
    {
      description: "Display contact information",
      aliases: ["email"],
      execute: () => "Email: developer@example.com"
    }
  ],
  [
    "date",
    {
      description: "Display current date and time",
      aliases: ["now"],
      execute: () => new Date().toLocaleString()
    }
  ]
]);

const ALIASES = new Map();

for (const [name, command] of COMMANDS) {
  for (const alias of command.aliases) {
    ALIASES.set(alias, name);
  }
}
```

For a real portfolio, replace the example project and contact information with verified details.

## **3. Command parser**

Avoid using:

```javascript
const [cmd, ...args] = trimmed.toLowerCase().split(" ");
```

It has two problems:

* Multiple spaces can create empty arguments.
* Lowercasing the entire input changes argument values.

Use:

```javascript
function parseCommand(input) {
  const parts = input.trim().split(/\s+/);

  const commandName = parts.shift().toLowerCase();

  return {
    commandName,
    args: parts
  };
}
```

Resolve aliases separately:

```javascript
function resolveCommand(commandName) {
  return ALIASES.get(commandName) || commandName;
}
```

Example:

```plaintext
projects
projects react
contact
```

The parser preserves the argument text while normalizing the command name.

## **4. Tab completion**

When the user types `pro` and presses Tab, suggest matching commands.

```javascript
function getSuggestions(input) {
  const value = input.trim().toLowerCase();

  if (!value) {
    return [...COMMANDS.keys()];
  }

  return [...COMMANDS.keys()].filter(command =>
    command.startsWith(value)
  );
}
```

Add a keyboard handler:

```javascript
if (e.key === "Tab") {
  e.preventDefault();

  const suggestions = getSuggestions(inputVal);

  if (suggestions.length === 1) {
    setInputVal(suggestions[0] + " ");
  } else if (suggestions.length > 1) {
    setOutputMessage(suggestions.join("    "));
  }
}
```

For a more advanced implementation, maintain a completion index so repeated Tab presses cycle through suggestions.

## **5. History command**

The `history` command should display previously entered commands.

```javascript
function getHistoryOutput(commandHistory) {
  return commandHistory.map(
    (command, index) => `${index + 1}  ${command}`
  );
}
```

Inside command execution:

```javascript
if (commandName === "history") {
  return getHistoryOutput(commandHistory).join("\n");
}
```

One important detail: decide whether `history` should include itself and whether `clear` should erase command history. In a conventional terminal, clearing output does not necessarily erase command history.

## **6. Ctrl+C – cancel running commands**

This is especially important when you introduce asynchronous commands such as:

```plaintext
fetch-projects
load-profile
search-projects react
```

Use `AbortController` for cancellable network requests.

```javascript
const activeControllerRef = useRef(null);

async function executeAsyncCommand() {
  const controller = new AbortController();

  activeControllerRef.current = controller;

  try {
    const response = await fetch("/api/projects", {
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      return "Command cancelled.";
    }

    throw error;
  } finally {
    if (activeControllerRef.current === controller) {
      activeControllerRef.current = null;
    }
  }
}
```

Keyboard handling:

```javascript
if (e.ctrlKey && e.key.toLowerCase() === "c") {
  e.preventDefault();

  activeControllerRef.current?.abort();

  setInputVal("");
}
```

For a production implementation, also:

* Display `^C` in the terminal output.
* Track which command is running.
* Prevent accidental cancellation of unrelated commands.
* Handle cancellation separately from ordinary errors.
* Ignore late results from commands that have already been cancelled.

`AbortController` cancels supported client-side operations; it does not guarantee that a server-side operation has been rolled back.

## **7. Important corrections to your original component**

| Area           | Current implementation     | Recommended improvement                              |
| -------------- | -------------------------- | ---------------------------------------------------- |
| Command lookup | `AVAILABLE_COMMANDS[cmd]`  | Use `Map` or `Object.hasOwn()`                       |
| Parsing        | `split(' ')`               | Use `split(/\s+/)`                                   |
| History        | Array index as key         | Generate unique entry IDs                            |
| `clear`        | Clears visible output only | Explicitly define output vs command-history behavior |
| Async commands | Synchronous execution only | Support Promises and cancellation                    |
| Tab completion | Not implemented            | Add matching and cycling                             |
| Ctrl+C         | Not implemented            | Use `AbortController`                                |
| Focus          | Click-to-focus             | Also support focus restoration and accessibility     |
| Scrolling      | Always scrolls to bottom   | Respect whether the user is already near the bottom  |

**Three particularly important points:**

1. Your `focusInput()` is not technically a focus trap. It simply moves focus to the input when the terminal is clicked. A focus trap would prevent keyboard focus from leaving a region.
2. `key={index}` is not ideal for terminal history because entries can be cleared or inserted. Use unique IDs.
3. Never execute user-entered commands using `eval()` or `new Function()`. Use an explicit command allowlist.

## **8. Recommended production architecture**

For a senior-level machine-coding interview, I'd separate the terminal into these modules:

```plaintext
Terminal/
│
├── components/
│   ├── Terminal.jsx
│   ├── TerminalHeader.jsx
│   ├── TerminalOutput.jsx
│   ├── TerminalInput.jsx
│   └── TerminalPrompt.jsx
│
├── commands/
│   ├── commandRegistry.js
│   ├── commandParser.js
│   ├── commandExecutor.js
│   └── commandAliases.js
│
├── hooks/
│   ├── useCommandHistory.js
│   ├── useTerminalFocus.js
│   ├── useAutoScroll.js
│   └── useCommandCancellation.js
│
└── utils/
    ├── autocomplete.js
    └── formatOutput.js
```

### **Terminal state design**

For a more complex terminal, consider `useReducer` instead of maintaining many independent state variables.

```javascript
const initialState = {
  output: [],
  input: "",
  commandHistory: [],
  historyPointer: null,
  isRunning: false,
  suggestions: []
};

function terminalReducer(state, action) {
  switch (action.type) {
    case "SET_INPUT":
      return {
        ...state,
        input: action.value
      };

    case "ADD_COMMAND":
      return {
        ...state,
        commandHistory: [
          ...state.commandHistory,
          action.command
        ],
        historyPointer: null,
        input: ""
      };

    case "ADD_OUTPUT":
      return {
        ...state,
        output: [
          ...state.output,
          action.entry
        ]
      };

    case "CLEAR_OUTPUT":
      return {
        ...state,
        output: []
      };

    case "SET_RUNNING":
      return {
        ...state,
        isRunning: action.value
      };

    default:
      return state;
  }
}
```

This is an illustrative state model; the actual implementation should also handle command completion, errors, cancellation, and unique output-entry IDs.

## **9. Senior React interview scenarios**

These are particularly useful for evaluating the design beyond basic functionality.

| #   | Scenario                                      | What the interviewer expects                                  |
| --- | --------------------------------------------- | ------------------------------------------------------------- |
| 1   | User enters 1,000 commands                    | Bounded output history and efficient rendering                |
| 2   | User presses Arrow Up repeatedly              | Correct history pointer boundaries                            |
| 3   | User presses Tab with multiple matches        | Completion cycling or suggestion display                      |
| 4   | User presses Ctrl+C during an API request     | Cancellation and stale-result protection                      |
| 5   | Two asynchronous commands finish out of order | Command IDs and independent output handling                   |
| 6   | User enters an unknown command                | Safe error handling                                           |
| 7   | User enters `projects react`                  | Correct argument parsing                                      |
| 8   | User runs `clear`                             | Clear output without unintentionally deleting command history |
| 9   | Terminal receives 10,000 output lines         | Virtualization or output limits                               |
| 10  | User clicks inside historical output          | Predictable focus behavior                                    |
| 11  | User presses Enter multiple times quickly     | Prevent unintended duplicate execution where necessary        |
| 12  | Command execution fails                       | Error output without crashing the terminal                    |

## **10. Important follow-up questions**

1. How would you implement command execution using asynchronous Promises?
2. How would you prevent an older command response from appearing after a newer command?
3. How would you implement command history persistence using session storage?
4. How would you implement terminal output virtualization for 100,000 lines?
5. How would you support commands with quoted arguments, such as `search "React Developer"`?
6. How would you implement command chaining, such as `clear && help`?
7. How would you implement command permissions for admin-only commands?
8. How would you make terminal output accessible to screen readers?
9. How would you support multiple terminal sessions?
10. How would you test keyboard navigation, command parsing, and cancellation?

**Interview takeaway:** A basic terminal demonstrates React state, refs, keyboard events, and rendering. A production-quality terminal additionally demonstrates command parsing, extensible registries, asynchronous execution, cancellation, race-condition handling, accessibility, and scalable output rendering.

# **Senior React Interview: 10 Advanced CLI Terminal Scenarios**

A senior-level terminal implementation should go beyond displaying commands. It needs a reliable execution engine, asynchronous task management, predictable command parsing, scalable output rendering, accessibility, and proper security boundaries.

Let's answer each scenario with the architecture, implementation approach, and interview reasoning.

## **1. How would you implement command execution using asynchronous Promises?**

**Problem:** A command may call an API, load projects, or perform a search. The terminal must show a loading state, display the result when completed, and handle errors without crashing.

Use an asynchronous command registry.

```javascript
const COMMANDS = {
  help: {
    description: "Show available commands",
    execute: async () => "Available commands: help, projects, search"
  },

  projects: {
    description: "Fetch projects",
    execute: async () => {
      const response = await fetch("/api/projects");

      if (!response.ok) {
        throw new Error("Unable to fetch projects");
      }

      return response.json();
    }
  },

  search: {
    description: "Search projects",
    execute: async (args) => {
      const query = args.join(" ");

      const response = await fetch(
        `/api/projects?q=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      return response.json();
    }
  }
};
```

Create an asynchronous executor:

```javascript
async function executeCommand(commandName, args) {
  const command = COMMANDS[commandName];

  if (!command) {
    throw new Error(`Command not found: ${commandName}`);
  }

  return await command.execute(args);
}
```

Use it inside the component:

```javascript
const [isRunning, setIsRunning] = useState(false);
const [output, setOutput] = useState([]);

async function handleCommand(commandName, args) {
  setIsRunning(true);

  setOutput(prev => [
    ...prev,
    { type: "command", text: `${commandName} ${args.join(" ")}` },
    { type: "status", text: "Executing..." }
  ]);

  try {
    const result = await executeCommand(commandName, args);

    setOutput(prev => [
      ...prev,
      { type: "result", text: JSON.stringify(result) }
    ]);
  } catch (error) {
    setOutput(prev => [
      ...prev,
      { type: "error", text: error.message }
    ]);
  } finally {
    setIsRunning(false);
  }
}
```

**Senior-level consideration:** A single `isRunning` boolean works only if one command can run at a time. If multiple commands can run concurrently, track execution status separately for each command ID.

## **2. How would you prevent an older command response from appearing after a newer command?**

**Problem:**

Consider this sequence:

```plaintext
User enters: search React
Request A starts

User enters: search Angular
Request B starts

Request B finishes first
Request A finishes later
```

If both responses update the same output state, the older React result may overwrite the newer Angular result.

There are two possible policies:

* **Latest-wins:** Only the most recent command result is displayed.
* **Independent execution:** Every command gets its own output entry, and results appear under their original commands.

For a search terminal, latest-wins is often appropriate.

### **Implementation using request IDs**

```javascript
const requestIdRef = useRef(0);
const controllerRef = useRef(null);

async function searchProjects(query) {
  const requestId = ++requestIdRef.current;

  // Cancel previous search, if supported.
  controllerRef.current?.abort();

  const controller = new AbortController();
  controllerRef.current = controller;

  setSearchStatus("loading");

  try {
    const response = await fetch(
      `/api/projects?q=${encodeURIComponent(query)}`,
      { signal: controller.signal }
    );

    if (!response.ok) {
      throw new Error("Search failed");
    }

    const data = await response.json();

    // Ignore outdated responses.
    if (requestId !== requestIdRef.current) {
      return;
    }

    setSearchResults(data);
    setSearchStatus("success");

  } catch (error) {
    if (error.name === "AbortError") return;

    if (requestId === requestIdRef.current) {
      setSearchStatus("error");
    }
  }
}
```

### **Why use both AbortController and request IDs?**

| Technique                | Purpose                                       |
| ------------------------ | --------------------------------------------- |
| AbortController          | Attempts to cancel unnecessary network work   |
| Request ID               | Prevents stale responses from updating the UI |
| Conditional state update | Protects the latest displayed result          |

**Interview answer:** I use request IDs to establish which response is current and AbortController to cancel obsolete requests when possible. Cancellation alone is insufficient because a response may already have completed or the operation may not support cancellation.

For independent commands, I would not discard older results. I would associate each result with its own command ID.

## **3. How would you implement command history persistence using sessionStorage?**

**Problem:** If a user refreshes the browser, command history should remain available during that browser tab's session.

Use `sessionStorage`.

```javascript
const STORAGE_KEY = "react-terminal-history";

function loadCommandHistory() {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);

    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function useCommandHistory() {
  const [commandHistory, setCommandHistory] =
    useState(loadCommandHistory);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(commandHistory)
      );
    } catch {
      // Storage may be unavailable or full.
    }
  }, [commandHistory]);

  const addCommand = (command) => {
    setCommandHistory(prev =>
      [...prev, command].slice(-100)
    );
  };

  return {
    commandHistory,
    addCommand
  };
}
```

Usage:

```javascript
const {
  commandHistory,
  addCommand
} = useCommandHistory();
```

**Important considerations:**

* `sessionStorage` survives page refreshes in the same tab.
* It is generally cleared when the tab's session ends.
* Separate tabs normally have separate storage areas.
* Browser storage can be unavailable or throw exceptions.
* Limit stored commands to prevent unnecessary storage growth.
* Don't persist sensitive command arguments, credentials, or tokens.

For a terminal that needs history across browser sessions, `localStorage` or server-side persistence may be more appropriate.

## **4. How would you implement terminal output virtualization for 100,000 lines?**

**Problem:** Rendering 100,000 React elements creates unnecessary DOM nodes, increases memory consumption, and makes scrolling expensive.

Use list virtualization.

Instead of rendering all 100,000 lines, render only the visible lines plus a small overscan buffer.

**Virtualized terminal concept**

Lines 1–99,000: not mounted

Visible window

Line 99,991: command executed

Line 99,992: loading projects

Line 99,993: received response

Line 99,994: project list

Line 99,995: command completed

Lines 99,996–100,000: outside viewport

Illustrative view: only a small window of the output is mounted.

One option is @tanstack/react-virtual.

Install:

```bash
npm install @tanstack/react-virtual
```

Example:

```javascript
import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

function TerminalOutput({ lines }) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: lines.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 24,
    overscan: 10
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: 400,
        overflow: "auto"
      }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: "relative"
        }}
      >
        {virtualizer.getVirtualItems().map(item => (
          <div
            key={lines[item.index].id}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: item.size,
              transform: `translateY(${item.start}px)`
            }}
          >
            {lines[item.index].text}
          </div>
        ))}
      </div>
    </div>
  );
}
```

This example assumes fixed-height rows. For wrapped terminal output, use dynamic measurement or a design that constrains line height.

**Senior-level considerations:**

* Keep output IDs stable.
* Use bounded output retention where possible.
* Avoid recreating the entire output array unnecessarily.
* Preserve scroll position when old lines are added or removed.
* Auto-scroll only if the user was already near the bottom.
* Handle variable-height output carefully.

Virtualization reduces DOM rendering costs, but it does not eliminate the memory cost of storing 100,000 output records.

## **5. How would you support commands with quoted arguments?**

**Problem:**

The current parser:

```javascript
input.trim().split(/\s+/);
```

Cannot correctly parse:

```plaintext
search "React Developer"
```

It produces three arguments instead of two.

Expected result:

```javascript
{
  command: "search",
  args: ["React Developer"]
}
```

### **Implement a basic tokenizer**

```javascript
function tokenize(input) {
  const tokens = [];
  const regex = /"([^"]*)"|'([^']*)'|(\S+)/g;

  let match;

  while ((match = regex.exec(input)) !== null) {
    tokens.push(match[1] ?? match[2] ?? match[3]);
  }

  return tokens;
}
```

Usage:

```javascript
const tokens = tokenize(
  'search "React Developer"'
);

console.log(tokens);
```

Output:

```javascript
["search", "React Developer"]
```

This handles basic single- and double-quoted arguments, but does not support escaped quotes or malformed-quote reporting.

For a production parser, implement a tokenizer with explicit states:

```plaintext
NORMAL
SINGLE_QUOTED
DOUBLE_QUOTED
ESCAPE
```

This allows you to handle:

```plaintext
search "React Developer"
search 'React Developer'
search "React \"Advanced\""
```

**Interview answer:** I would separate tokenization from command execution. The tokenizer understands quotes and escaping, while the command executor receives a normalized command name and argument array. This makes the parser easier to test and extend.

## **6. How would you implement command chaining, such as&#x20;**`clear && help`**?**

**Problem:** Users should be able to execute multiple commands in sequence.

For `&&`, the next command should execute only if the previous command succeeds.

### **Basic implementation**

```javascript
function splitCommands(input) {
  return input.split(/\s*&&\s*/);
}

async function executeCommandChain(input) {
  const commands = splitCommands(input);

  for (const commandText of commands) {
    const tokens = tokenize(commandText);

    const [commandName, ...args] = tokens;

    if (!commandName) continue;

    const command = COMMANDS[commandName];

    if (!command) {
      throw new Error(
        `Command not found: ${commandName}`
      );
    }

    await command.execute(args);
  }
}
```

Example:

```plaintext
clear && help
```

Execution:

1. Execute `clear`.
2. Wait for completion.
3. If successful, execute `help`.
4. If unsuccessful, stop the chain.

**Important:** This is only a basic demonstration. A production implementation must recognize `&&` only outside quoted arguments. For example:

```plaintext
search "React && TypeScript"
```

must not be split into two commands.

Also define whether `clear` changes terminal output immediately or is processed as an ordinary command result.

For advanced shell syntax involving `||`, pipes, redirection, and nested expressions, use a proper grammar/parser rather than adding more regular expressions.

## **7. How would you implement command permissions for admin-only commands?**

**Problem:** Some commands should be available only to users with specific permissions.

For example:

```plaintext
help
projects
contact
admin
delete-project
```

Use role-based access control (RBAC).

### **Command registry**

```javascript
const COMMANDS = {
  help: {
    description: "Show commands",
    roles: ["guest", "user", "admin"],
    execute: () => "Available commands"
  },

  projects: {
    description: "Show projects",
    roles: ["guest", "user", "admin"],
    execute: () => "Project list"
  },

  admin: {
    description: "Admin dashboard",
    roles: ["admin"],
    execute: () => "Admin dashboard"
  }
};
```

### **Permission validation**

```javascript
function canExecuteCommand(command, userRole) {
  return command.roles.includes(userRole);
}
```

Execution:

```javascript
async function executeCommand(name, args, userRole) {
  const command = COMMANDS[name];

  if (!command) {
    throw new Error("Command not found");
  }

  if (!canExecuteCommand(command, userRole)) {
    throw new Error("Permission denied");
  }

  return command.execute(args);
}
```

### **Critical security distinction**

Security rule

Frontend permission checks are not security boundaries.

A user can modify client-side JavaScript or call an API directly.

The backend must independently verify:

* Authentication.
* User identity.
* Roles and permissions.
* Resource ownership.
* Authorization for every protected operation.

For example, hiding the `delete-project` command from a guest is useful for UX, but the backend must still reject unauthorized delete requests.

## **8. How would you make terminal output accessible to screen readers?**

A terminal is highly interactive, so accessibility should be part of its architecture.

### **Use semantic elements**

```javascript
<div
  role="region"
  aria-label="Interactive terminal"
>
  <div
    role="log"
    aria-label="Terminal output"
    aria-live="polite"
    aria-relevant="additions"
  >
    {output.map(entry => (
      <div key={entry.id}>
        {entry.text}
      </div>
    ))}
  </div>

  <label htmlFor="terminal-input">
    Enter command
  </label>

  <input
    id="terminal-input"
    value={inputVal}
    onChange={e => setInputVal(e.target.value)}
  />
</div>
```

### **Accessibility requirements**

| Feature          | Recommendation                                               |
| ---------------- | ------------------------------------------------------------ |
| Terminal output  | Use `role="log"`                                             |
| New output       | Use polite announcements                                     |
| Command input    | Provide a visible or accessible label                        |
| Keyboard support | Support Enter, Arrow Up, Arrow Down, Tab, Escape, Ctrl+C     |
| Focus            | Keep focus predictable after command execution               |
| Errors           | Announce errors clearly                                      |
| Loading          | Announce meaningful status changes                           |
| Color            | Never rely on color alone                                    |
| Scroll           | Don't forcibly move users away from content they are reading |

**Important:** Don't announce every line of a 100,000-line output buffer. Screen readers can become overwhelmed.

A better strategy is to announce:

* Command execution started.
* Command completed.
* Command failed.
* Command cancelled.

Use a separate, concise live region for these status messages. Test with actual screen readers because virtualization and `aria-live` can interact in unexpected ways.

## **9. How would you support multiple terminal sessions?**

**Problem:** Users may need multiple independent terminals, each maintaining its own:

* Command history.
* Output.
* Input value.
* Running commands.
* Current working context.
* Session status.

For example:

```plaintext
Terminal 1: React project search
Terminal 2: API testing
Terminal 3: Project information
```

### **Architecture**

Use a session ID to identify each terminal.

```javascript
const initialSessions = [
  {
    id: "terminal-1",
    name: "Terminal 1",
    input: "",
    output: [],
    commandHistory: [],
    isRunning: false
  }
];

function sessionsReducer(state, action) {
  switch (action.type) {
    case "ADD_SESSION":
      return [
        ...state,
        action.session
      ];

    case "UPDATE_SESSION":
      return state.map(session =>
        session.id === action.id
          ? { ...session, ...action.updates }
          : session
      );

    case "REMOVE_SESSION":
      return state.filter(
        session => session.id !== action.id
      );

    default:
      return state;
  }
}
```

### **Parent component**

```javascript
function TerminalManager() {
  const [sessions, dispatch] = useReducer(
    sessionsReducer,
    initialSessions
  );

  const [activeSessionId, setActiveSessionId] =
    useState("terminal-1");

  const activeSession = sessions.find(
    session => session.id === activeSessionId
  );

  function addSession() {
    const id = crypto.randomUUID();

    dispatch({
      type: "ADD_SESSION",
      session: {
        id,
        name: `Terminal ${sessions.length + 1}`,
        input: "",
        output: [],
        commandHistory: [],
        isRunning: false
      }
    });

    setActiveSessionId(id);
  }

  return (
    <div>
      <button onClick={addSession}>
        New Terminal
      </button>

      {sessions.map(session => (
        <button
          key={session.id}
          onClick={() => setActiveSessionId(session.id)}
        >
          {session.name}
        </button>
      ))}

      {activeSession && (
        <Terminal
          key={activeSession.id}
          session={activeSession}
          dispatch={dispatch}
        />
      )}
    </div>
  );
}
```

This is a simplified session manager. A production version should also manage per-session execution controllers and cleanup when sessions close.

**Important senior-level considerations:**

1. Each session must have independent command execution.
2. Closing a session should cancel its cancellable operations.
3. Switching sessions should not accidentally reset their state.
4. Output from one session must never appear in another.
5. Use separate session storage keys if sessions must survive refreshes.
6. If sessions connect to remote terminals, the backend must enforce session ownership and authorization.

## **10. How would you test keyboard navigation, command parsing, and cancellation?**

Use **Vitest or Jest with React Testing Library and user-event**.

Test three layers separately:

* Command parser: unit tests.
* Command executor: unit tests with mocked APIs.
* Terminal component: interaction tests.

### **A. Test keyboard navigation**

```javascript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";

describe("Terminal keyboard navigation", () => {
  it("navigates previous commands using ArrowUp", async () => {
    const user = userEvent.setup();

    render(<Terminal />);

    const input = screen.getByLabelText("Enter command");

    await user.type(input, "help");
    await user.keyboard("{Enter}");

    await user.type(input, "about");
    await user.keyboard("{Enter}");

    await user.keyboard("{ArrowUp}");

    expect(input).toHaveValue("about");

    await user.keyboard("{ArrowUp}");

    expect(input).toHaveValue("help");
  });

  it("clears input when navigating past newest command", async () => {
    const user = userEvent.setup();

    render(<Terminal />);

    const input = screen.getByLabelText("Enter command");

    await user.type(input, "help");
    await user.keyboard("{Enter}");
    await user.keyboard("{ArrowUp}");
    await user.keyboard("{ArrowDown}");

    expect(input).toHaveValue("");
  });
});
```

### **B. Test quoted command parsing**

```javascript
describe("Command parser", () => {
  it("parses quoted arguments", () => {
    expect(
      tokenize('search "React Developer"')
    ).toEqual([
      "search",
      "React Developer"
    ]);
  });

  it("parses multiple arguments", () => {
    expect(
      tokenize("search react typescript")
    ).toEqual([
      "search",
      "react",
      "typescript"
    ]);
  });
});
```

These tests assume the basic tokenizer described earlier.

### **C. Test asynchronous command cancellation**

```javascript
it("cancels an API request", async () => {
  const controller = new AbortController();

  const fetchMock = vi.fn((url, options) => {
    return new Promise((resolve, reject) => {
      options.signal.addEventListener("abort", () => {
        reject(new DOMException("Aborted", "AbortError"));
      });
    });
  });

  const request = fetchMock("/api/projects", {
    signal: controller.signal
  });

  controller.abort();

  await expect(request).rejects.toMatchObject({
    name: "AbortError"
  });
});
```

### **D. Additional testing checklist**

| Test case            | Expected behavior                |
| -------------------- | -------------------------------- |
| Arrow Up             | Previous command appears         |
| Arrow Down           | Next command appears             |
| Empty input + Enter  | No command execution             |
| Unknown command      | Error displayed                  |
| Tab                  | Command suggestions appear       |
| Ctrl+C               | Running command is cancelled     |
| API failure          | Error output appears             |
| Older response       | Does not overwrite latest search |
| Clear                | Output is cleared                |
| Session switch       | Correct session output appears   |
| Unauthorized command | Permission denied                |
| 100,000 lines        | Only visible rows are mounted    |
| Screen reader        | Meaningful status announcements  |

For cancellation tests, also verify that a late response from an aborted or superseded request cannot update the UI.

## **Final senior-level architecture**

The complete terminal can be divided into these layers:

**Terminal UI**

Input · Output · Keyboard · Session tabs

**Command Processing**

Tokenizer · Parser · Aliases · Autocomplete

**Command Execution Engine**

Registry · Permissions · Async execution · Cancellation

**State Management**

useReducer · History · Sessions

**Data Layer**

APIs · Storage · Backend authorization

**Output Renderer**

Virtualization · Accessibility · Auto-scroll

## **What the interviewer is evaluating**

| Skill              | Scenarios                             |
| ------------------ | ------------------------------------- |
| React fundamentals | State, refs, effects, reducers        |
| JavaScript         | Promises, async/await, parsing        |
| Performance        | Virtualization, memory management     |
| Concurrency        | Race conditions, cancellation         |
| Architecture       | Registry, executor, sessions          |
| Security           | RBAC, backend authorization           |
| Accessibility      | Keyboard support, screen readers      |
| Testing            | Unit, integration, asynchronous tests |

**Interview-ready conclusion:**

"I would design the terminal around a command registry and a separate execution engine. The parser would support quoted arguments and aliases, while the executor would handle asynchronous operations, permissions, and cancellation. I would use request IDs to prevent stale responses, session storage for command history, and list virtualization for large outputs. For scalability, I would isolate terminal sessions and use reducer-based state management. Finally, I would ensure keyboard accessibility, screen-reader support, and comprehensive automated testing."

**Most important senior-level principle:** Keep command execution independent from React rendering. React should display terminal state; the execution engine should manage command behavior and lifecycle.
