# Machine Coding

Here is the updated, single-file **HTML/CSS/JS** app combining all 8 machine coding challenges in a clean tabbed interface. Save it as `index.html` and open it directly in your browser.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Frontend Machine Coding Challenges</title>
    <style>
      * {
        box-sizing: border-box;
        font-family:
          system-ui,
          -apple-system,
          sans-serif;
      }
      body {
        max-width: 780px;
        margin: 32px auto;
        padding: 0 16px;
        background: #f8fafc;
        color: #1e293b;
      }
      h1 {
        font-size: 1.5rem;
        margin: 0 0 16px;
      }
      h2 {
        font-size: 1.2rem;
        margin: 0 0 4px;
      }
      p.desc {
        margin: 0 0 16px;
        color: #64748b;
        font-size: 0.9rem;
      }

      /* Tabs */
      .tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 16px;
      }
      .tab-btn {
        padding: 8px 14px;
        border: 1px solid #cbd5e1;
        background: #fff;
        border-radius: 8px;
        cursor: pointer;
        font-size: 0.85rem;
        font-weight: 500;
        color: #475569;
      }
      .tab-btn.active {
        background: #0f172a;
        color: #fff;
        border-color: #0f172a;
      }
      .panel {
        display: none;
        background: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 24px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
      }
      .panel.active {
        display: block;
      }

      /* Shared Controls */
      .row {
        display: flex;
        gap: 8px;
        margin-bottom: 12px;
        flex-wrap: wrap;
      }
      input[type="text"],
      input[type="number"] {
        padding: 8px 12px;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        font-size: 0.9rem;
        flex: 1;
        min-width: 140px;
      }
      .btn {
        padding: 7px 14px;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.85rem;
        font-weight: 500;
        background: #e2e8f0;
        color: #0f172a;
      }
      .btn-primary {
        background: #0f172a;
        color: #fff;
      }
      .btn-action {
        background: #5eead4;
        color: #0f172a;
      }
      .btn-danger {
        background: #fee2e2;
        color: #b91c1c;
      }

      /* 1. Star Rating */
      .stars {
        display: flex;
        gap: 6px;
        font-size: 2.2rem;
        cursor: pointer;
        user-select: none;
      }
      .star {
        color: #cbd5e1;
        transition:
          color 0.15s,
          transform 0.1s;
      }
      .star.active {
        color: #f59e0b;
      }
      .star:hover {
        transform: scale(1.1);
      }
      .rating-text {
        margin-top: 10px;
        font-weight: 500;
        color: #475569;
      }

      /* 2. Comment Box */
      .comment {
        background: #f1f5f9;
        border-left: 3px solid #94a3b8;
        border-radius: 6px;
        padding: 10px 12px;
        margin-top: 10px;
      }
      .comment-author {
        font-weight: 700;
        font-size: 0.85rem;
      }
      .comment-text {
        margin: 4px 0 8px;
        font-size: 0.9rem;
      }
      .comment-actions {
        display: flex;
        gap: 6px;
      }
      .replies {
        margin-left: 24px;
      }
      .inline-form {
        display: flex;
        gap: 6px;
        margin-top: 8px;
      }

      /* 3. Autocomplete */
      .ac-wrap {
        position: relative;
        max-width: 400px;
      }
      .ac-list {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: #fff;
        border: 1px solid #cbd5e1;
        border-top: none;
        border-radius: 0 0 6px 6px;
        max-height: 200px;
        overflow-y: auto;
        z-index: 10;
        display: none;
      }
      .ac-item {
        padding: 8px 12px;
        cursor: pointer;
        font-size: 0.9rem;
      }
      .ac-item:hover,
      .ac-item.selected {
        background: #e2e8f0;
      }

      /* 4. Todo List */
      .todo-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 10px;
        border: 1px solid #e2e8f0;
        border-radius: 6px;
        margin-bottom: 8px;
      }
      .todo-left {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
      }
      .todo-text.done {
        text-decoration: line-through;
        color: #94a3b8;
      }

      /* 5. Progress Bar */
      .prog-track {
        width: 100%;
        height: 22px;
        background: #e2e8f0;
        border-radius: 999px;
        overflow: hidden;
        margin: 12px 0;
      }
      .prog-fill {
        height: 100%;
        width: 0%;
        background: #10b981;
        transition: width 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 8px;
        color: #fff;
        font-size: 0.75rem;
        font-weight: 700;
      }

      /* 6. Tic Tac Toe */
      .ttt-board {
        display: grid;
        grid-template-columns: repeat(3, 84px);
        gap: 8px;
        margin: 12px 0;
      }
      .ttt-cell {
        width: 84px;
        height: 84px;
        font-size: 2rem;
        font-weight: 700;
        background: #f1f5f9;
        border: 2px solid #cbd5e1;
        border-radius: 8px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ttt-cell:hover:not(:disabled) {
        background: #e2e8f0;
      }
      .ttt-status {
        font-weight: 600;
        margin-bottom: 8px;
      }

      /* 7. Timer */
      .timer-display {
        font-size: 2.6rem;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        margin: 12px 0;
      }

      /* 8. Toast Popup */
      .toast-container {
        position: fixed;
        bottom: 20px;
        right: 20px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        z-index: 999;
      }
      .toast {
        padding: 12px 16px;
        border-radius: 8px;
        color: #fff;
        font-size: 0.9rem;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 240px;
        justify-content: space-between;
      }
      .toast.info {
        background: #0f172a;
      }
      .toast.success {
        background: #059669;
      }
      .toast.warning {
        background: #d97706;
      }
      .toast.error {
        background: #dc2626;
      }
      .toast button {
        background: transparent;
        border: none;
        color: #fff;
        cursor: pointer;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <h1>Frontend Machine Coding Suite</h1>

    <nav class="tabs" id="tabBar">
      <button class="tab-btn active" data-tab="star">1. Star Rating</button>
      <button class="tab-btn" data-tab="comment">2. Comment Box</button>
      <button class="tab-btn" data-tab="autocomplete">3. Autocomplete</button>
      <button class="tab-btn" data-tab="todo">4. Todo List</button>
      <button class="tab-btn" data-tab="progress">5. Progress Bar</button>
      <button class="tab-btn" data-tab="ttt">6. Tic Tac Toe</button>
      <button class="tab-btn" data-tab="timer">7. Timer</button>
      <button class="tab-btn" data-tab="toast">8. Toast</button>
    </nav>

    <!-- 1. Star Rating -->
    <section class="panel active" id="panel-star">
      <h2>Star Rating</h2>
      <p class="desc">Highlights on hover and locks rating on click.</p>
      <div class="stars" id="starContainer"></div>
      <div class="rating-text" id="ratingText">Rating: 0 / 5</div>
    </section>

    <!-- 2. Comment Box -->
    <section class="panel" id="panel-comment">
      <h2>N-Level Comment Box</h2>
      <p class="desc">Nested comments with Reply, Edit, and Delete.</p>
      <form class="row" id="newCommentForm">
        <input
          type="text"
          id="newCommentInput"
          placeholder="Write a comment..."
          required
        />
        <button type="submit" class="btn btn-primary">Post</button>
      </form>
      <div id="commentTree"></div>
    </section>

    <!-- 3. Autocomplete -->
    <section class="panel" id="panel-autocomplete">
      <h2>Autocomplete / Typeahead</h2>
      <p class="desc">
        Debounced filtering with keyboard navigation (Arrow Up/Down, Enter).
      </p>
      <div class="ac-wrap">
        <input
          type="text"
          id="acInput"
          placeholder="Search frameworks or languages..."
          autocomplete="off"
        />
        <div class="ac-list" id="acList"></div>
      </div>
      <p class="rating-text" id="acSelected">Selected: None</p>
    </section>

    <!-- 4. Todo List -->
    <section class="panel" id="panel-todo">
      <h2>Todo List</h2>
      <p class="desc">Add, complete, edit, and delete tasks.</p>
      <form class="row" id="todoForm">
        <input
          type="text"
          id="todoInput"
          placeholder="Add a new task..."
          required
        />
        <button type="submit" class="btn btn-primary">Add</button>
      </form>
      <div id="todoList"></div>
    </section>

    <!-- 5. Progress Bar -->
    <section class="panel" id="panel-progress">
      <h2>Progress Bar</h2>
      <p class="desc">Smoothly animates progress from 0% to 100%.</p>
      <div class="prog-track">
        <div class="prog-fill" id="progFill">0%</div>
      </div>
      <div class="row">
        <button class="btn btn-primary" id="progStart">Start</button>
        <button class="btn" id="progPause">Pause</button>
        <button class="btn" id="progReset">Reset</button>
        <button class="btn btn-action" id="progStep">+15%</button>
      </div>
    </section>

    <!-- 6. Tic Tac Toe -->
    <section class="panel" id="panel-ttt">
      <h2>Tic Tac Toe</h2>
      <p class="desc">Two-player game with win/draw detection.</p>
      <div class="ttt-status" id="tttStatus">Turn: X</div>
      <div class="ttt-board" id="tttBoard"></div>
      <button class="btn btn-primary" id="tttReset">Restart Game</button>
    </section>

    <!-- 7. Timer -->
    <section class="panel" id="panel-timer">
      <h2>Countdown Timer</h2>
      <p class="desc">Set duration in seconds with Start, Pause, and Reset.</p>
      <div class="row" style="max-width: 280px;">
        <input type="number" id="timerInput" value="60" min="1" />
        <button class="btn" id="timerSet">Set (sec)</button>
      </div>
      <div class="timer-display" id="timerDisplay">01:00</div>
      <div class="row">
        <button class="btn btn-primary" id="timerStart">Start</button>
        <button class="btn" id="timerPause">Pause</button>
        <button class="btn" id="timerReset">Reset</button>
      </div>
    </section>

    <!-- 8. Toast -->
    <section class="panel" id="panel-toast">
      <h2>Toast Notification</h2>
      <p class="desc">
        Trigger auto-dismissing toast popups with manual close.
      </p>
      <div class="row">
        <button
          class="btn btn-primary"
          onclick="showToast('Info notification', 'info')"
        >
          Info Toast
        </button>
        <button
          class="btn btn-action"
          onclick="showToast('Saved successfully!', 'success')"
        >
          Success Toast
        </button>
        <button class="btn" onclick="showToast('Check your input.', 'warning')">
          Warning Toast
        </button>
        <button
          class="btn btn-danger"
          onclick="showToast('Something went wrong.', 'error')"
        >
          Error Toast
        </button>
      </div>
    </section>

    <div class="toast-container" id="toastContainer"></div>

    <script>
      // --- Tabs ---
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          document
            .querySelectorAll(".tab-btn, .panel")
            .forEach((el) => el.classList.remove("active"));
          btn.classList.add("active");
          document
            .getElementById(`panel-${btn.dataset.tab}`)
            .classList.add("active");
        });
      });

      // --- 1. Star Rating ---
      let selectedRating = 0;
      const starContainer = document.getElementById("starContainer");
      const ratingText = document.getElementById("ratingText");
      for (let i = 1; i <= 5; i++) {
        const s = document.createElement("span");
        s.className = "star";
        s.innerHTML = "&#9733;";
        s.addEventListener("mouseenter", () => highlightStars(i));
        s.addEventListener("click", () => {
          selectedRating = i;
          highlightStars(i);
          ratingText.textContent = `Rating: ${i} / 5`;
        });
        starContainer.appendChild(s);
      }
      starContainer.addEventListener("mouseleave", () =>
        highlightStars(selectedRating),
      );
      function highlightStars(n) {
        [...starContainer.children].forEach((el, idx) =>
          el.classList.toggle("active", idx < n),
        );
      }

      // --- 2. Comment Box ---
      let nextCid = 3;
      let comments = [
        {
          id: 1,
          author: "Dummy User",
          text: "Hello, world",
          replies: [
            {
              id: 2,
              author: "User 1",
              text: "This is a nested reply",
              replies: [],
            },
          ],
        },
      ];
      const commentTree = document.getElementById("commentTree");
      document
        .getElementById("newCommentForm")
        .addEventListener("submit", (e) => {
          e.preventDefault();
          const input = document.getElementById("newCommentInput");
          if (!input.value.trim()) return;
          comments.push({
            id: nextCid++,
            author: `User ${nextCid}`,
            text: input.value.trim(),
            replies: [],
          });
          input.value = "";
          renderComments();
        });
      const addReply = (list, id, text) =>
        list.some((c) =>
          c.id === id
            ? (c.replies.push({
                id: nextCid++,
                author: `User ${nextCid}`,
                text,
                replies: [],
              }),
              true)
            : addReply(c.replies, id, text),
        );
      const editComment = (list, id, text) =>
        list.some((c) =>
          c.id === id
            ? ((c.text = text), true)
            : editComment(c.replies, id, text),
        );
      const deleteComment = (list, id) =>
        list.filter(
          (c) =>
            c.id !== id && ((c.replies = deleteComment(c.replies, id)), true),
        );
      function renderComments() {
        commentTree.innerHTML = "";
        const build = (c) => {
          const w = document.createElement("div");
          w.className = "comment";
          w.innerHTML = `<div class="comment-author">${c.author}</div><div class="comment-text"></div>`;
          w.querySelector(".comment-text").textContent = c.text;
          const actions = document.createElement("div");
          actions.className = "comment-actions";
          const mk = (lbl, fn) => {
            const b = document.createElement("button");
            b.className = "btn btn-action";
            b.textContent = lbl;
            b.onclick = fn;
            return b;
          };
          actions.append(
            mk("Reply", () =>
              inlineForm(w, "Reply...", (v) => {
                addReply(comments, c.id, v);
                renderComments();
              }),
            ),
            mk("Edit", () =>
              inlineForm(
                w,
                "Edit...",
                (v) => {
                  editComment(comments, c.id, v);
                  renderComments();
                },
                c.text,
              ),
            ),
            mk("Delete", () => {
              comments = deleteComment(comments, c.id);
              renderComments();
            }),
          );
          w.appendChild(actions);
          if (c.replies.length) {
            const rDiv = document.createElement("div");
            rDiv.className = "replies";
            c.replies.forEach((r) => rDiv.appendChild(build(r)));
            w.appendChild(rDiv);
          }
          return w;
        };
        comments.forEach((c) => commentTree.appendChild(build(c)));
      }
      function inlineForm(parent, ph, onSave, val = "") {
        const old = parent.querySelector(".inline-form");
        if (old) return old.remove();
        const f = document.createElement("form");
        f.className = "inline-form";
        const inp = document.createElement("input");
        inp.type = "text";
        inp.placeholder = ph;
        inp.value = val;
        inp.required = true;
        const ok = document.createElement("button");
        ok.type = "submit";
        ok.className = "btn btn-primary";
        ok.textContent = "Save";
        f.onsubmit = (e) => {
          e.preventDefault();
          if (inp.value.trim()) onSave(inp.value.trim());
        };
        f.append(inp, ok);
        parent.insertBefore(f, parent.querySelector(".replies"));
        inp.focus();
      }
      renderComments();

      // --- 3. Autocomplete ---
      const acData = [
        "JavaScript",
        "TypeScript",
        "React",
        "Vue",
        "Angular",
        "Svelte",
        "Node.js",
        "Next.js",
        "Python",
        "Go",
        "Rust",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "GraphQL",
      ];
      const acInput = document.getElementById("acInput");
      const acList = document.getElementById("acList");
      const acSelected = document.getElementById("acSelected");
      let acTimer,
        acIdx = -1,
        acMatches = [];
      acInput.addEventListener("input", () => {
        clearTimeout(acTimer);
        acTimer = setTimeout(() => {
          const q = acInput.value.trim().toLowerCase();
          acMatches = q
            ? acData.filter((item) => item.toLowerCase().includes(q))
            : [];
          acIdx = -1;
          renderAc();
        }, 200);
      });
      acInput.addEventListener("keydown", (e) => {
        if (!acMatches.length) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          acIdx = (acIdx + 1) % acMatches.length;
          renderAc();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          acIdx = (acIdx - 1 + acMatches.length) % acMatches.length;
          renderAc();
        } else if (e.key === "Enter" && acIdx >= 0) {
          e.preventDefault();
          selectAc(acMatches[acIdx]);
        }
      });
      function renderAc() {
        acList.innerHTML = "";
        if (!acMatches.length) {
          acList.style.display = "none";
          return;
        }
        acMatches.forEach((m, i) => {
          const div = document.createElement("div");
          div.className = "ac-item" + (i === acIdx ? " selected" : "");
          div.textContent = m;
          div.onclick = () => selectAc(m);
          acList.appendChild(div);
        });
        acList.style.display = "block";
      }
      function selectAc(val) {
        acInput.value = val;
        acSelected.textContent = `Selected: ${val}`;
        acList.style.display = "none";
      }

      // --- 4. Todo List ---
      let todos = [{ id: 1, text: "Practice machine coding", done: false }];
      const todoList = document.getElementById("todoList");
      document.getElementById("todoForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("todoInput");
        if (!inp.value.trim()) return;
        todos.push({ id: Date.now(), text: inp.value.trim(), done: false });
        inp.value = "";
        renderTodos();
      });
      function renderTodos() {
        todoList.innerHTML = "";
        todos.forEach((t) => {
          const row = document.createElement("div");
          row.className = "todo-item";
          const left = document.createElement("div");
          left.className = "todo-left";
          const cb = document.createElement("input");
          cb.type = "checkbox";
          cb.checked = t.done;
          cb.onchange = () => {
            t.done = cb.checked;
            renderTodos();
          };
          const span = document.createElement("span");
          span.className = "todo-text" + (t.done ? " done" : "");
          span.textContent = t.text;
          left.append(cb, span);
          const del = document.createElement("button");
          del.className = "btn btn-danger";
          del.textContent = "Delete";
          del.onclick = () => {
            todos = todos.filter((x) => x.id !== t.id);
            renderTodos();
          };
          row.append(left, del);
          todoList.appendChild(row);
        });
      }
      renderTodos();

      // --- 5. Progress Bar ---
      let progVal = 0,
        progInt = null;
      const progFill = document.getElementById("progFill");
      const setProg = (v) => {
        progVal = Math.min(100, Math.max(0, v));
        progFill.style.width = progVal + "%";
        progFill.textContent = progVal + "%";
      };
      document.getElementById("progStart").onclick = () => {
        if (progInt) return;
        progInt = setInterval(() => {
          if (progVal >= 100) {
            clearInterval(progInt);
            progInt = null;
          } else setProg(progVal + 2);
        }, 100);
      };
      document.getElementById("progPause").onclick = () => {
        clearInterval(progInt);
        progInt = null;
      };
      document.getElementById("progReset").onclick = () => {
        clearInterval(progInt);
        progInt = null;
        setProg(0);
      };
      document.getElementById("progStep").onclick = () => setProg(progVal + 15);

      // --- 6. Tic Tac Toe ---
      let board = Array(9).fill(null),
        turn = "X";
      const wins = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
      ];
      const tttBoard = document.getElementById("tttBoard"),
        tttStatus = document.getElementById("tttStatus");
      const getWinner = () =>
        wins.reduce(
          (w, [a, b, c]) =>
            w ||
            (board[a] && board[a] === board[b] && board[a] === board[c]
              ? board[a]
              : null),
          null,
        );
      function renderTTT() {
        const winner = getWinner();
        const draw = !winner && board.every(Boolean);
        tttStatus.textContent = winner
          ? `Winner: ${winner}`
          : draw
            ? "It's a Draw!"
            : `Turn: ${turn}`;
        tttBoard.innerHTML = "";
        board.forEach((cell, i) => {
          const b = document.createElement("button");
          b.className = "ttt-cell";
          b.textContent = cell || "";
          b.disabled = Boolean(cell || winner);
          b.onclick = () => {
            board[i] = turn;
            turn = turn === "X" ? "O" : "X";
            renderTTT();
          };
          tttBoard.appendChild(b);
        });
      }
      document.getElementById("tttReset").onclick = () => {
        board = Array(9).fill(null);
        turn = "X";
        renderTTT();
      };
      renderTTT();

      // --- 7. Timer ---
      let timerSec = 60,
        timerInitial = 60,
        timerInt = null;
      const timerDisplay = document.getElementById("timerDisplay");
      const updateTimerUI = () => {
        const m = String(Math.floor(timerSec / 60)).padStart(2, "0");
        const s = String(timerSec % 60).padStart(2, "0");
        timerDisplay.textContent = `${m}:${s}`;
      };
      document.getElementById("timerSet").onclick = () => {
        clearInterval(timerInt);
        timerInt = null;
        timerInitial = Math.max(
          1,
          parseInt(document.getElementById("timerInput").value, 10) || 60,
        );
        timerSec = timerInitial;
        updateTimerUI();
      };
      document.getElementById("timerStart").onclick = () => {
        if (timerInt || timerSec <= 0) return;
        timerInt = setInterval(() => {
          if (timerSec <= 0) {
            clearInterval(timerInt);
            timerInt = null;
            showToast("Timer finished!", "info");
          } else {
            timerSec--;
            updateTimerUI();
          }
        }, 1000);
      };
      document.getElementById("timerPause").onclick = () => {
        clearInterval(timerInt);
        timerInt = null;
      };
      document.getElementById("timerReset").onclick = () => {
        clearInterval(timerInt);
        timerInt = null;
        timerSec = timerInitial;
        updateTimerUI();
      };

      // --- 8. Toast ---
      function showToast(msg, type = "info") {
        const t = document.createElement("div");
        t.className = `toast ${type}`;
        t.innerHTML = `<span>${msg}</span><button aria-label="Close">&times;</button>`;
        t.querySelector("button").onclick = () => t.remove();
        document.getElementById("toastContainer").appendChild(t);
        setTimeout(() => t.remove(), 3000);
      }
    </script>
  </body>
</html>
```

Here is the complete **React** version of the tabbed machine coding suite, containing all 8 challenges (**Star Rating**, **N-Level Comment Box**, **Autocomplete/Typeahead**, **Todo List**, **Progress Bar**, **Tic Tac Toe**, **Countdown Timer**, and **Toast Notification**) in a single `App.jsx` component.

```js
import React, { useState, useEffect, useRef } from "react";

const STYLES = `
  * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
  body { margin: 0; background: #f8fafc; color: #1e293b; }
  .app { max-width: 780px; margin: 32px auto; padding: 0 16px; }
  h1 { font-size: 1.5rem; margin: 0 0 16px; }
  h2 { font-size: 1.2rem; margin: 0 0 4px; }
  .desc { margin: 0 0 16px; color: #64748b; font-size: 0.9rem; }
  .tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
  .tab-btn { padding: 8px 14px; border: 1px solid #cbd5e1; background: #fff; border-radius: 8px; cursor: pointer; font-size: 0.85rem; font-weight: 500; color: #475569; }
  .tab-btn.active { background: #0f172a; color: #fff; border-color: #0f172a; }
  .panel { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
  .row { display: flex; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
  input[type="text"], input[type="number"] { padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.9rem; flex: 1; min-width: 140px; }
  .btn { padding: 7px 14px; border: none; border-radius: 6px; cursor: pointer; font-size: 0.85rem; font-weight: 500; background: #e2e8f0; color: #0f172a; }
  .btn-primary { background: #0f172a; color: #fff; }
  .btn-action { background: #5eead4; color: #0f172a; }
  .btn-danger { background: #fee2e2; color: #b91c1c; }
  .stars { display: flex; gap: 6px; font-size: 2.2rem; cursor: pointer; user-select: none; }
  .star { color: #cbd5e1; transition: color 0.15s, transform 0.1s; }
  .star.active { color: #f59e0b; }
  .star:hover { transform: scale(1.1); }
  .rating-text { margin-top: 10px; font-weight: 500; color: #475569; }
  .comment { background: #f1f5f9; border-left: 3px solid #94a3b8; border-radius: 6px; padding: 10px 12px; margin-top: 10px; }
  .comment-author { font-weight: 700; font-size: 0.85rem; }
  .comment-text { margin: 4px 0 8px; font-size: 0.9rem; }
  .comment-actions { display: flex; gap: 6px; }
  .replies { margin-left: 24px; }
  .inline-form { display: flex; gap: 6px; margin-top: 8px; }
  .ac-wrap { position: relative; max-width: 400px; }
  .ac-list { position: absolute; top: 100%; left: 0; right: 0; background: #fff; border: 1px solid #cbd5e1; border-top: none; border-radius: 0 0 6px 6px; max-height: 200px; overflow-y: auto; z-index: 10; }
  .ac-item { padding: 8px 12px; cursor: pointer; font-size: 0.9rem; }
  .ac-item:hover, .ac-item.selected { background: #e2e8f0; }
  .todo-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; border: 1px solid #e2e8f0; border-radius: 6px; margin-bottom: 8px; }
  .todo-left { display: flex; align-items: center; gap: 8px; flex: 1; }
  .todo-text.done { text-decoration: line-through; color: #94a3b8; }
  .prog-track { width: 100%; height: 22px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 12px 0; }
  .prog-fill { height: 100%; background: #10b981; transition: width 0.2s ease; display: flex; align-items: center; justify-content: flex-end; padding-right: 8px; color: #fff; font-size: 0.75rem; font-weight: 700; }
  .ttt-board { display: grid; grid-template-columns: repeat(3, 84px); gap: 8px; margin: 12px 0; }
  .ttt-cell { width: 84px; height: 84px; font-size: 2rem; font-weight: 700; background: #f1f5f9; border: 2px solid #cbd5e1; border-radius: 8px; cursor: pointer; }
  .ttt-cell:hover:not(:disabled) { background: #e2e8f0; }
  .ttt-status { font-weight: 600; margin-bottom: 8px; }
  .timer-display { font-size: 2.6rem; font-weight: 700; font-variant-numeric: tabular-nums; margin: 12px 0; }
  .toast-container { position: fixed; bottom: 20px; right: 20px; display: flex; flex-direction: column; gap: 8px; z-index: 999; }
  .toast { padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 0.9rem; font-weight: 500; box-shadow: 0 4px 12px rgba(0,0,0,0.15); display: flex; align-items: center; gap: 12px; min-width: 240px; justify-content: space-between; }
  .toast.info { background: #0f172a; }
  .toast.success { background: #059669; }
  .toast.warning { background: #d97706; }
  .toast.error { background: #dc2626; }
  .toast button { background: transparent; border: none; color: #fff; cursor: pointer; font-weight: 700; }
`;

// 1. Star Rating
function StarRating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <section>
      <h2>Star Rating</h2>
      <p className="desc">Highlights on hover and locks rating on click.</p>
      <div className="stars" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`star ${star <= (hover || rating) ? "active" : ""}`}
            onMouseEnter={() => setHover(star)}
            onClick={() => setRating(star)}
          >
            &#9733;
          </span>
        ))}
      </div>
      <div className="rating-text">Rating: {rating} / 5</div>
    </section>
  );
}

// 2. N-Level Comment Box
function CommentItem({ comment, onReply, onEdit, onDelete }) {
  const [mode, setMode] = useState(null); // 'reply' | 'edit' | null
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (mode === "reply") onReply(comment.id, text.trim());
    if (mode === "edit") onEdit(comment.id, text.trim());
    setMode(null);
    setText("");
  };

  return (
    <div className="comment">
      <div className="comment-author">{comment.author}</div>
      <div className="comment-text">{comment.text}</div>
      <div className="comment-actions">
        <button
          className="btn btn-action"
          onClick={() => {
            setMode(mode === "reply" ? null : "reply");
            setText("");
          }}
        >
          Reply
        </button>
        <button
          className="btn btn-action"
          onClick={() => {
            setMode(mode === "edit" ? null : "edit");
            setText(comment.text);
          }}
        >
          Edit
        </button>
        <button className="btn btn-action" onClick={() => onDelete(comment.id)}>
          Delete
        </button>
      </div>

      {mode && (
        <form className="inline-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={
              mode === "reply" ? "Write a reply..." : "Edit comment..."
            }
            autoFocus
            required
          />
          <button type="submit" className="btn btn-primary">
            Save
          </button>
          <button type="button" className="btn" onClick={() => setMode(null)}>
            Cancel
          </button>
        </form>
      )}

      {comment.replies.length > 0 && (
        <div className="replies">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              onReply={onReply}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function CommentBox() {
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "Dummy User",
      text: "Hello, world",
      replies: [
        {
          id: 2,
          author: "User 1",
          text: "This is a nested reply",
          replies: [],
        },
      ],
    },
  ]);
  const [newText, setNewText] = useState("");
  const nextId = useRef(3);

  const addComment = (e) => {
    e.preventDefault();
    if (!newText.trim()) return;
    const id = nextId.current++;
    setComments([
      ...comments,
      { id, author: `User ${id}`, text: newText.trim(), replies: [] },
    ]);
    setNewText("");
  };

  const addReply = (list, parentId, text) =>
    list.map((c) => {
      if (c.id === parentId) {
        const id = nextId.current++;
        return {
          ...c,
          replies: [
            ...c.replies,
            { id, author: `User ${id}`, text, replies: [] },
          ],
        };
      }
      return { ...c, replies: addReply(c.replies, parentId, text) };
    });

  const editComment = (list, id, text) =>
    list.map((c) =>
      c.id === id
        ? { ...c, text }
        : { ...c, replies: editComment(c.replies, id, text) },
    );

  const deleteComment = (list, id) =>
    list
      .filter((c) => c.id !== id)
      .map((c) => ({ ...c, replies: deleteComment(c.replies, id) }));

  return (
    <section>
      <h2>N-Level Comment Box</h2>
      <p className="desc">Nested comments with Reply, Edit, and Delete.</p>
      <form className="row" onSubmit={addComment}>
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="Write a comment..."
          required
        />
        <button type="submit" className="btn btn-primary">
          Post
        </button>
      </form>
      {comments.map((c) => (
        <CommentItem
          key={c.id}
          comment={c}
          onReply={(pid, txt) =>
            setComments((prev) => addReply(prev, pid, txt))
          }
          onEdit={(id, txt) =>
            setComments((prev) => editComment(prev, id, txt))
          }
          onDelete={(id) => setComments((prev) => deleteComment(prev, id))}
        />
      ))}
    </section>
  );
}

// 3. Autocomplete / Typeahead
const AC_DATA = [
  "JavaScript",
  "TypeScript",
  "React",
  "Vue",
  "Angular",
  "Svelte",
  "Node.js",
  "Next.js",
  "Python",
  "Go",
  "Rust",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "GraphQL",
];

function Autocomplete() {
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState([]);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [selected, setSelected] = useState("None");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => {
      const q = query.trim().toLowerCase();
      setMatches(
        q ? AC_DATA.filter((item) => item.toLowerCase().includes(q)) : [],
      );
      setActiveIdx(-1);
    }, 200);
    return () => clearTimeout(id);
  }, [query]);

  const choose = (val) => {
    setQuery(val);
    setSelected(val);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!matches.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % matches.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((prev) => (prev - 1 + matches.length) % matches.length);
    } else if (e.key === "Enter" && activeIdx >= 0) {
      e.preventDefault();
      choose(matches[activeIdx]);
    }
  };

  return (
    <section>
      <h2>Autocomplete / Typeahead</h2>
      <p className="desc">
        Debounced filtering with keyboard navigation (Arrow Up/Down, Enter).
      </p>
      <div className="ac-wrap">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search frameworks or languages..."
          autoComplete="off"
        />
        {open && matches.length > 0 && (
          <div className="ac-list">
            {matches.map((m, i) => (
              <div
                key={m}
                className={`ac-item ${i === activeIdx ? "selected" : ""}`}
                onClick={() => choose(m)}
              >
                {m}
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="rating-text">Selected: {selected}</p>
    </section>
  );
}

// 4. Todo List
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Practice machine coding", done: false },
  ]);
  const [input, setInput] = useState("");

  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input.trim(), done: false }]);
    setInput("");
  };

  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  return (
    <section>
      <h2>Todo List</h2>
      <p className="desc">Add, complete, and delete tasks.</p>
      <form className="row" onSubmit={addTodo}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          required
        />
        <button type="submit" className="btn btn-primary">
          Add
        </button>
      </form>
      {todos.map((t) => (
        <div className="todo-item" key={t.id}>
          <div className="todo-left">
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleTodo(t.id)}
            />
            <span className={`todo-text ${t.done ? "done" : ""}`}>
              {t.text}
            </span>
          </div>
          <button className="btn btn-danger" onClick={() => deleteTodo(t.id)}>
            Delete
          </button>
        </div>
      ))}
    </section>
  );
}

// 5. Progress Bar
function ProgressBar() {
  const [val, setVal] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setVal((prev) => {
        if (prev >= 100) {
          setRunning(false);
          return 100;
        }
        return Math.min(100, prev + 2);
      });
    }, 100);
    return () => clearInterval(id);
  }, [running]);

  return (
    <section>
      <h2>Progress Bar</h2>
      <p className="desc">Smoothly animates progress from 0% to 100%.</p>
      <div className="prog-track">
        <div className="prog-fill" style={{ width: `${val}%` }}>
          {val}%
        </div>
      </div>
      <div className="row">
        <button className="btn btn-primary" onClick={() => setRunning(true)}>
          Start
        </button>
        <button className="btn" onClick={() => setRunning(false)}>
          Pause
        </button>
        <button
          className="btn"
          onClick={() => {
            setRunning(false);
            setVal(0);
          }}
        >
          Reset
        </button>
        <button
          className="btn btn-action"
          onClick={() => setVal((v) => Math.min(100, v + 15))}
        >
          +15%
        </button>
      </div>
    </section>
  );
}

// 6. Tic Tac Toe
const WINS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = WINS.reduce(
    (w, [a, b, c]) =>
      w ||
      (board[a] && board[a] === board[b] && board[a] === board[c]
        ? board[a]
        : null),
    null,
  );
  const isDraw = !winner && board.every(Boolean);

  const handleClick = (i) => {
    if (board[i] || winner) return;
    const next = [...board];
    next[i] = xIsNext ? "X" : "O";
    setBoard(next);
    setXIsNext(!xIsNext);
  };

  return (
    <section>
      <h2>Tic Tac Toe</h2>
      <p className="desc">Two-player game with win/draw detection.</p>
      <div className="ttt-status">
        {winner
          ? `Winner: ${winner}`
          : isDraw
            ? "It's a Draw!"
            : `Turn: ${xIsNext ? "X" : "O"}`}
      </div>
      <div className="ttt-board">
        {board.map((cell, i) => (
          <button
            key={i}
            className="ttt-cell"
            disabled={Boolean(cell || winner)}
            onClick={() => handleClick(i)}
          >
            {cell}
          </button>
        ))}
      </div>
      <button
        className="btn btn-primary"
        onClick={() => {
          setBoard(Array(9).fill(null));
          setXIsNext(true);
        }}
      >
        Restart Game
      </button>
    </section>
  );
}

// 7. Countdown Timer
function Timer({ onNotify }) {
  const [inputSec, setInputSec] = useState(60);
  const [initial, setInitial] = useState(60);
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setRunning(false);
          onNotify("Timer finished!", "info");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, onNotify]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <section>
      <h2>Countdown Timer</h2>
      <p className="desc">
        Set duration in seconds with Start, Pause, and Reset.
      </p>
      <div className="row" style={{ maxWidth: 280 }}>
        <input
          type="number"
          min="1"
          value={inputSec}
          onChange={(e) => setInputSec(e.target.value)}
        />
        <button
          className="btn"
          onClick={() => {
            const val = Math.max(1, parseInt(inputSec, 10) || 60);
            setRunning(false);
            setInitial(val);
            setSeconds(val);
          }}
        >
          Set (sec)
        </button>
      </div>
      <div className="timer-display">
        {mins}:{secs}
      </div>
      <div className="row">
        <button
          className="btn btn-primary"
          onClick={() => seconds > 0 && setRunning(true)}
        >
          Start
        </button>
        <button className="btn" onClick={() => setRunning(false)}>
          Pause
        </button>
        <button
          className="btn"
          onClick={() => {
            setRunning(false);
            setSeconds(initial);
          }}
        >
          Reset
        </button>
      </div>
    </section>
  );
}

// 8. Toast Notification Tab
function ToastDemo({ onNotify }) {
  return (
    <section>
      <h2>Toast Notification</h2>
      <p className="desc">
        Trigger auto-dismissing toast popups with manual close.
      </p>
      <div className="row">
        <button
          className="btn btn-primary"
          onClick={() => onNotify("Info notification", "info")}
        >
          Info Toast
        </button>
        <button
          className="btn btn-action"
          onClick={() => onNotify("Saved successfully!", "success")}
        >
          Success Toast
        </button>
        <button
          className="btn"
          onClick={() => onNotify("Check your input.", "warning")}
        >
          Warning Toast
        </button>
        <button
          className="btn btn-danger"
          onClick={() => onNotify("Something went wrong.", "error")}
        >
          Error Toast
        </button>
      </div>
    </section>
  );
}

const TABS = [
  { id: "star", label: "1. Star Rating" },
  { id: "comment", label: "2. Comment Box" },
  { id: "autocomplete", label: "3. Autocomplete" },
  { id: "todo", label: "4. Todo List" },
  { id: "progress", label: "5. Progress Bar" },
  { id: "ttt", label: "6. Tic Tac Toe" },
  { id: "timer", label: "7. Timer" },
  { id: "toast", label: "8. Toast" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("star");
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  return (
    <div className="app">
      <style>{STYLES}</style>
      <h1>Frontend Machine Coding Suite (React)</h1>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="panel">
        {activeTab === "star" && <StarRating />}
        {activeTab === "comment" && <CommentBox />}
        {activeTab === "autocomplete" && <Autocomplete />}
        {activeTab === "todo" && <TodoList />}
        {activeTab === "progress" && <ProgressBar />}
        {activeTab === "ttt" && <TicTacToe />}
        {activeTab === "timer" && <Timer onNotify={addToast} />}
        {activeTab === "toast" && <ToastDemo onNotify={addToast} />}
      </main>

      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>
            <span>{t.message}</span>
            <button
              onClick={() =>
                setToasts((prev) => prev.filter((x) => x.id !== t.id))
              }
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Quick Setup

If you don't have a project yet:

```bash
npm create vite@latest machine-coding -- --template react
cd machine-coding
npm install
# Replace src/App.jsx with the code above
npm run dev

```
