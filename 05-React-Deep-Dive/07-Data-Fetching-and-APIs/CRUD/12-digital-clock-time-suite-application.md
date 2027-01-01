# Key Architectural & SRS Highlights

Here is a complete, production-structured **Full-Stack Advanced Digital Clock & Time-Suite Application** built with **Node.js + Express** (Backend API for persisting presets, alarms, and sleep schedules) and **React + TypeScript + Redux Toolkit** (Frontend with drift-free `performance.now()` / `Date.now()` timing engines and Web Audio API synthesized chimes).

### Key Architectural & SRS Highlights

- **Drift-Free Timing Accuracy (FR-1.1, FR-1.2, NFR-1.1, NFR-1.2):**
- **Clock Engine:** Synchronizes to exact 1000ms system clock boundaries (`1000 - (Date.now() % 1000)`) with 12h/24h toggle.
- **Countdown Engine:** Tracks target `endTime = Date.now() + remainingMs` rather than decrementing integers in `setInterval`, preventing cumulative timer drift across tab throttling.
- **Stopwatch Engine:** Uses `requestAnimationFrame` + `performance.now()` delta accumulation for smooth 60 FPS `MM:SS.hh` rendering and exact lap split computation.

- **Web Audio API Synthesizer (FR-2.5, FR-4.3):** Generates zero-dependency timer completion chimes and repeating alarm tones without external MP3 assets, plus Web Notification API alerts.
- **Alarms, Repeat Rules & Snooze (FR-4.1 – FR-4.4):** Multiple alarms with `Daily`, `Weekdays`, `Weekends`, or custom day-of-week pills, active alarm overlay modal, and configurable Snooze (default 9 minutes).
- **Sleep & Wind-Down Automation (FR-5.1, FR-5.2):** Automatically shifts the entire application into a low-glare Night Mode theme and suppresses non-essential alerts during the user's scheduled Sleep Starts → Wake window.
- **Fault-Tolerant Dual Persistence (NFR-2.1) & 48px Touch Targets (NFR-3.2):** Syncs presets, alarms, and sleep settings to both the Node/Express REST API and `localStorage` fallback cache, with `min-height: 48px; min-width: 48px` interactive controls.

---

### Project Structure

```text
digital-clock-suite/
├── backend/
│   ├── package.json
│   └── server.js                    # Express API for Presets, Alarms & Sleep Schedule
└── frontend/
    ├── package.json
    ├── tsconfig.json
    └── src/
        ├── types/
        │   └── index.ts             # Strict TypeScript domain models
        ├── utils/
        │   └── soundEngine.ts       # Web Audio API alarm & timer synthesizer
        ├── store/
        │   ├── store.ts             # Redux Toolkit store
        │   └── clockSlice.ts        # Presets, Alarms, Sleep Schedule & localStorage sync
        ├── components/
        │   ├── DigitalClockView.tsx # FR-1.1 / FR-1.2 Drift-synced 12h/24h clock
        │   ├── TimerView.tsx        # FR-2.1 – FR-2.5 Countdown & Custom Presets
        │   ├── StopwatchView.tsx    # FR-3.1 – FR-3.3 60fps Stopwatch & Laps
        │   ├── AlarmsView.tsx       # FR-4.1 – FR-4.4 Alarms & Repeat Rules
        │   ├── SleepView.tsx        # FR-5.1 – FR-5.2 Wind-down & Night Mode scheduler
        │   └── AlarmRingModal.tsx   # FR-4.3 / FR-4.4 Full-screen Ringing & Snooze modal
        └── App.tsx

```

---

### Part 1: Backend (`backend/`)

#### 1. `backend/package.json`

```json
{
  "name": "chronos-clock-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.21.2"
  }
}
```

#### 2. `backend/server.js`

```javascript
import express from "express";
import cors from "cors";
import crypto from "crypto";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Seeded Persistent Store (Swap with PostgreSQL/SQLite in production)
let presets = [
  { id: "pre-1", label: "5 Minute Tea Brew", durationSeconds: 300 },
  { id: "pre-2", label: "25 Minute Pomodoro", durationSeconds: 1500 },
  { id: "pre-3", label: "45 Minute Deep Work", durationSeconds: 2700 },
];

let alarms = [
  {
    id: "alm-1",
    label: "Morning Workout",
    hour24: 6,
    minute: 30,
    repeatMode: "Weekdays", // 'Once' | 'Daily' | 'Weekdays' | 'Weekends' | 'Custom'
    customDays: [1, 2, 3, 4, 5], // 0=Sun ... 6=Sat
    snoozeMinutes: 9,
    enabled: true,
  },
  {
    id: "alm-2",
    label: "Weekend Long Run",
    hour24: 7,
    minute: 15,
    repeatMode: "Weekends",
    customDays: [0, 6],
    snoozeMinutes: 9,
    enabled: false,
  },
];

let sleepConfig = {
  enabled: true,
  sleepStart: "22:30", // HH:mm 24h
  wakeTime: "06:30",
  muteNotifications: true,
};

// Bootstrap initial state
app.get("/api/clock/state", (_req, res) => {
  res.json({
    serverTimestamp: Date.now(),
    presets,
    alarms,
    sleepConfig,
  });
});

// --- PRESET TIMERS (FR-2.2) ---
app.post("/api/presets", (req, res) => {
  const { label, durationSeconds } = req.body;
  if (!label?.trim() || Number(durationSeconds) <= 0) {
    return res
      .status(400)
      .json({ message: "Valid label and positive duration required." });
  }
  const created = {
    id: crypto.randomUUID(),
    label: label.trim(),
    durationSeconds: Number(durationSeconds),
  };
  presets.push(created);
  res.status(201).json(created);
});

app.delete("/api/presets/:id", (req, res) => {
  presets = presets.filter((p) => p.id !== req.params.id);
  res.json({ id: req.params.id });
});

// --- ALARMS (FR-4.1 - FR-4.4) ---
app.post("/api/alarms", (req, res) => {
  const { label, hour24, minute, repeatMode, customDays, snoozeMinutes } =
    req.body;
  const alarm = {
    id: crypto.randomUUID(),
    label: (label || "Alarm").trim(),
    hour24: Number(hour24),
    minute: Number(minute),
    repeatMode: repeatMode || "Daily",
    customDays: Array.isArray(customDays) ? customDays : [0, 1, 2, 3, 4, 5, 6],
    snoozeMinutes: Number(snoozeMinutes) || 9,
    enabled: true,
  };
  alarms.push(alarm);
  res.status(201).json(alarm);
});

app.put("/api/alarms/:id", (req, res) => {
  const idx = alarms.findIndex((a) => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: "Alarm not found" });
  alarms[idx] = { ...alarms[idx], ...req.body, id: req.params.id };
  res.json(alarms[idx]);
});

app.delete("/api/alarms/:id", (req, res) => {
  alarms = alarms.filter((a) => a.id !== req.params.id);
  res.json({ id: req.params.id });
});

// --- SLEEP & WIND-DOWN SCHEDULE (FR-5.1) ---
app.put("/api/sleep", (req, res) => {
  sleepConfig = { ...sleepConfig, ...req.body };
  res.json(sleepConfig);
});

app.listen(PORT, () =>
  console.log(`Chronos Clock API running on http://localhost:${PORT}`),
);
```

---

### Part 2: Frontend (`frontend/`)

#### 1. `frontend/package.json`

```json
{
  "name": "chronos-clock-frontend",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build"
  },
  "dependencies": {
    "@reduxjs/toolkit": "^2.16.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-redux": "^9.2.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.7.2",
    "vite": "^6.0.0"
  }
}
```

#### 2. TypeScript Interfaces (`src/types/index.ts`)

```typescript
export type RepeatMode = "Once" | "Daily" | "Weekdays" | "Weekends" | "Custom";

export interface TimerPreset {
  id: string;
  label: string;
  durationSeconds: number;
}

export interface AlarmItem {
  id: string;
  label: string;
  hour24: number;
  minute: number;
  repeatMode: RepeatMode;
  customDays: number[]; // 0 = Sun ... 6 = Sat
  snoozeMinutes: number;
  enabled: boolean;
}

export interface SleepConfig {
  enabled: boolean;
  sleepStart: string; // "HH:mm"
  wakeTime: string; // "HH:mm"
  muteNotifications: boolean;
}

export interface LapRecord {
  lapNumber: number;
  splitMs: number;
  totalMs: number;
}
```

#### 3. Web Audio Synthesizer (`src/utils/soundEngine.ts` — FR-2.5 & FR-4.3)

```typescript
class SoundEngine {
  private ctx: AudioContext | null = null;
  private alarmInterval: number | null = null;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Plays a crisp 3-note chime when countdown reaches 00:00:00
  playTimerChime(): void {
    const ctx = this.ensureContext();
    const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;

      const start = ctx.currentTime + idx * 0.16;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.25, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.46);
    });
  }

  // Starts repeating wake-up alarm pulse until Dismissed or Snoozed
  startAlarmLoop(): void {
    this.stopAlarmLoop();
    const pulse = () => {
      const ctx = this.ensureContext();
      [880, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;

        const start = ctx.currentTime + idx * 0.15;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.35, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.26);
      });
    };

    pulse();
    this.alarmInterval = window.setInterval(pulse, 1200);
  }

  stopAlarmLoop(): void {
    if (this.alarmInterval !== null) {
      clearInterval(this.alarmInterval);
      this.alarmInterval = null;
    }
  }
}

export const soundEngine = new SoundEngine();
```

#### 4. Redux Slice & Store (`src/store/clockSlice.ts` & `src/store/store.ts`)

```typescript
// src/store/clockSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { TimerPreset, AlarmItem, SleepConfig } from "../types";

const API = "http://localhost:5000/api";
const STORAGE_KEY = "chronos_persisted_state_v1";

interface ClockState {
  is24Hour: boolean;
  presets: TimerPreset[];
  alarms: AlarmItem[];
  sleepConfig: SleepConfig;
  ringingAlarm: { alarm: AlarmItem; triggeredKey: string } | null;
  snoozedTarget: { alarm: AlarmItem; triggerAtMs: number } | null;
  lastTriggeredMinuteKey: string | null;
}

const loadFallback = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch {
    return null;
  }
};

const saved = loadFallback();

const initialState: ClockState = {
  is24Hour: saved?.is24Hour ?? false,
  presets: saved?.presets ?? [
    { id: "pre-1", label: "5 Minute Tea Brew", durationSeconds: 300 },
    { id: "pre-2", label: "25 Minute Pomodoro", durationSeconds: 1500 },
  ],
  alarms: saved?.alarms ?? [],
  sleepConfig: saved?.sleepConfig ?? {
    enabled: true,
    sleepStart: "22:30",
    wakeTime: "06:30",
    muteNotifications: true,
  },
  ringingAlarm: null,
  snoozedTarget: null,
  lastTriggeredMinuteKey: null,
};

const persist = (state: ClockState) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      is24Hour: state.is24Hour,
      presets: state.presets,
      alarms: state.alarms,
      sleepConfig: state.sleepConfig,
    }),
  );
};

export const fetchClockState = createAsyncThunk(
  "clock/fetchState",
  async () => {
    const res = await fetch(`${API}/clock/state`);
    if (!res.ok) throw new Error();
    return res.json();
  },
);

export const createPreset = createAsyncThunk(
  "clock/createPreset",
  async (payload: { label: string; durationSeconds: number }) => {
    const res = await fetch(`${API}/presets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return (await res.json()) as TimerPreset;
  },
);

export const deletePreset = createAsyncThunk(
  "clock/deletePreset",
  async (id: string) => {
    await fetch(`${API}/presets/${id}`, { method: "DELETE" });
    return id;
  },
);

export const createAlarm = createAsyncThunk(
  "clock/createAlarm",
  async (payload: Omit<AlarmItem, "id" | "enabled">) => {
    const res = await fetch(`${API}/alarms`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return (await res.json()) as AlarmItem;
  },
);

export const updateAlarm = createAsyncThunk(
  "clock/updateAlarm",
  async ({ id, updates }: { id: string; updates: Partial<AlarmItem> }) => {
    const res = await fetch(`${API}/alarms/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    return (await res.json()) as AlarmItem;
  },
);

export const deleteAlarm = createAsyncThunk(
  "clock/deleteAlarm",
  async (id: string) => {
    await fetch(`${API}/alarms/${id}`, { method: "DELETE" });
    return id;
  },
);

export const updateSleepConfig = createAsyncThunk(
  "clock/updateSleep",
  async (updates: Partial<SleepConfig>) => {
    const res = await fetch(`${API}/sleep`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    return (await res.json()) as SleepConfig;
  },
);

const clockSlice = createSlice({
  name: "clock",
  initialState,
  reducers: {
    toggle24Hour: (state) => {
      state.is24Hour = !state.is24Hour;
      persist(state);
    },
    triggerAlarmRing: (
      state,
      action: PayloadAction<{ alarm: AlarmItem; triggeredKey: string }>,
    ) => {
      state.ringingAlarm = action.payload;
      state.lastTriggeredMinuteKey = action.payload.triggeredKey;
      state.snoozedTarget = null;
    },
    snoozeRingingAlarm: (state) => {
      if (!state.ringingAlarm) return;
      const { alarm } = state.ringingAlarm;
      state.snoozedTarget = {
        alarm,
        triggerAtMs: Date.now() + alarm.snoozeMinutes * 60 * 1000,
      };
      state.ringingAlarm = null;
    },
    dismissRingingAlarm: (state) => {
      state.ringingAlarm = null;
      state.snoozedTarget = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClockState.fulfilled, (state, action) => {
        state.presets = action.payload.presets;
        state.alarms = action.payload.alarms;
        state.sleepConfig = action.payload.sleepConfig;
        persist(state);
      })
      .addCase(createPreset.fulfilled, (state, action) => {
        state.presets.push(action.payload);
        persist(state);
      })
      .addCase(deletePreset.fulfilled, (state, action) => {
        state.presets = state.presets.filter((p) => p.id !== action.payload);
        persist(state);
      })
      .addCase(createAlarm.fulfilled, (state, action) => {
        state.alarms.push(action.payload);
        persist(state);
      })
      .addCase(updateAlarm.fulfilled, (state, action) => {
        const idx = state.alarms.findIndex((a) => a.id === action.payload.id);
        if (idx !== -1) state.alarms[idx] = action.payload;
        persist(state);
      })
      .addCase(deleteAlarm.fulfilled, (state, action) => {
        state.alarms = state.alarms.filter((a) => a.id !== action.payload);
        persist(state);
      })
      .addCase(updateSleepConfig.fulfilled, (state, action) => {
        state.sleepConfig = action.payload;
        persist(state);
      });
  },
});

export const {
  toggle24Hour,
  triggerAlarmRing,
  snoozeRingingAlarm,
  dismissRingingAlarm,
} = clockSlice.actions;

export default clockSlice.reducer;
```

```typescript
// src/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import clockReducer from "./clockSlice";

export const store = configureStore({
  reducer: { clock: clockReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

---

#### 5. Feature Views (`src/components/`)

##### A. Drift-Synchronized Digital Clock (`src/components/DigitalClockView.tsx` — FR-1.1 & FR-1.2)

```js
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { toggle24Hour } from '../store/clockSlice';

export const DigitalClockView: React.FC<{ isNightMode: boolean }> = ({ isNightMode }) => {
  const dispatch = useDispatch<AppDispatch>();
  const is24Hour = useSelector((state: RootState) => state.clock.is24Hour);
  const [now, setNow] = useState(() => new Date());

  // Aligns tick precisely to the device's hardware second boundary (NFR-1.1)
  useEffect(() => {
    let timeoutId: number;
    const scheduleNextTick = () => {
      const current = new Date();
      setNow(current);
      const msUntilNextSecond = 1000 - current.getMilliseconds();
      timeoutId = window.setTimeout(scheduleNextTick, msUntilNextSecond);
    };
    scheduleNextTick();
    return () => clearTimeout(timeoutId);
  }, []);

  const hours24 = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  const displayHours = is24Hour
    ? String(hours24).padStart(2, '0')
    : String(hours24 % 12 || 12).padStart(2, '0');

  const dateLabel = now.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <section
      aria-label="Digital Clock Display"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.5rem 1rem',
        textAlign: 'center',
        gap: '1rem',
      }}
    >
      <div style={{ fontSize: '0.9rem', letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.75 }}>
        {dateLabel}
      </div>

      <div
        style={{
          fontSize: 'clamp(3.2rem, 11vw, 6.5rem)',
          fontWeight: 700,
          fontVariantNumeric: 'tabular-nums',
          letterSpacing: '-0.03em',
          lineHeight: 1,
          color: isNightMode ? '#fb923c' : 'inherit',
        }}
      >
        {displayHours}:{minutes}
        <span style={{ fontSize: '0.45em', opacity: 0.75, marginLeft: '0.15em' }}>{seconds}</span>
        {!is24Hour && (
          <span style={{ fontSize: '0.28em', fontWeight: 600, marginLeft: '0.35em', verticalAlign: 'super' }}>
            {ampm}
          </span>
        )}
      </div>

      <button
        onClick={() => dispatch(toggle24Hour())}
        style={{
          minHeight: '48px',
          minWidth: '160px',
          padding: '0.65rem 1.25rem',
          borderRadius: '999px',
          border: '1px solid currentColor',
          background: 'transparent',
          color: 'inherit',
          fontWeight: 600,
          cursor: 'pointer',
          marginTop: '0.5rem',
        }}
      >
        Switch to {is24Hour ? '12-Hour (AM/PM)' : '24-Hour'} Format
      </button>
    </section>
  );
};

```

##### B. Countdown & Custom Presets (`src/components/TimerView.tsx` — FR-2.1 to FR-2.5)

```js
import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { createPreset, deletePreset } from '../store/clockSlice';
import { soundEngine } from '../utils/soundEngine';

const formatHMS = (totalMs: number) => {
  const totalSec = Math.max(0, Math.ceil(totalMs / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const TimerView: React.FC<{ suppressAlerts: boolean }> = ({ suppressAlerts }) => {
  const dispatch = useDispatch<AppDispatch>();
  const presets = useSelector((state: RootState) => state.clock.presets);

  // Manual duration inputs
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [presetLabel, setPresetLabel] = useState('');

  // Drift-free countdown state
  const [initialDurationMs, setInitialDurationMs] = useState(300_000);
  const [remainingMs, setRemainingMs] = useState(300_000);
  const [isRunning, setIsRunning] = useState(false);
  const [completedBanner, setCompletedBanner] = useState(false);
  const endTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) return;
    endTimeRef.current = Date.now() + remainingMs;

    let rafId: number;
    const tick = () => {
      if (!endTimeRef.current) return;
      const left = endTimeRef.current - Date.now();
      if (left <= 0) {
        setRemainingMs(0);
        setIsRunning(false);
        setCompletedBanner(true);
        if (!suppressAlerts) {
          soundEngine.playTimerChime();
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Timer Finished', { body: 'Your countdown reached 00:00:00.' });
          }
        }
        return;
      }
      setRemainingMs(left);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isRunning, suppressAlerts]);

  const applyDurationSeconds = (totalSec: number, autoStart = false) => {
    const ms = Math.max(1, totalSec) * 1000;
    setIsRunning(false);
    setCompletedBanner(false);
    setInitialDurationMs(ms);
    setRemainingMs(ms);
    if (autoStart) {
      setTimeout(() => setIsRunning(true), 10);
    }
  };

  const handleSetManual = (e: React.FormEvent) => {
    e.preventDefault();
    const totalSec = hours * 3600 + minutes * 60 + seconds;
    if (totalSec > 0) applyDurationSeconds(totalSec, false);
  };

  const handleSavePreset = () => {
    const totalSec = hours * 3600 + minutes * 60 + seconds;
    if (!presetLabel.trim() || totalSec <= 0) return;
    dispatch(createPreset({ label: presetLabel.trim(), durationSeconds: totalSec }));
    setPresetLabel('');
  };

  const btnStyle: React.CSSProperties = {
    minHeight: '48px',
    minWidth: '96px',
    padding: '0.6rem 1.1rem',
    borderRadius: '10px',
    border: 'none',
    fontWeight: 600,
    cursor: 'pointer',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {completedBanner && (
        <div
          role="alert"
          style={{
            backgroundColor: '#dc2626',
            color: '#fff',
            padding: '1rem',
            borderRadius: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontWeight: 700,
          }}
        >
          <span>⏰ Countdown Complete (00:00:00)!</span>
          <button
            onClick={() => setCompletedBanner(false)}
            style={{ minHeight: '48px', minWidth: '48px', background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', borderRadius: '8px', cursor: 'pointer' }}
          >
            OK
          </button>
        </div>
      )}

      {/* Active Countdown Display */}
      <div style={{ textAlign: 'center', padding: '1.5rem', borderRadius: '14px', border: '1px solid rgba(148,163,184,0.25)' }}>
        <div style={{ fontSize: 'clamp(2.8rem, 9vw, 5rem)', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
          {formatHMS(remainingMs)}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
          {!isRunning ? (
            <button
              onClick={() => {
                if (remainingMs <= 0) setRemainingMs(initialDurationMs);
                setCompletedBanner(false);
                setIsRunning(true);
              }}
              style={{ ...btnStyle, backgroundColor: '#2563eb', color: '#fff' }}
            >
              {remainingMs < initialDurationMs && remainingMs > 0 ? 'Resume' : 'Start'}
            </button>
          ) : (
            <button onClick={() => setIsRunning(false)} style={{ ...btnStyle, backgroundColor: '#f59e0b', color: '#0f172a' }}>
              Pause
            </button>
          )}

          <button
            onClick={() => {
              setIsRunning(false);
              setCompletedBanner(false);
              setRemainingMs(initialDurationMs);
            }}
            style={{ ...btnStyle, backgroundColor: 'rgba(148,163,184,0.2)', color: 'inherit' }}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Manual H:M:S Configuration + Save Custom Preset */}
      <form
        onSubmit={handleSetManual}
        style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', padding: '1.25rem', borderRadius: '12px', border: '1px solid rgba(148,163,184,0.25)' }}
      >
        <strong style={{ fontSize: '0.95rem' }}>Set Custom Duration (Hours : Minutes : Seconds)</strong>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <input type="number" min={0} max={23} aria-label="Hours" value={hours} onChange={(e) => setHours(Number(e.target.value))} style={{ width: '75px', minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }} />
          <span>h</span>
          <input type="number" min={0} max={59} aria-label="Minutes" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} style={{ width: '75px', minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }} />
          <span>m</span>
          <input type="number" min={0} max={59} aria-label="Seconds" value={seconds} onChange={(e) => setSeconds(Number(e.target.value))} style={{ width: '75px', minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }} />
          <span>s</span>
          <button type="submit" style={{ ...btnStyle, backgroundColor: '#0f172a', color: '#fff' }}>
            Load Timer
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <input
            placeholder="Preset label (e.g., 25 Minute Pomodoro)"
            value={presetLabel}
            onChange={(e) => setPresetLabel(e.target.value)}
            style={{ flex: 1, minWidth: '200px', minHeight: '48px', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #94a3b8' }}
          />
          <button type="button" onClick={handleSavePreset} style={{ ...btnStyle, backgroundColor: '#16a34a', color: '#fff' }}>
            + Save Preset
          </button>
        </div>
      </form>

      {/* Saved Presets List */}
      <div>
        <h3 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>Saved Preset Timers</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '0.75rem' }}>
          {presets.map((preset) => (
            <div
              key={preset.id}
              style={{
                padding: '0.9rem',
                borderRadius: '10px',
                border: '1px solid rgba(148,163,184,0.25)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{preset.label}</div>
                <div style={{ fontSize: '0.82rem', opacity: 0.75 }}>{formatHMS(preset.durationSeconds * 1000)}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button
                  onClick={() => applyDurationSeconds(preset.durationSeconds, true)}
                  aria-label={`Start ${preset.label}`}
                  style={{ minHeight: '48px', minWidth: '48px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
                >
                  ▶
                </button>
                <button
                  onClick={() => dispatch(deletePreset(preset.id))}
                  aria-label={`Delete ${preset.label}`}
                  style={{ minHeight: '48px', minWidth: '48px', borderRadius: '8px', border: '1px solid rgba(148,163,184,0.4)', background: 'transparent', color: 'inherit', cursor: 'pointer' }}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

```

##### C. 60 FPS Stopwatch & Laps (`src/components/StopwatchView.tsx` — FR-3.1 to FR-3.3 & NFR-1.2)

```js
import React, { useState, useEffect, useRef } from 'react';
import { LapRecord } from '../types';

const formatStopwatch = (ms: number) => {
  const totalHundredths = Math.floor(ms / 10);
  const hundredths = totalHundredths % 100;
  const totalSeconds = Math.floor(totalHundredths / 100);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(hundredths).padStart(2, '0')}`;
};

export const StopwatchView: React.FC = () => {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<LapRecord[]>([]);

  const startPerfRef = useRef<number | null>(null);
  const accumulatedRef = useRef<number>(0);

  // 60 FPS monotonic clock loop via requestAnimationFrame + performance.now()
  useEffect(() => {
    if (!isRunning) return;
    startPerfRef.current = performance.now();

    let rafId: number;
    const frame = (nowPerf: number) => {
      if (startPerfRef.current !== null) {
        setElapsedMs(accumulatedRef.current + (nowPerf - startPerfRef.current));
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      if (startPerfRef.current !== null) {
        accumulatedRef.current += performance.now() - startPerfRef.current;
        startPerfRef.current = null;
      }
    };
  }, [isRunning]);

  const handleRecordLap = () => {
    const previousTotal = laps.length > 0 ? laps[0].totalMs : 0;
    const newLap: LapRecord = {
      lapNumber: laps.length + 1,
      totalMs: elapsedMs,
      splitMs: elapsedMs - previousTotal,
    };
    setLaps((prev) => [newLap, ...prev]);
  };

  const handleReset = () => {
    setIsRunning(false);
    accumulatedRef.current = 0;
    startPerfRef.current = null;
    setElapsedMs(0);
    setLaps([]);
  };

  const btnStyle: React.CSSProperties = {
    minHeight: '48px',
    minWidth: '104px',
    padding: '0.65rem 1.2rem',
    borderRadius: '10px',
    border: 'none',
    fontWeight: 600,
    cursor: 'pointer',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ textAlign: 'center', padding: '1.75rem 1rem', borderRadius: '14px', border: '1px solid rgba(148,163,184,0.25)' }}>
        <div style={{ fontSize: 'clamp(2.8rem, 10vw, 5.2rem)', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
          {formatStopwatch(elapsedMs)}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setIsRunning((r) => !r)}
            style={{ ...btnStyle, backgroundColor: isRunning ? '#f59e0b' : '#2563eb', color: isRunning ? '#0f172a' : '#fff' }}
          >
            {isRunning ? 'Pause' : elapsedMs > 0 ? 'Resume' : 'Start'}
          </button>

          <button
            disabled={!isRunning}
            onClick={handleRecordLap}
            style={{ ...btnStyle, backgroundColor: '#16a34a', color: '#fff', opacity: isRunning ? 1 : 0.45 }}
          >
            Lap
          </button>

          <button
            onClick={handleReset}
            style={{ ...btnStyle, backgroundColor: 'rgba(148,163,184,0.2)', color: 'inherit' }}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Scrollable Lap Splits List (FR-3.3) */}
      <div style={{ maxHeight: '280px', overflowY: 'auto', borderRadius: '12px', border: '1px solid rgba(148,163,184,0.25)' }}>
        {laps.length === 0 ? (
          <p style={{ padding: '1.25rem', textAlign: 'center', opacity: 0.7, margin: 0 }}>
            Start the stopwatch and tap Lap to log split times.
          </p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontVariantNumeric: 'tabular-nums' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(148,163,184,0.25)', fontSize: '0.82rem', opacity: 0.75 }}>
                <th style={{ padding: '0.75rem' }}>Lap</th>
                <th style={{ padding: '0.75rem' }}>Split Time</th>
                <th style={{ padding: '0.75rem' }}>Cumulative Total</th>
              </tr>
            </thead>
            <tbody>
              {laps.map((lap) => (
                <tr key={lap.lapNumber} style={{ borderBottom: '1px solid rgba(148,163,184,0.15)' }}>
                  <td style={{ padding: '0.75rem', fontWeight: 700 }}>#{lap.lapNumber}</td>
                  <td style={{ padding: '0.75rem' }}>+{formatStopwatch(lap.splitMs)}</td>
                  <td style={{ padding: '0.75rem' }}>{formatStopwatch(lap.totalMs)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

```

##### D. Alarms & Repeat Rules (`src/components/AlarmsView.tsx` — FR-4.1 to FR-4.4)

```js
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { createAlarm, updateAlarm, deleteAlarm } from '../store/clockSlice';
import { RepeatMode } from '../types';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const AlarmsView: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { alarms, is24Hour } = useSelector((state: RootState) => state.clock);

  const [label, setLabel] = useState('Morning Alarm');
  const [hourInput, setHourInput] = useState(7);
  const [minuteInput, setMinuteInput] = useState(0);
  const [ampm, setAmpm] = useState<'AM' | 'PM'>('AM');
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('Daily');
  const [customDays, setCustomDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [snoozeMinutes, setSnoozeMinutes] = useState(9);

  const handleAddAlarm = (e: React.FormEvent) => {
    e.preventDefault();
    let hour24 = hourInput;
    if (!is24Hour) {
      hour24 = ampm === 'PM' ? (hourInput % 12) + 12 : hourInput % 12;
    }

    const resolvedDays =
      repeatMode === 'Daily'
        ? [0, 1, 2, 3, 4, 5, 6]
        : repeatMode === 'Weekdays'
        ? [1, 2, 3, 4, 5]
        : repeatMode === 'Weekends'
        ? [0, 6]
        : customDays;

    dispatch(
      createAlarm({
        label,
        hour24,
        minute: minuteInput,
        repeatMode,
        customDays: resolvedDays,
        snoozeMinutes,
      })
    );
  };

  const toggleCustomDay = (dayIdx: number) => {
    setCustomDays((prev) =>
      prev.includes(dayIdx) ? prev.filter((d) => d !== dayIdx) : [...prev, dayIdx].sort()
    );
  };

  const formatAlarmTime = (h24: number, m: number) => {
    const mm = String(m).padStart(2, '0');
    if (is24Hour) return `${String(h24).padStart(2, '0')}:${mm}`;
    const suffix = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 || 12;
    return `${String(h12).padStart(2, '0')}:${mm} ${suffix}`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <form
        onSubmit={handleAddAlarm}
        style={{ padding: '1.25rem', borderRadius: '12px', border: '1px solid rgba(148,163,184,0.25)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
      >
        <strong>Create Wake-Up Alarm</strong>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            type="number"
            min={is24Hour ? 0 : 1}
            max={is24Hour ? 23 : 12}
            value={hourInput}
            onChange={(e) => setHourInput(Number(e.target.value))}
            aria-label="Alarm Hour"
            style={{ width: '75px', minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }}
          />
          <span>:</span>
          <input
            type="number"
            min={0}
            max={59}
            value={minuteInput}
            onChange={(e) => setMinuteInput(Number(e.target.value))}
            aria-label="Alarm Minute"
            style={{ width: '75px', minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }}
          />
          {!is24Hour && (
            <select
              value={ampm}
              onChange={(e) => setAmpm(e.target.value as 'AM' | 'PM')}
              aria-label="AM or PM"
              style={{ minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }}
            >
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          )}

          <input
            placeholder="Alarm Label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            style={{ flex: 1, minWidth: '160px', minHeight: '48px', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #94a3b8' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <select
            value={repeatMode}
            onChange={(e) => setRepeatMode(e.target.value as RepeatMode)}
            aria-label="Repeat Schedule"
            style={{ minHeight: '48px', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #94a3b8' }}
          >
            <option value="Daily">Daily</option>
            <option value="Weekdays">Weekdays Only (Mon–Fri)</option>
            <option value="Weekends">Weekends Only (Sat–Sun)</option>
            <option value="Custom">Custom Days</option>
            <option value="Once">Once</option>
          </select>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
            Snooze (min):
            <input
              type="number"
              min={1}
              max={30}
              value={snoozeMinutes}
              onChange={(e) => setSnoozeMinutes(Number(e.target.value))}
              style={{ width: '65px', minHeight: '48px', padding: '0.4rem', borderRadius: '8px', border: '1px solid #94a3b8' }}
            />
          </label>

          <button
            type="submit"
            style={{ minHeight: '48px', padding: '0.6rem 1.25rem', borderRadius: '10px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
          >
            + Save Alarm
          </button>
        </div>

        {repeatMode === 'Custom' && (
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {DAY_NAMES.map((d, idx) => (
              <button
                key={d}
                type="button"
                onClick={() => toggleCustomDay(idx)}
                style={{
                  minHeight: '48px',
                  minWidth: '48px',
                  borderRadius: '999px',
                  border: '1px solid #94a3b8',
                  backgroundColor: customDays.includes(idx) ? '#2563eb' : 'transparent',
                  color: customDays.includes(idx) ? '#fff' : 'inherit',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {d}
              </button>
            ))}
          </div>
        )}
      </form>

      {/* Saved Alarms List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {alarms.map((alarm) => (
          <div
            key={alarm.id}
            style={{
              padding: '1rem 1.25rem',
              borderRadius: '12px',
              border: '1px solid rgba(148,163,184,0.25)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
              opacity: alarm.enabled ? 1 : 0.6,
            }}
          >
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                {formatAlarmTime(alarm.hour24, alarm.minute)}
              </div>
              <div style={{ fontSize: '0.85rem', opacity: 0.8 }}>
                {alarm.label} • <strong>{alarm.repeatMode}</strong>
                {alarm.repeatMode === 'Custom' && ` (${alarm.customDays.map((d) => DAY_NAMES[d]).join(', ')})`}
                {' '}• Snooze: {alarm.snoozeMinutes}m
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <button
                onClick={() => dispatch(updateAlarm({ id: alarm.id, updates: { enabled: !alarm.enabled } }))}
                style={{
                  minHeight: '48px',
                  minWidth: '84px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: alarm.enabled ? '#16a34a' : '#64748b',
                  color: '#fff',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {alarm.enabled ? 'ON' : 'OFF'}
              </button>
              <button
                onClick={() => dispatch(deleteAlarm(alarm.id))}
                aria-label={`Delete ${alarm.label}`}
                style={{ minHeight: '48px', minWidth: '48px', borderRadius: '10px', border: '1px solid rgba(148,163,184,0.4)', background: 'transparent', color: 'inherit', cursor: 'pointer' }}
              >
                🗑
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

```

##### E. Sleep Wind-Down & Ringing Modal (`src/components/SleepView.tsx` & `src/components/AlarmRingModal.tsx`)

```js
// src/components/SleepView.tsx (FR-5.1 & FR-5.2)
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { updateSleepConfig } from '../store/clockSlice';

export const SleepView: React.FC<{ isNightModeActive: boolean }> = ({ isNightModeActive }) => {
  const dispatch = useDispatch<AppDispatch>();
  const sleepConfig = useSelector((state: RootState) => state.clock.sleepConfig);

  return (
    <section
      aria-label="Sleep and Wind-Down Automation"
      style={{ padding: '1.5rem', borderRadius: '14px', border: '1px solid rgba(148,163,184,0.25)', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h3 style={{ margin: 0 }}>Sleep & Wind-Down Automation</h3>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', opacity: 0.75 }}>
            Automatically activates low-brightness Night Mode and mutes non-essential timer alerts during your sleep window.
          </p>
        </div>

        <button
          onClick={() => dispatch(updateSleepConfig({ enabled: !sleepConfig.enabled }))}
          style={{
            minHeight: '48px',
            minWidth: '110px',
            borderRadius: '999px',
            border: 'none',
            backgroundColor: sleepConfig.enabled ? '#2563eb' : '#64748b',
            color: '#fff',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {sleepConfig.enabled ? 'Schedule ON' : 'Schedule OFF'}
        </button>
      </div>

      {isNightModeActive && (
        <div style={{ padding: '0.75rem 1rem', borderRadius: '8px', backgroundColor: 'rgba(251, 146, 60, 0.15)', color: '#fb923c', fontSize: '0.875rem', fontWeight: 600 }}>
          🌙 Wind-Down Night Mode is currently active.
        </div>
      )}

      <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.85rem', fontWeight: 600 }}>
          Sleep Starts
          <input
            type="time"
            value={sleepConfig.sleepStart}
            onChange={(e) => dispatch(updateSleepConfig({ sleepStart: e.target.value }))}
            style={{ minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.85rem', fontWeight: 600 }}>
          Wind-Down Ends (Wake)
          <input
            type="time"
            value={sleepConfig.wakeTime}
            onChange={(e) => dispatch(updateSleepConfig({ wakeTime: e.target.value }))}
            style={{ minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }}
          />
        </label>
      </div>

      <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minHeight: '48px', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={sleepConfig.muteNotifications}
          onChange={(e) => dispatch(updateSleepConfig({ muteNotifications: e.target.checked }))}
          style={{ width: '20px', height: '20px' }}
        />
        <span>Mute non-essential timer chimes & alerts during wind-down (Wake-up alarms still ring)</span>
      </label>
    </section>
  );
};

```

```js
// src/components/AlarmRingModal.tsx (FR-4.3 & FR-4.4)
import React from 'react';
import { AlarmItem } from '../types';

interface Props {
  alarm: AlarmItem | null;
  onSnooze: () => void;
  onDismiss: () => void;
}

export const AlarmRingModal: React.FC<Props> = ({ alarm, onSnooze, onDismiss }) => {
  if (!alarm) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-label="Wake-Up Alarm Ringing"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.92)',
        color: '#fff',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
        padding: '1.5rem',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: '1rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fbbf24' }}>
        ⏰ Wake-Up Alarm
      </div>
      <div style={{ fontSize: '4rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
        {String(alarm.hour24).padStart(2, '0')}:{String(alarm.minute).padStart(2, '0')}
      </div>
      <h2 style={{ margin: 0, fontSize: '1.5rem' }}>{alarm.label}</h2>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '1rem' }}>
        <button
          onClick={onSnooze}
          style={{
            minHeight: '56px',
            minWidth: '160px',
            padding: '0.85rem 1.5rem',
            borderRadius: '999px',
            border: '2px solid #fbbf24',
            backgroundColor: 'transparent',
            color: '#fbbf24',
            fontSize: '1rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Snooze ({alarm.snoozeMinutes} min)
        </button>

        <button
          onClick={onDismiss}
          style={{
            minHeight: '56px',
            minWidth: '160px',
            padding: '0.85rem 1.5rem',
            borderRadius: '999px',
            border: 'none',
            backgroundColor: '#dc2626',
            color: '#fff',
            fontSize: '1rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Dismiss Alarm
        </button>
      </div>
    </div>
  );
};

```

---

#### 6. Main Scheduler & App Shell (`src/App.tsx`)

```js
import React, { useEffect, useState, useMemo } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, RootState, AppDispatch } from './store/store';
import {
  fetchClockState,
  triggerAlarmRing,
  snoozeRingingAlarm,
  dismissRingingAlarm,
  updateAlarm,
} from './store/clockSlice';
import { soundEngine } from './utils/soundEngine';
import { DigitalClockView } from './components/DigitalClockView';
import { TimerView } from './components/TimerView';
import { StopwatchView } from './components/StopwatchView';
import { AlarmsView } from './components/AlarmsView';
import { SleepView } from './components/SleepView';
import { AlarmRingModal } from './components/AlarmRingModal';

type Tab = 'clock' | 'timer' | 'stopwatch' | 'alarms' | 'sleep';

// Evaluates whether current HH:mm falls inside overnight or same-day sleep window (FR-5.2)
const isWithinSleepWindow = (now: Date, startStr: string, endStr: string): boolean => {
  const [sh, sm] = startStr.split(':').map(Number);
  const [eh, em] = endStr.split(':').map(Number);
  const currentMins = now.getHours() * 60 + now.getMinutes();
  const startMins = sh * 60 + sm;
  const endMins = eh * 60 + em;

  if (startMins <= endMins) {
    return currentMins >= startMins && currentMins < endMins;
  }
  // Overnight window (e.g., 22:30 -> 06:30)
  return currentMins >= startMins || currentMins < endMins;
};

const ChronosApp: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    alarms,
    sleepConfig,
    ringingAlarm,
    snoozedTarget,
    lastTriggeredMinuteKey,
  } = useSelector((state: RootState) => state.clock);

  const [activeTab, setActiveTab] = useState<Tab>('clock');
  const [minuteTick, setMinuteTick] = useState(() => new Date());

  useEffect(() => {
    dispatch(fetchClockState());
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, [dispatch]);

  // Background Alarm, Snooze & Sleep-Window Evaluator (checks every 1s)
  useEffect(() => {
    const id = window.setInterval(() => {
      const now = new Date();
      setMinuteTick(now);

      // 1. Check active Snooze countdown (FR-4.4)
      if (snoozedTarget && Date.now() >= snoozedTarget.triggerAtMs && !ringingAlarm) {
        soundEngine.startAlarmLoop();
        dispatch(
          triggerAlarmRing({
            alarm: snoozedTarget.alarm,
            triggeredKey: `${snoozedTarget.alarm.id}-snooze-${now.getMinutes()}`,
          })
        );
        return;
      }

      // 2. Check scheduled Alarms at exact minute match (FR-4.3)
      if (now.getSeconds() === 0 && !ringingAlarm) {
        const dayOfWeek = now.getDay();
        const h = now.getHours();
        const m = now.getMinutes();
        const minuteKey = `${now.toDateString()}-${h}:${m}`;

        if (lastTriggeredMinuteKey === minuteKey) return;

        const match = alarms.find(
          (a) =>
            a.enabled &&
            a.hour24 === h &&
            a.minute === m &&
            a.customDays.includes(dayOfWeek)
        );

        if (match) {
          soundEngine.startAlarmLoop();
          dispatch(triggerAlarmRing({ alarm: match, triggeredKey: minuteKey }));
          if (match.repeatMode === 'Once') {
            dispatch(updateAlarm({ id: match.id, updates: { enabled: false } }));
          }
        }
      }
    }, 1000);

    return () => clearInterval(id);
  }, [alarms, ringingAlarm, snoozedTarget, lastTriggeredMinuteKey, dispatch]);

  const isNightMode = useMemo(() => {
    if (!sleepConfig.enabled) return false;
    return isWithinSleepWindow(minuteTick, sleepConfig.sleepStart, sleepConfig.wakeTime);
  }, [sleepConfig, minuteTick]);

  const suppressNonEssential = isNightMode && sleepConfig.muteNotifications;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'clock', label: 'Clock' },
    { id: 'alarms', label: 'Alarms' },
    { id: 'timer', label: 'Timer' },
    { id: 'stopwatch', label: 'Stopwatch' },
    { id: 'sleep', label: 'Sleep' },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: isNightMode ? '#09090b' : '#f8fafc',
        color: isNightMode ? '#e4e4e7' : '#0f172a',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        transition: 'background-color 0.4s ease, color 0.4s ease',
      }}
    >
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '1rem' }}>
        {/* Header & Navigation (48dp minimum touch targets per NFR-3.2) */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <strong style={{ fontSize: '1.25rem' }}>Chronos</strong>
            {isNightMode && (
              <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '999px', backgroundColor: '#27272a', color: '#fb923c' }}>
                Night Mode
              </span>
            )}
          </div>

          <nav aria-label="Clock tools" style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  minHeight: '48px',
                  minWidth: '72px',
                  padding: '0.5rem 0.95rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor:
                    activeTab === tab.id
                      ? isNightMode
                        ? '#ea580c'
                        : '#2563eb'
                      : 'rgba(148, 163, 184, 0.16)',
                  color: activeTab === tab.id ? '#fff' : 'inherit',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </header>

        {/* Active Tool Panel */}
        <main
          style={{
            backgroundColor: isNightMode ? '#121215' : '#ffffff',
            borderRadius: '16px',
            padding: '1.25rem',
            border: '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          {activeTab === 'clock' && <DigitalClockView isNightMode={isNightMode} />}
          {activeTab === 'alarms' && <AlarmsView />}
          {activeTab === 'timer' && <TimerView suppressAlerts={suppressNonEssential} />}
          {activeTab === 'stopwatch' && <StopwatchView />}
          {activeTab === 'sleep' && <SleepView isNightModeActive={isNightMode} />}
        </main>
      </div>

      {/* Ringing Alarm Modal (FR-4.3 & FR-4.4) */}
      <AlarmRingModal
        alarm={ringingAlarm?.alarm || null}
        onSnooze={() => {
          soundEngine.stopAlarmLoop();
          dispatch(snoozeRingingAlarm());
        }}
        onDismiss={() => {
          soundEngine.stopAlarmLoop();
          dispatch(dismissRingingAlarm());
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <ChronosApp />
    </Provider>
  );
}

```

---

### Quick Start

1. **Start Backend:** `cd backend && npm install && npm start`
2. **Start Frontend:** `cd frontend && npm install && npm run dev`

Here are both enhancements for the **Chronos Digital Clock & Time-Suite**:

1. **Service Worker + Web Push Background Alarm Notifications (NFR-2.2):** A VAPID-authenticated `web-push` Node.js background scheduler and a Service Worker (`public/sw.js`) with interactive **Snooze** and **Dismiss** notification action buttons that execute even when the app tab is closed or backgrounded.
2. **World Clock with Live Timezone Comparison:** Uses `Intl.DateTimeFormat` and `Intl.supportedValuesOf('timeZone')` to display live secondary clocks, relative hour/minute offsets (`+5h 30m`, `-9h 30m`), day-shift badges (`Today`, `Tomorrow`, `Yesterday`), and an interactive **Time-Travel Meeting Slider** to preview corresponding times across cities.

---

### Part 1: Service Worker & Web Push Background Alarm Notifications

#### 1. Backend VAPID Push Engine (`backend/`)

Install `web-push` in `backend/` and generate your VAPID key pair:

```bash
cd backend
npm install web-push
npx web-push generate-vapid-keys

```

Add the generated keys to `backend/.env` (`VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY`), then add the subscription registry and background alarm dispatcher to `backend/server.js`:

```javascript
// Add to backend/server.js
import webpush from "web-push";

const VAPID_PUBLIC_KEY =
  process.env.VAPID_PUBLIC_KEY || "YOUR_PUBLIC_VAPID_KEY";
const VAPID_PRIVATE_KEY =
  process.env.VAPID_PRIVATE_KEY || "YOUR_PRIVATE_VAPID_KEY";

webpush.setVapidDetails(
  "mailto:alerts@chronos-clock.local",
  VAPID_PUBLIC_KEY,
  VAPID_PRIVATE_KEY,
);

const pushSubscriptions = new Map(); // endpoint -> PushSubscription JSON

// Expose public VAPID key to frontend
app.get("/api/push/vapid-public-key", (_req, res) => {
  res.json({ publicKey: VAPID_PUBLIC_KEY });
});

// Save client PushSubscription
app.post("/api/push/subscribe", (req, res) => {
  const subscription = req.body;
  if (!subscription?.endpoint) {
    return res
      .status(400)
      .json({ message: "Invalid PushSubscription payload" });
  }
  pushSubscriptions.set(subscription.endpoint, subscription);
  res.status(201).json({ subscribed: true });
});

// Handle Snooze action triggered directly from a background Service Worker notification
app.post("/api/alarms/:id/snooze", (req, res) => {
  const alarm = alarms.find((a) => a.id === req.params.id);
  if (!alarm) return res.status(404).json({ message: "Alarm not found" });

  const delayMs = (alarm.snoozeMinutes || 9) * 60 * 1000;
  setTimeout(() => {
    broadcastPushNotification({
      title: `⏰ Snoozed Alarm: ${alarm.label}`,
      body: `Snooze finished (${alarm.snoozeMinutes} min). Time to wake up!`,
      alarmId: alarm.id,
      tag: `alarm-${alarm.id}`,
    });
  }, delayMs);

  res.json({ snoozedForMinutes: alarm.snoozeMinutes });
});

// Helper to dispatch encrypted Web Push payloads to all subscribed devices
async function broadcastPushNotification(payloadObj) {
  const payload = JSON.stringify(payloadObj);
  for (const [endpoint, sub] of pushSubscriptions.entries()) {
    try {
      await webpush.sendNotification(sub, payload, {
        TTL: 300,
        urgency: "high",
      });
    } catch (err) {
      // Prune expired or revoked browser subscriptions (404 / 410)
      if (err.statusCode === 404 || err.statusCode === 410) {
        pushSubscriptions.delete(endpoint);
      }
    }
  }
}

// Server-side 1-second background alarm evaluator (executes even if browser tab is closed)
let lastServerMinuteKey = "";
setInterval(() => {
  const now = new Date();
  if (now.getSeconds() !== 0) return;

  const h = now.getHours();
  const m = now.getMinutes();
  const day = now.getDay();
  const minuteKey = `${now.toDateString()}-${h}:${m}`;
  if (minuteKey === lastServerMinuteKey) return;
  lastServerMinuteKey = minuteKey;

  const dueAlarms = alarms.filter(
    (a) =>
      a.enabled &&
      a.hour24 === h &&
      a.minute === m &&
      a.customDays.includes(day),
  );

  for (const alarm of dueAlarms) {
    const timeLabel = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    broadcastPushNotification({
      title: `⏰ ${alarm.label}`,
      body: `Scheduled alarm for ${timeLabel}`,
      alarmId: alarm.id,
      tag: `alarm-${alarm.id}`,
    });

    if (alarm.repeatMode === "Once") {
      alarm.enabled = false;
    }
  }
}, 1000);
```

---

#### 2. Service Worker (`frontend/public/sw.js`)

Place at `frontend/public/sw.js` so Vite serves it at the root `/sw.js` scope. It displays persistent high-priority notifications with **Snooze** and **Dismiss** action buttons and focuses or opens the app when clicked.

```javascript
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Receive encrypted push payload from Node.js web-push server
self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || "⏰ Chronos Alarm";
  const options = {
    body: data.body || "Your scheduled alarm is ringing.",
    tag: data.tag || "chronos-alarm",
    renotify: true,
    requireInteraction: true, // Keeps notification visible until user interacts
    vibrate: [300, 150, 300, 150, 400],
    data: {
      alarmId: data.alarmId,
      url: "/",
    },
    actions: [
      { action: "snooze", title: "💤 Snooze" },
      { action: "dismiss", title: "✕ Dismiss" },
    ],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// Handle Snooze, Dismiss, or notification body click
self.addEventListener("notificationclick", (event) => {
  const { alarmId, url } = event.notification.data || {};
  event.notification.close();

  if (event.action === "snooze" && alarmId) {
    event.waitUntil(
      fetch(`/api/alarms/${alarmId}/snooze`, { method: "POST" }).catch(
        () => {},
      ),
    );
    return;
  }

  if (event.action === "dismiss") {
    return;
  }

  // Focus existing app window if open, otherwise open a new window
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clients) => {
        const existing = clients.find((c) =>
          c.url.includes(self.location.origin),
        );
        if (existing) return existing.focus();
        return self.clients.openWindow(url || "/");
      }),
  );
});
```

---

#### 3. Frontend Push Subscription Helper (`frontend/src/utils/pushManager.ts`)

Handles service worker registration, explicit user-gesture permission opt-in, and VAPID key conversion.

```typescript
const API = "http://localhost:5000/api";

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const output = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    output[i] = rawData.charCodeAt(i);
  }
  return output;
}

export async function registerBackgroundPush(): Promise<{
  ok: boolean;
  message: string;
}> {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    return { ok: false, message: "Web Push is not supported in this browser." };
  }

  // Explicit opt-in on user button click
  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    return { ok: false, message: "Notification permission was denied." };
  }

  const registration = await navigator.serviceWorker.register("/sw.js");
  await navigator.serviceWorker.ready;

  const keyRes = await fetch(`${API}/push/vapid-public-key`);
  const { publicKey } = await keyRes.json();

  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(publicKey),
  });

  await fetch(`${API}/push/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(subscription.toJSON()),
  });

  return {
    ok: true,
    message: "Background Service Worker alarm alerts enabled.",
  };
}
```

---

### Part 2: World Clock with Live Timezone Comparison (`frontend/src/components/WorldClockView.tsx`)

This component uses native `Intl.DateTimeFormat` and `Intl.supportedValuesOf('timeZone')` (with a safe fallback list), persists pinned cities to `localStorage`, calculates exact relative hour/minute offsets against your local clock, and includes a **Compare Hour Slider** (`-12h` to `+12h`) to preview meeting times across timezones.

```js
import React, { useState, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

const STORAGE_KEY = 'chronos_world_clocks_v1';

const DEFAULT_ZONES = [
  'Asia/Kolkata',
  'Europe/London',
  'America/New_York',
  'Asia/Tokyo',
  'Australia/Sydney',
];

// Computes exact offset difference in minutes between target IANA zone and local device timezone
function getOffsetDiffMinutes(date: Date, targetTimeZone: string): number {
  const localParts = new Intl.DateTimeFormat('en-US', {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const targetParts = new Intl.DateTimeFormat('en-US', {
    timeZone: targetTimeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const toUtcEpoch = (parts: Intl.DateTimeFormatPart[]) => {
    const get = (t: string) => Number(parts.find((p) => p.type === t)?.value || 0);
    return Date.UTC(get('year'), get('month') - 1, get('day'), get('hour') % 24, get('minute'));
  };

  return Math.round((toUtcEpoch(targetParts) - toUtcEpoch(localParts)) / 60000);
}

function formatRelativeOffset(diffMins: number): string {
  if (diffMins === 0) return 'Same as local time';
  const sign = diffMins > 0 ? '+' : '−';
  const abs = Math.abs(diffMins);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `${sign}${h}h${m > 0 ? ` ${m}m` : ''} vs local`;
}

export const WorldClockView: React.FC = () => {
  const is24Hour = useSelector((state: RootState) => state.clock.is24Hour);

  const [pinnedZones, setPinnedZones] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return Array.isArray(saved) && saved.length ? saved : DEFAULT_ZONES;
    } catch {
      return DEFAULT_ZONES;
    }
  });

  const [selectedZone, setSelectedZone] = useState('America/Los_Angeles');
  const [hourOffsetPreview, setHourOffsetPreview] = useState(0); // -12 to +12 hours comparison slider
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pinnedZones));
  }, [pinnedZones]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Dynamically enumerate all IANA timezones supported by the browser runtime
  const availableTimeZones = useMemo(() => {
    const intlAny = Intl as unknown as { supportedValuesOf?: (key: string) => string[] };
    if (typeof intlAny.supportedValuesOf === 'function') {
      return intlAny.supportedValuesOf('timeZone');
    }
    return [
      ...DEFAULT_ZONES,
      'America/Los_Angeles',
      'America/Chicago',
      'Europe/Berlin',
      'Europe/Paris',
      'Asia/Dubai',
      'Asia/Singapore',
      'Pacific/Auckland',
    ];
  }, []);

  const comparedDate = useMemo(
    () => new Date(now.getTime() + hourOffsetPreview * 3600 * 1000),
    [now, hourOffsetPreview]
  );

  const localDayStr = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(comparedDate);

  const handleAddZone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinnedZones.includes(selectedZone)) {
      setPinnedZones((prev) => [...prev, selectedZone]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Add City / Timezone Bar */}
      <form
        onSubmit={handleAddZone}
        style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}
      >
        <select
          aria-label="Select IANA timezone"
          value={selectedZone}
          onChange={(e) => setSelectedZone(e.target.value)}
          style={{
            flex: 1,
            minWidth: '220px',
            minHeight: '48px',
            padding: '0.5rem 0.75rem',
            borderRadius: '10px',
            border: '1px solid #94a3b8',
          }}
        >
          {availableTimeZones.map((tz) => (
            <option key={tz} value={tz}>
              {tz.replace(/_/g, ' ')}
            </option>
          ))}
        </select>

        <button
          type="submit"
          style={{
            minHeight: '48px',
            padding: '0.6rem 1.2rem',
            borderRadius: '10px',
            border: 'none',
            backgroundColor: '#2563eb',
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          + Add City
        </button>
      </form>

      {/* Live Time-Shift Comparison Scrubber */}
      <div
        style={{
          padding: '0.9rem 1.1rem',
          borderRadius: '12px',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.45rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
          <span>
            <strong>Meeting Time Scrubber:</strong>{' '}
            {hourOffsetPreview === 0
              ? 'Live Current Time'
              : `${hourOffsetPreview > 0 ? `+${hourOffsetPreview}` : hourOffsetPreview} hours from now`}
          </span>
          {hourOffsetPreview !== 0 && (
            <button
              type="button"
              onClick={() => setHourOffsetPreview(0)}
              style={{
                minHeight: '36px',
                padding: '0.25rem 0.75rem',
                borderRadius: '999px',
                border: '1px solid #94a3b8',
                background: 'transparent',
                color: 'inherit',
                cursor: 'pointer',
                fontSize: '0.78rem',
              }}
            >
              Reset to Now
            </button>
          )}
        </div>
        <input
          type="range"
          min={-12}
          max={12}
          step={0.5}
          aria-label="Preview hours offset across timezones"
          value={hourOffsetPreview}
          onChange={(e) => setHourOffsetPreview(Number(e.target.value))}
          style={{ width: '100%', cursor: 'pointer' }}
        />
      </div>

      {/* World Clocks Comparison Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '0.85rem' }}>
        {pinnedZones.map((tz) => {
          const city = tz.split('/').pop()?.replace(/_/g, ' ') || tz;
          const timeStr = new Intl.DateTimeFormat('en-US', {
            timeZone: tz,
            hour: '2-digit',
            minute: '2-digit',
            second: hourOffsetPreview === 0 ? '2-digit' : undefined,
            hour12: !is24Hour,
          }).format(comparedDate);

          const tzShort =
            new Intl.DateTimeFormat('en-US', {
              timeZone: tz,
              timeZoneName: 'short',
            })
              .formatToParts(comparedDate)
              .find((p) => p.type === 'timeZoneName')?.value || '';

          const targetDayStr = new Intl.DateTimeFormat('en-CA', {
            timeZone: tz,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
          }).format(comparedDate);

          const dayRelation =
            targetDayStr === localDayStr
              ? 'Today'
              : targetDayStr > localDayStr
              ? 'Tomorrow'
              : 'Yesterday';

          const diffMins = getOffsetDiffMinutes(comparedDate, tz);

          return (
            <article
              key={tz}
              style={{
                padding: '1rem 1.15rem',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <strong style={{ fontSize: '1.05rem' }}>{city}</strong>
                  <div style={{ fontSize: '0.78rem', opacity: 0.7 }}>
                    {tz} ({tzShort})
                  </div>
                </div>
                <button
                  onClick={() => setPinnedZones((prev) => prev.filter((z) => z !== tz))}
                  aria-label={`Remove ${city}`}
                  style={{
                    minHeight: '48px',
                    minWidth: '48px',
                    border: 'none',
                    background: 'transparent',
                    color: 'inherit',
                    opacity: 0.65,
                    cursor: 'pointer',
                  }}
                >
                  ✕
                </button>
              </div>

              <div style={{ fontSize: '1.85rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                {timeStr}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', opacity: 0.8 }}>
                <span>{dayRelation}</span>
                <span>{formatRelativeOffset(diffMins)}</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

```

---

### Part 3: Wiring Both into `frontend/src/App.tsx`

1. Import `WorldClockView` and add `{ id: 'world', label: 'World Clock' }` to `tabs` in `App.tsx`, rendering `{activeTab === 'world' && <WorldClockView/>}`.
2. In `AlarmsView.tsx`, add a button to opt into background Service Worker push notifications on user interaction:

```js
// Inside AlarmsView.tsx header
import { registerBackgroundPush } from "../utils/pushManager";

const [pushStatus, setPushStatus] = (useState < string) | (null > null);

const handleEnablePush = async () => {
  const result = await registerBackgroundPush();
  setPushStatus(result.message);
};

// Render button with 48dp touch target:
<button
  type="button"
  onClick={handleEnablePush}
  style={{
    minHeight: "48px",
    padding: "0.55rem 1rem",
    borderRadius: "10px",
    border: "1px solid #2563eb",
    backgroundColor: "transparent",
    color: "#2563eb",
    fontWeight: 600,
    cursor: "pointer",
  }}
>
  🔔 Enable Background Push Alarms
</button>;
{
  pushStatus && (
    <span style={{ fontSize: "0.82rem", opacity: 0.85 }}>{pushStatus}</span>
  );
}
```

Here are both production upgrades for the **Chronos Digital Clock & Time-Suite**:

1. **PostgreSQL + Prisma Persistence** for `AlarmItem`, `TimerPreset`, `SleepConfig`, `PushSubscription` (with automatic `404`/`410` stale endpoint cleanup), and `FocusSession` logs.
2. **Pomodoro Task Tagging & Focus Session Analytics** in `TimerView.tsx` — allowing users to tag any countdown or Pomodoro session with a task/category label, automatically logging completed sessions to PostgreSQL, and rendering a **7-Day Focus Time Bar Chart** alongside daily/weekly totals and streak metrics.

---

### Part 1: PostgreSQL & Prisma Schema (`backend/prisma/schema.prisma`)

Install `@prisma/client` and `prisma` in `backend/`:

```bash
cd backend
npm install @prisma/client web-push
npm install -D prisma
npx prisma init

```

#### 1. `backend/prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum RepeatMode {
  Once
  Daily
  Weekdays
  Weekends
  Custom
}

model TimerPreset {
  id              String   @id @default(uuid())
  label           String
  durationSeconds Int
  createdAt       DateTime @default(now())
}

model AlarmItem {
  id            String     @id @default(uuid())
  label         String
  hour24        Int
  minute        Int
  repeatMode    RepeatMode @default(Daily)
  customDays    Int[]      @default([0, 1, 2, 3, 4, 5, 6])
  snoozeMinutes Int        @default(9)
  enabled       Boolean    @default(true)
  createdAt     DateTime   @default(now())
  updatedAt     DateTime   @updatedAt

  @@index([enabled, hour24, minute])
}

model SleepConfig {
  id                String   @id @default("default")
  enabled           Boolean  @default(true)
  sleepStart        String   @default("22:30")
  wakeTime          String   @default("06:30")
  muteNotifications Boolean  @default(true)
  updatedAt         DateTime @updatedAt
}

model PushSubscription {
  id        String   @id @default(uuid())
  endpoint  String   @unique
  p256dh    String
  auth      String
  createdAt DateTime @default(now())
}

model FocusSession {
  id              String   @id @default(uuid())
  taskTag         String   // e.g., "Frontend Architecture", "Code Review", "Deep Study"
  presetLabel     String   @default("Custom Timer")
  durationSeconds Int
  completedAt     DateTime @default(now())

  @@index([completedAt])
  @@index([taskTag])
}

```

#### 2. `backend/prisma/seed.js`

```javascript
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.sleepConfig.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      enabled: true,
      sleepStart: "22:30",
      wakeTime: "06:30",
      muteNotifications: true,
    },
  });

  const existingPresets = await prisma.timerPreset.count();
  if (existingPresets === 0) {
    await prisma.timerPreset.createMany({
      data: [
        { label: "25 Minute Pomodoro", durationSeconds: 1500 },
        { label: "45 Minute Deep Work", durationSeconds: 2700 },
        { label: "5 Minute Short Break", durationSeconds: 300 },
      ],
    });
  }

  const existingAlarms = await prisma.alarmItem.count();
  if (existingAlarms === 0) {
    await prisma.alarmItem.createMany({
      data: [
        {
          label: "Morning Workout",
          hour24: 6,
          minute: 30,
          repeatMode: "Weekdays",
          customDays: [1, 2, 3, 4, 5],
          snoozeMinutes: 9,
          enabled: true,
        },
        {
          label: "Weekend Long Run",
          hour24: 7,
          minute: 15,
          repeatMode: "Weekends",
          customDays: [0, 6],
          snoozeMinutes: 9,
          enabled: false,
        },
      ],
    });
  }

  // Seed sample focus sessions across the past 5 days for immediate analytics chart visualization
  const existingSessions = await prisma.focusSession.count();
  if (existingSessions === 0) {
    const now = Date.now();
    const dayMs = 86400 * 1000;
    await prisma.focusSession.createMany({
      data: [
        {
          taskTag: "React Architecture",
          presetLabel: "25 Minute Pomodoro",
          durationSeconds: 1500,
          completedAt: new Date(now - 4 * dayMs),
        },
        {
          taskTag: "System Design",
          presetLabel: "45 Minute Deep Work",
          durationSeconds: 2700,
          completedAt: new Date(now - 3 * dayMs),
        },
        {
          taskTag: "React Architecture",
          presetLabel: "25 Minute Pomodoro",
          durationSeconds: 1500,
          completedAt: new Date(now - 2 * dayMs),
        },
        {
          taskTag: "API & Database",
          presetLabel: "45 Minute Deep Work",
          durationSeconds: 2700,
          completedAt: new Date(now - 1 * dayMs),
        },
        {
          taskTag: "React Architecture",
          presetLabel: "25 Minute Pomodoro",
          durationSeconds: 1500,
          completedAt: new Date(now),
        },
      ],
    });
  }

  console.log("Chronos PostgreSQL database seeded.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
```

---

### Part 2: PostgreSQL-Backed Express Server (`backend/server.js`)

Replaces all in-memory arrays and maps with Prisma queries, persisting alarms, presets, sleep schedules, Web Push subscriptions, and completed Pomodoro focus sessions.

```javascript
import express from "express";
import cors from "cors";
import webpush from "web-push";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 5000;

const VAPID_PUBLIC_KEY =
  process.env.VAPID_PUBLIC_KEY || "YOUR_PUBLIC_VAPID_KEY";
const VAPID_PRIVATE_KEY =
  process.env.VAPID_PRIVATE_KEY || "YOUR_PRIVATE_VAPID_KEY";

webpush.setVapidDetails(
  "mailto:alerts@chronos-clock.local",
  VAPID_PUBLIC_KEY,
  VAPID_PRIVATE_KEY,
);

app.use(cors());
app.use(express.json());

// Bootstrap complete persisted state
app.get("/api/clock/state", async (_req, res) => {
  const [presets, alarms, sleepConfig, focusSessions] = await Promise.all([
    prisma.timerPreset.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.alarmItem.findMany({
      orderBy: [{ hour24: "asc" }, { minute: "asc" }],
    }),
    prisma.sleepConfig.upsert({
      where: { id: "default" },
      update: {},
      create: { id: "default" },
    }),
    prisma.focusSession.findMany({
      where: {
        completedAt: {
          gte: new Date(Date.now() - 14 * 86400 * 1000),
        },
      },
      orderBy: { completedAt: "desc" },
    }),
  ]);

  res.json({
    serverTimestamp: Date.now(),
    presets,
    alarms,
    sleepConfig,
    focusSessions,
  });
});

// --- PRESET TIMERS ---
app.post("/api/presets", async (req, res) => {
  const { label, durationSeconds } = req.body;
  if (!label?.trim() || Number(durationSeconds) <= 0) {
    return res
      .status(400)
      .json({ message: "Valid label and positive duration required." });
  }
  const created = await prisma.timerPreset.create({
    data: { label: label.trim(), durationSeconds: Number(durationSeconds) },
  });
  res.status(201).json(created);
});

app.delete("/api/presets/:id", async (req, res) => {
  await prisma.timerPreset.delete({ where: { id: req.params.id } });
  res.json({ id: req.params.id });
});

// --- POMODORO FOCUS SESSIONS & ANALYTICS ---
app.post("/api/focus-sessions", async (req, res) => {
  const { taskTag, presetLabel, durationSeconds } = req.body;
  if (Number(durationSeconds) <= 0) {
    return res.status(400).json({ message: "Duration must be positive." });
  }
  const session = await prisma.focusSession.create({
    data: {
      taskTag: (taskTag || "General Focus").trim(),
      presetLabel: (presetLabel || "Custom Timer").trim(),
      durationSeconds: Number(durationSeconds),
    },
  });
  res.status(201).json(session);
});

// --- ALARMS ---
app.post("/api/alarms", async (req, res) => {
  const { label, hour24, minute, repeatMode, customDays, snoozeMinutes } =
    req.body;
  const created = await prisma.alarmItem.create({
    data: {
      label: (label || "Alarm").trim(),
      hour24: Number(hour24),
      minute: Number(minute),
      repeatMode: repeatMode || "Daily",
      customDays: Array.isArray(customDays)
        ? customDays
        : [0, 1, 2, 3, 4, 5, 6],
      snoozeMinutes: Number(snoozeMinutes) || 9,
      enabled: true,
    },
  });
  res.status(201).json(created);
});

app.put("/api/alarms/:id", async (req, res) => {
  const { id: _ignore, createdAt: _c, updatedAt: _u, ...updates } = req.body;
  const updated = await prisma.alarmItem.update({
    where: { id: req.params.id },
    data: updates,
  });
  res.json(updated);
});

app.delete("/api/alarms/:id", async (req, res) => {
  await prisma.alarmItem.delete({ where: { id: req.params.id } });
  res.json({ id: req.params.id });
});

// --- SLEEP CONFIG ---
app.put("/api/sleep", async (req, res) => {
  const { id: _ignore, updatedAt: _u, ...updates } = req.body;
  const updated = await prisma.sleepConfig.upsert({
    where: { id: "default" },
    update: updates,
    create: { id: "default", ...updates },
  });
  res.json(updated);
});

// --- WEB PUSH SUBSCRIPTIONS & BACKGROUND ALARM DISPATCH ---
app.get("/api/push/vapid-public-key", (_req, res) => {
  res.json({ publicKey: VAPID_PUBLIC_KEY });
});

app.post("/api/push/subscribe", async (req, res) => {
  const { endpoint, keys } = req.body || {};
  if (!endpoint || !keys?.p256dh || !keys?.auth) {
    return res
      .status(400)
      .json({ message: "Invalid PushSubscription payload" });
  }

  await prisma.pushSubscription.upsert({
    where: { endpoint },
    update: { p256dh: keys.p256dh, auth: keys.auth },
    create: { endpoint, p256dh: keys.p256dh, auth: keys.auth },
  });

  res.status(201).json({ subscribed: true });
});

app.post("/api/alarms/:id/snooze", async (req, res) => {
  const alarm = await prisma.alarmItem.findUnique({
    where: { id: req.params.id },
  });
  if (!alarm) return res.status(404).json({ message: "Alarm not found" });

  const delayMs = (alarm.snoozeMinutes || 9) * 60 * 1000;
  setTimeout(() => {
    broadcastPushNotification({
      title: `⏰ Snoozed Alarm: ${alarm.label}`,
      body: `Snooze finished (${alarm.snoozeMinutes} min). Time to wake up!`,
      alarmId: alarm.id,
      tag: `alarm-${alarm.id}`,
    });
  }, delayMs);

  res.json({ snoozedForMinutes: alarm.snoozeMinutes });
});

async function broadcastPushNotification(payloadObj) {
  const subscriptions = await prisma.pushSubscription.findMany();
  if (subscriptions.length === 0) return;

  const payload = JSON.stringify(payloadObj);
  for (const sub of subscriptions) {
    try {
      await webpush.sendNotification(
        {
          endpoint: sub.endpoint,
          keys: { p256dh: sub.p256dh, auth: sub.auth },
        },
        payload,
        { TTL: 300, urgency: "high" },
      );
    } catch (err) {
      if (err.statusCode === 404 || err.statusCode === 410) {
        await prisma.pushSubscription
          .delete({ where: { id: sub.id } })
          .catch(() => {});
      }
    }
  }
}

// Background PostgreSQL Alarm Evaluator (runs every 1s even when all browser tabs are closed)
let lastServerMinuteKey = "";
setInterval(async () => {
  const now = new Date();
  if (now.getSeconds() !== 0) return;

  const h = now.getHours();
  const m = now.getMinutes();
  const day = now.getDay();
  const minuteKey = `${now.toDateString()}-${h}:${m}`;
  if (minuteKey === lastServerMinuteKey) return;
  lastServerMinuteKey = minuteKey;

  try {
    const candidates = await prisma.alarmItem.findMany({
      where: { enabled: true, hour24: h, minute: m },
    });

    const dueAlarms = candidates.filter((a) => a.customDays.includes(day));
    for (const alarm of dueAlarms) {
      const timeLabel = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
      await broadcastPushNotification({
        title: `⏰ ${alarm.label}`,
        body: `Scheduled wake-up alarm (${timeLabel})`,
        alarmId: alarm.id,
        tag: `alarm-${alarm.id}`,
      });

      if (alarm.repeatMode === "Once") {
        await prisma.alarmItem.update({
          where: { id: alarm.id },
          data: { enabled: false },
        });
      }
    }
  } catch (err) {
    console.error("Alarm scheduler tick error:", err.message);
  }
}, 1000);

app.listen(PORT, () =>
  console.log(`Chronos PostgreSQL API listening on http://localhost:${PORT}`),
);
```

---

### Part 3: Redux Focus Session State (`frontend/src/types/index.ts` & `src/store/clockSlice.ts`)

Add `FocusSession` to `frontend/src/types/index.ts`:

```typescript
export interface FocusSession {
  id: string;
  taskTag: string;
  presetLabel: string;
  durationSeconds: number;
  completedAt: string;
}
```

Add `focusSessions: FocusSession[]` and the `logFocusSession` async thunk to `frontend/src/store/clockSlice.ts`:

```typescript
// Inside frontend/src/store/clockSlice.ts
export const logFocusSession = createAsyncThunk(
  "clock/logFocusSession",
  async (payload: {
    taskTag: string;
    presetLabel: string;
    durationSeconds: number;
  }) => {
    const res = await fetch("http://localhost:5000/api/focus-sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Offline fallback");
    return (await res.json()) as FocusSession;
  },
);

// In extraReducers:
// 1. Inside fetchClockState.fulfilled:
//    state.focusSessions = action.payload.focusSessions || [];
// 2. Add case for logFocusSession.fulfilled & logFocusSession.rejected (offline resilient):
builder
  .addCase(logFocusSession.fulfilled, (state, action) => {
    state.focusSessions.unshift(action.payload);
  })
  .addCase(logFocusSession.rejected, (state, action) => {
    state.focusSessions.unshift({
      id: crypto.randomUUID(),
      taskTag: action.meta.arg.taskTag,
      presetLabel: action.meta.arg.presetLabel,
      durationSeconds: action.meta.arg.durationSeconds,
      completedAt: new Date().toISOString(),
    });
  });
```

---

### Part 4: Pomodoro Task Tagging & Focus Analytics (`frontend/src/components/TimerView.tsx`)

Replaces `frontend/src/components/TimerView.tsx`. Users can select or type a **Task Tag** before starting any Pomodoro or countdown timer; when the countdown reaches `00:00:00`, it automatically logs the completed session to PostgreSQL and updates the **Daily & Weekly Focus Bar Chart** and **Tag Breakdown**.

```js
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { createPreset, deletePreset, logFocusSession } from '../store/clockSlice';
import { soundEngine } from '../utils/soundEngine';

const QUICK_TAGS = [
  'React Architecture',
  'System Design',
  'API & Database',
  'Code Review',
  'Deep Study',
];

const formatHMS = (totalMs: number) => {
  const totalSec = Math.max(0, Math.ceil(totalMs / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const TimerView: React.FC<{ suppressAlerts: boolean }> = ({ suppressAlerts }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { presets, focusSessions } = useSelector((state: RootState) => state.clock);

  // Manual duration & preset inputs
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [presetLabel, setPresetLabel] = useState('');

  // Pomodoro Task Tagging state
  const [activeTaskTag, setActiveTaskTag] = useState('React Architecture');
  const [activePresetName, setActivePresetName] = useState('25 Minute Pomodoro');

  // Drift-free countdown state
  const [initialDurationMs, setInitialDurationMs] = useState(1_500_000);
  const [remainingMs, setRemainingMs] = useState(1_500_000);
  const [isRunning, setIsRunning] = useState(false);
  const [completedBanner, setCompletedBanner] = useState(false);
  const endTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) return;
    endTimeRef.current = Date.now() + remainingMs;

    let rafId: number;
    const tick = () => {
      if (!endTimeRef.current) return;
      const left = endTimeRef.current - Date.now();
      if (left <= 0) {
        setRemainingMs(0);
        setIsRunning(false);
        setCompletedBanner(true);

        // Log completed focus session to PostgreSQL
        dispatch(
          logFocusSession({
            taskTag: activeTaskTag.trim() || 'General Focus',
            presetLabel: activePresetName,
            durationSeconds: Math.round(initialDurationMs / 1000),
          })
        );

        if (!suppressAlerts) {
          soundEngine.playTimerChime();
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Focus Session Complete', {
              body: `Logged ${Math.round(initialDurationMs / 60000)}m on "${activeTaskTag}".`,
            });
          }
        }
        return;
      }
      setRemainingMs(left);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isRunning, suppressAlerts, dispatch, activeTaskTag, activePresetName, initialDurationMs]);

  const applyDurationSeconds = (totalSec: number, label = 'Custom Timer', autoStart = false) => {
    const ms = Math.max(1, totalSec) * 1000;
    setIsRunning(false);
    setCompletedBanner(false);
    setActivePresetName(label);
    setInitialDurationMs(ms);
    setRemainingMs(ms);
    if (autoStart) {
      setTimeout(() => setIsRunning(true), 10);
    }
  };

  const handleSetManual = (e: React.FormEvent) => {
    e.preventDefault();
    const totalSec = hours * 3600 + minutes * 60 + seconds;
    if (totalSec > 0) applyDurationSeconds(totalSec, 'Custom Timer', false);
  };

  const handleSavePreset = () => {
    const totalSec = hours * 3600 + minutes * 60 + seconds;
    if (!presetLabel.trim() || totalSec <= 0) return;
    dispatch(createPreset({ label: presetLabel.trim(), durationSeconds: totalSec }));
    setPresetLabel('');
  };

  // Focus Analytics Aggregation (Today, Last 7 Days Bar Chart & Top Task Tags)
  const analytics = useMemo(() => {
    const todayKey = new Date().toISOString().slice(0, 10);
    const sevenDaysAgo = Date.now() - 7 * 86400 * 1000;

    let todayMins = 0;
    let weeklyMins = 0;
    const tagTotals: Record<string, number> = {};

    // Build ordered 7-day buckets (oldest -> today)
    const dailyBuckets: { dateKey: string; dayLabel: string; minutes: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400 * 1000);
      dailyBuckets.push({
        dateKey: d.toISOString().slice(0, 10),
        dayLabel: d.toLocaleDateString(undefined, { weekday: 'short' }),
        minutes: 0,
      });
    }

    focusSessions.forEach((s) => {
      const mins = Math.round(s.durationSeconds / 60);
      const dayKey = s.completedAt.slice(0, 10);
      const ts = new Date(s.completedAt).getTime();

      if (dayKey === todayKey) todayMins += mins;
      if (ts >= sevenDaysAgo) {
        weeklyMins += mins;
        tagTotals[s.taskTag] = (tagTotals[s.taskTag] || 0) + mins;
      }

      const bucket = dailyBuckets.find((b) => b.dateKey === dayKey);
      if (bucket) bucket.minutes += mins;
    });

    const maxDailyMins = Math.max(60, ...dailyBuckets.map((b) => b.minutes));
    const sortedTags = Object.entries(tagTotals).sort((a, b) => b[1] - a[1]);

    return { todayMins, weeklyMins, dailyBuckets, maxDailyMins, sortedTags };
  }, [focusSessions]);

  const btnStyle: React.CSSProperties = {
    minHeight: '48px',
    minWidth: '96px',
    padding: '0.6rem 1.1rem',
    borderRadius: '10px',
    border: 'none',
    fontWeight: 600,
    cursor: 'pointer',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {completedBanner && (
        <div
          role="alert"
          style={{
            backgroundColor: '#16a34a',
            color: '#fff',
            padding: '1rem',
            borderRadius: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontWeight: 700,
          }}
        >
          <span>
            ✓ Logged {Math.round(initialDurationMs / 60000)}m focus session under "{activeTaskTag}"!
          </span>
          <button
            onClick={() => setCompletedBanner(false)}
            style={{
              minHeight: '48px',
              minWidth: '48px',
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: '#fff',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            OK
          </button>
        </div>
      )}

      {/* Active Countdown & Task Tagging Card */}
      <div style={{ textAlign: 'center', padding: '1.5rem', borderRadius: '14px', border: '1px solid rgba(148,163,184,0.25)' }}>
        {/* Task Tag Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTaskTag(tag)}
                style={{
                  minHeight: '38px',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '999px',
                  border: activeTaskTag === tag ? 'none' : '1px solid rgba(148,163,184,0.4)',
                  backgroundColor: activeTaskTag === tag ? '#2563eb' : 'transparent',
                  color: activeTaskTag === tag ? '#fff' : 'inherit',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                #{tag}
              </button>
            ))}
          </div>

          <input
            aria-label="Active focus task tag"
            value={activeTaskTag}
            onChange={(e) => setActiveTaskTag(e.target.value)}
            placeholder="Custom focus task label..."
            style={{
              width: '100%',
              maxWidth: '340px',
              minHeight: '44px',
              padding: '0.45rem 0.75rem',
              borderRadius: '8px',
              border: '1px solid rgba(148,163,184,0.4)',
              textAlign: 'center',
              fontSize: '0.9rem',
            }}
          />
        </div>

        <div style={{ fontSize: 'clamp(2.8rem, 9vw, 5rem)', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
          {formatHMS(remainingMs)}
        </div>
        <div style={{ fontSize: '0.82rem', opacity: 0.75, marginTop: '0.25rem' }}>
          Preset: {activePresetName} • Tag: <strong>{activeTaskTag || 'General Focus'}</strong>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
          {!isRunning ? (
            <button
              onClick={() => {
                if (remainingMs <= 0) setRemainingMs(initialDurationMs);
                setCompletedBanner(false);
                setIsRunning(true);
              }}
              style={{ ...btnStyle, backgroundColor: '#2563eb', color: '#fff' }}
            >
              {remainingMs < initialDurationMs && remainingMs > 0 ? 'Resume' : 'Start Focus'}
            </button>
          ) : (
            <button onClick={() => setIsRunning(false)} style={{ ...btnStyle, backgroundColor: '#f59e0b', color: '#0f172a' }}>
              Pause
            </button>
          )}

          <button
            onClick={() => {
              setIsRunning(false);
              setCompletedBanner(false);
              setRemainingMs(initialDurationMs);
            }}
            style={{ ...btnStyle, backgroundColor: 'rgba(148,163,184,0.2)', color: 'inherit' }}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Focus Session Analytics & 7-Day Bar Chart */}
      <section
        aria-label="Focus Session Analytics"
        style={{ padding: '1.25rem', borderRadius: '14px', border: '1px solid rgba(148,163,184,0.25)', display: 'flex', flexDirection: 'column', gap: '1rem' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Focus Time Analytics (Last 7 Days)</h3>
            <span style={{ fontSize: '0.82rem', opacity: 0.75 }}>
              Today: <strong>{analytics.todayMins} min</strong> • 7-Day Total: <strong>{analytics.weeklyMins} min</strong>
            </span>
          </div>
        </div>

        {/* 7-Day Vertical Bar Chart */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: '0.5rem',
            alignItems: 'end',
            height: '140px',
            paddingTop: '1rem',
            borderBottom: '1px solid rgba(148,163,184,0.25)',
          }}
        >
          {analytics.dailyBuckets.map((day) => {
            const heightPct = Math.round((day.minutes / analytics.maxDailyMins) * 100);
            return (
              <div
                key={day.dateKey}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '0.3rem' }}
              >
                <span style={{ fontSize: '0.72rem', opacity: 0.75 }}>{day.minutes > 0 ? `${day.minutes}m` : ''}</span>
                <div
                  title={`${day.dayLabel}: ${day.minutes} mins`}
                  style={{
                    width: '65%',
                    maxWidth: '38px',
                    height: `${Math.max(4, heightPct)}%`,
                    backgroundColor: day.minutes > 0 ? '#2563eb' : 'rgba(148,163,184,0.25)',
                    borderRadius: '6px 6px 0 0',
                    transition: 'height 0.3s ease',
                  }}
                />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, paddingBottom: '0.35rem' }}>{day.dayLabel}</span>
              </div>
            );
          })}
        </div>

        {/* Time Distribution by Task Tag */}
        {analytics.sortedTags.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {analytics.sortedTags.map(([tag, mins]) => (
              <span
                key={tag}
                style={{
                  fontSize: '0.8rem',
                  padding: '0.3rem 0.7rem',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(37, 99, 235, 0.12)',
                  fontWeight: 600,
                }}
              >
                #{tag}: {mins} min
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Manual Duration & Saved Presets */}
      <form
        onSubmit={handleSetManual}
        style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', padding: '1.25rem', borderRadius: '12px', border: '1px solid rgba(148,163,184,0.25)' }}
      >
        <strong style={{ fontSize: '0.95rem' }}>Custom Duration & Saved Presets</strong>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <input type="number" min={0} max={23} aria-label="Hours" value={hours} onChange={(e) => setHours(Number(e.target.value))} style={{ width: '75px', minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }} />
          <span>h</span>
          <input type="number" min={0} max={59} aria-label="Minutes" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} style={{ width: '75px', minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }} />
          <span>m</span>
          <input type="number" min={0} max={59} aria-label="Seconds" value={seconds} onChange={(e) => setSeconds(Number(e.target.value))} style={{ width: '75px', minHeight: '48px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #94a3b8' }} />
          <span>s</span>
          <button type="submit" style={{ ...btnStyle, backgroundColor: '#0f172a', color: '#fff' }}>
            Load Timer
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <input
            placeholder="Save as preset (e.g., 25 Minute Pomodoro)"
            value={presetLabel}
            onChange={(e) => setPresetLabel(e.target.value)}
            style={{ flex: 1, minWidth: '200px', minHeight: '48px', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #94a3b8' }}
          />
          <button type="button" onClick={handleSavePreset} style={{ ...btnStyle, backgroundColor: '#16a34a', color: '#fff' }}>
            + Save Preset
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '0.75rem', marginTop: '0.4rem' }}>
          {presets.map((preset) => (
            <div
              key={preset.id}
              style={{
                padding: '0.85rem',
                borderRadius: '10px',
                border: '1px solid rgba(148,163,184,0.25)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{preset.label}</div>
                <div style={{ fontSize: '0.82rem', opacity: 0.75 }}>{formatHMS(preset.durationSeconds * 1000)}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button
                  type="button"
                  onClick={() => applyDurationSeconds(preset.durationSeconds, preset.label, true)}
                  aria-label={`Start ${preset.label}`}
                  style={{ minHeight: '48px', minWidth: '48px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
                >
                  ▶
                </button>
                <button
                  type="button"
                  onClick={() => dispatch(deletePreset(preset.id))}
                  aria-label={`Delete ${preset.label}`}
                  style={{ minHeight: '48px', minWidth: '48px', borderRadius: '8px', border: '1px solid rgba(148,163,184,0.4)', background: 'transparent', color: 'inherit', cursor: 'pointer' }}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </form>
    </div>
  );
};

```

---

### Setup & Migration Commands

```bash
cd backend
# Set DATABASE_URL, VAPID_PUBLIC_KEY, and VAPID_PRIVATE_KEY in backend/.env
npx prisma generate
npx prisma migrate dev --name init_chronos
node prisma/seed.js
npm start

```

Add a CSV export endpoint and button for Pomodoro focus analytics plus a configurable max snooze limit for wake-up alarms.

Here are both upgrades for **Chronos**:

1. **Pomodoro Focus Analytics CSV Export (`GET /api/focus-sessions/export.csv` + Frontend Download Button):** Streams RFC-4180 escaped CSV logs with optional date-range filtering (`?days=30`), UTF-8 BOM for clean Excel opening, and direct browser file download.
2. **Configurable Max Snooze Limit (`maxSnoozes`):** Enforced across PostgreSQL/Prisma, the Express snooze API (`409 Conflict` once the snooze budget is exhausted), the Service Worker background notification handler, and the active `AlarmRingModal` UI (disabling the Snooze button once `snoozeCount >= maxSnoozes`).

---

### Part 1: Prisma Schema Update (`backend/prisma/schema.prisma`)

Add `maxSnoozes` to `AlarmItem` (defaults to `3`; `0` disables snoozing altogether):

```prisma
model AlarmItem {
  id            String     @id @default(uuid())
  label         String
  hour24        Int
  minute        Int
  repeatMode    RepeatMode @default(Daily)
  customDays    Int[]      @default([0, 1, 2, 3, 4, 5, 6])
  snoozeMinutes Int        @default(9)
  maxSnoozes    Int        @default(3)
  enabled       Boolean    @default(true)
  createdAt     DateTime   @default(now())
  updatedAt     DateTime   @updatedAt

  @@index([enabled, hour24, minute])
}

```

Apply the migration:

```bash
cd backend && npx prisma migrate dev --name add_max_snoozes

```

---

### Part 2: Backend Endpoints (`backend/server.js`)

#### 1. CSV Export Endpoint (`GET /api/focus-sessions/export.csv`)

Add this route to `backend/server.js` to export focus logs as a properly escaped CSV file:

```javascript
// Helper to safely escape CSV fields per RFC 4180
const escapeCsvField = (value) => {
  const str = String(value ?? "");
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

// GET /api/focus-sessions/export.csv?days=30
app.get("/api/focus-sessions/export.csv", async (req, res) => {
  const days = Math.min(365, Math.max(1, Number(req.query.days) || 30));
  const since = new Date(Date.now() - days * 86400 * 1000);

  const sessions = await prisma.focusSession.findMany({
    where: { completedAt: { gte: since } },
    orderBy: { completedAt: "desc" },
  });

  const headers = [
    "Session ID",
    "Date (UTC)",
    "Time (UTC)",
    "Task Tag",
    "Preset Label",
    "Duration (Minutes)",
    "Duration (Seconds)",
  ];

  const rows = sessions.map((s) => {
    const iso = s.completedAt.toISOString();
    const [datePart, timePartWithMs] = iso.split("T");
    const timePart = timePartWithMs.slice(0, 8);
    const durationMins = (s.durationSeconds / 60).toFixed(1);

    return [
      s.id,
      datePart,
      timePart,
      s.taskTag,
      s.presetLabel,
      durationMins,
      s.durationSeconds,
    ]
      .map(escapeCsvField)
      .join(",");
  });

  // Prepend UTF-8 BOM (\uFEFF) so spreadsheet apps preserve Unicode characters
  const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\r\n");
  const fileStamp = new Date().toISOString().slice(0, 10);

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="chronos_focus_analytics_${fileStamp}.csv"`,
  );
  res.send(csvContent);
});
```

#### 2. Updated Alarm Creation & Snooze-Limit Enforcement (`backend/server.js`)

Update `POST /api/alarms` to save `maxSnoozes`, and update `POST /api/alarms/:id/snooze` to track active snooze counts per alarm cycle and reject further snoozes once `maxSnoozes` is reached:

```javascript
// Track active snooze counts per alarm ID between dismissals
const activeSnoozeCounts = new Map(); // alarmId -> count

// Updated POST /api/alarms
app.post("/api/alarms", async (req, res) => {
  const {
    label,
    hour24,
    minute,
    repeatMode,
    customDays,
    snoozeMinutes,
    maxSnoozes,
  } = req.body;

  const parsedMaxSnoozes =
    maxSnoozes !== undefined
      ? Math.min(10, Math.max(0, Number(maxSnoozes)))
      : 3;

  const created = await prisma.alarmItem.create({
    data: {
      label: (label || "Alarm").trim(),
      hour24: Number(hour24),
      minute: Number(minute),
      repeatMode: repeatMode || "Daily",
      customDays: Array.isArray(customDays)
        ? customDays
        : [0, 1, 2, 3, 4, 5, 6],
      snoozeMinutes: Math.min(30, Math.max(1, Number(snoozeMinutes) || 9)),
      maxSnoozes: parsedMaxSnoozes,
      enabled: true,
    },
  });
  res.status(201).json(created);
});

// Updated POST /api/alarms/:id/snooze (Enforces maxSnoozes cap)
app.post("/api/alarms/:id/snooze", async (req, res) => {
  const alarm = await prisma.alarmItem.findUnique({
    where: { id: req.params.id },
  });
  if (!alarm) return res.status(404).json({ message: "Alarm not found" });

  const currentCount = activeSnoozeCounts.get(alarm.id) || 0;
  if (currentCount >= alarm.maxSnoozes) {
    return res.status(409).json({
      message: `Maximum snooze limit (${alarm.maxSnoozes}) reached. Please dismiss the alarm.`,
      snoozeCount: currentCount,
      maxSnoozes: alarm.maxSnoozes,
    });
  }

  const nextCount = currentCount + 1;
  activeSnoozeCounts.set(alarm.id, nextCount);
  const remainingSnoozes = alarm.maxSnoozes - nextCount;

  const delayMs = (alarm.snoozeMinutes || 9) * 60 * 1000;
  setTimeout(() => {
    broadcastPushNotification({
      title: `⏰ Snoozed Alarm (${nextCount}/${alarm.maxSnoozes}): ${alarm.label}`,
      body:
        remainingSnoozes > 0
          ? `Snooze finished. ${remainingSnoozes} snooze(s) remaining.`
          : "Final snooze finished — no snoozes remaining!",
      alarmId: alarm.id,
      tag: `alarm-${alarm.id}`,
      canSnooze: remainingSnoozes > 0,
    });
  }, delayMs);

  res.json({
    snoozedForMinutes: alarm.snoozeMinutes,
    snoozeCount: nextCount,
    remainingSnoozes,
  });
});

// Reset server-side snooze counter when user explicitly dismisses an alarm
app.post("/api/alarms/:id/dismiss", (req, res) => {
  activeSnoozeCounts.delete(req.params.id);
  res.json({ dismissed: true });
});
```

---

### Part 3: Service Worker Snooze-Cap Awareness (`frontend/public/sw.js`)

Update the `push` listener in `frontend/public/sw.js` so that when `data.canSnooze === false` (final snooze used), the notification omits the Snooze button and forces dismissal:

```javascript
self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};
  const canSnooze = data.canSnooze !== false;

  const actions = canSnooze
    ? [
        { action: "snooze", title: "💤 Snooze" },
        { action: "dismiss", title: "✕ Dismiss" },
      ]
    : [{ action: "dismiss", title: "✕ Dismiss (Max Snoozes Reached)" }];

  event.waitUntil(
    self.registration.showNotification(data.title || "⏰ Chronos Alarm", {
      body: data.body || "Your scheduled alarm is ringing.",
      tag: data.tag || "chronos-alarm",
      renotify: true,
      requireInteraction: true,
      vibrate: [300, 150, 300, 150, 400],
      data: { alarmId: data.alarmId, url: "/" },
      actions,
    }),
  );
});
```

---

### Part 4: Frontend Types & Redux Snooze Counter (`frontend/src/types/index.ts` & `src/store/clockSlice.ts`)

#### 1. Update `AlarmItem` in `frontend/src/types/index.ts`

```typescript
export interface AlarmItem {
  id: string;
  label: string;
  hour24: number;
  minute: number;
  repeatMode: RepeatMode;
  customDays: number[];
  snoozeMinutes: number;
  maxSnoozes: number;
  enabled: boolean;
}
```

#### 2. Update Snooze Tracking in `frontend/src/store/clockSlice.ts`

Track `snoozeCount` inside `ringingAlarm` and `snoozedTarget` so the UI knows exactly how many snoozes remain:

```typescript
// Inside ClockState in frontend/src/store/clockSlice.ts
interface ClockState {
  is24Hour: boolean;
  presets: TimerPreset[];
  alarms: AlarmItem[];
  focusSessions: FocusSession[];
  sleepConfig: SleepConfig;
  ringingAlarm: { alarm: AlarmItem; triggeredKey: string; snoozeCount: number } | null;
  snoozedTarget: { alarm: AlarmItem; triggerAtMs: number; snoozeCount: number } | null;
  lastTriggeredMinuteKey: string | null;
}

// Updated reducers:
triggerAlarmRing: (
  state,
  action: PayloadAction<{ alarm: AlarmItem; triggeredKey: string; snoozeCount?: number }>
) => {
  state.ringingAlarm = {
    alarm: action.payload.alarm,
    triggeredKey: action.payload.triggeredKey,
    snoozeCount: action.payload.snoozeCount ?? 0,
  };
  state.lastTriggeredMinuteKey = action.payload.triggeredKey;
  state.snoozedTarget = null;
},

snoozeRingingAlarm: (state) => {
  if (!state.ringingAlarm) return;
  const { alarm, snoozeCount } = state.ringingAlarm;
  if (snoozeCount >= alarm.maxSnoozes) return; // Guard against exceeding maxSnoozes

  state.snoozedTarget = {
    alarm,
    snoozeCount: snoozeCount + 1,
    triggerAtMs: Date.now() + alarm.snoozeMinutes * 60 * 1000,
  };
  state.ringingAlarm = null;
},

```

And in `App.tsx`, when `snoozedTarget` fires, forward `snoozeCount: snoozedTarget.snoozeCount` into `triggerAlarmRing(...)`, and notify `POST /api/alarms/${ringingAlarm.alarm.id}/dismiss` on dismissal.

---

### Part 5: Frontend UI Components

#### 1. CSV Export Button in `frontend/src/components/TimerView.tsx`

Add the export range selector (`7`, `30`, `90` days) and download button inside the **Focus Time Analytics** header:

```js
// Add state inside TimerView.tsx
const [exportDays, setExportDays] = useState(30);
const [exportingCsv, setExportingCsv] = useState(false);

const handleExportCsv = async () => {
  setExportingCsv(true);
  try {
    const res = await fetch(
      `http://localhost:5000/api/focus-sessions/export.csv?days=${exportDays}`,
    );
    if (!res.ok) throw new Error("CSV export failed");

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `chronos_focus_analytics_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } finally {
    setExportingCsv(false);
  }
};

// Render inside the Focus Time Analytics header:
<div
  style={{
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
    flexWrap: "wrap",
  }}
>
  <select
    aria-label="CSV export date range"
    value={exportDays}
    onChange={(e) => setExportDays(Number(e.target.value))}
    style={{
      minHeight: "48px",
      padding: "0.45rem 0.7rem",
      borderRadius: "8px",
      border: "1px solid rgba(148,163,184,0.4)",
    }}
  >
    <option value={7}>Last 7 Days</option>
    <option value={30}>Last 30 Days</option>
    <option value={90}>Last 90 Days</option>
  </select>

  <button
    type="button"
    disabled={exportingCsv}
    onClick={handleExportCsv}
    style={{
      minHeight: "48px",
      padding: "0.5rem 1rem",
      borderRadius: "10px",
      border: "1px solid #2563eb",
      backgroundColor: "transparent",
      color: "#2563eb",
      fontWeight: 600,
      cursor: exportingCsv ? "wait" : "pointer",
    }}
  >
    {exportingCsv ? "Exporting..." : "⬇ Export CSV"}
  </button>
</div>;
```

#### 2. Max Snooze Limit Input in `frontend/src/components/AlarmsView.tsx`

Add `maxSnoozes` state (`const [maxSnoozes, setMaxSnoozes] = useState(3);`), pass it to `createAlarm(...)`, and include the control next to `Snooze (min)`:

```js
<label
  style={{
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    fontSize: "0.85rem",
  }}
>
  Max Snoozes:
  <select
    aria-label="Maximum snooze count"
    value={maxSnoozes}
    onChange={(e) => setMaxSnoozes(Number(e.target.value))}
    style={{
      minHeight: "48px",
      padding: "0.4rem 0.6rem",
      borderRadius: "8px",
      border: "1px solid #94a3b8",
    }}
  >
    <option value={0}>0 (No Snooze)</option>
    <option value={1}>1 Snooze</option>
    <option value={2}>2 Snoozes</option>
    <option value={3}>3 Snoozes</option>
    <option value={5}>5 Snoozes</option>
  </select>
</label>
```

In the saved alarms list item subtitle, display:
`• Snooze: {alarm.snoozeMinutes}m (Max {alarm.maxSnoozes})`

#### 3. Updated `frontend/src/components/AlarmRingModal.tsx`

Displays remaining snooze budget (`Snooze (9 min) • 2 left`) and disables snoozing once the limit is reached:

```js
import React from 'react';
import { AlarmItem } from '../types';

interface Props {
  alarm: AlarmItem | null;
  snoozeCount: number;
  onSnooze: () => void;
  onDismiss: () => void;
}

export const AlarmRingModal: React.FC<Props> = ({
  alarm,
  snoozeCount,
  onSnooze,
  onDismiss,
}) => {
  if (!alarm) return null;

  const remainingSnoozes = Math.max(0, alarm.maxSnoozes - snoozeCount);
  const canSnooze = remainingSnoozes > 0;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-label="Wake-Up Alarm Ringing"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.94)',
        color: '#fff',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.35rem',
        padding: '1.5rem',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: '1rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fbbf24' }}>
        ⏰ Wake-Up Alarm
      </div>
      <div style={{ fontSize: '4rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
        {String(alarm.hour24).padStart(2, '0')}:{String(alarm.minute).padStart(2, '0')}
      </div>
      <h2 style={{ margin: 0, fontSize: '1.5rem' }}>{alarm.label}</h2>

      <div style={{ fontSize: '0.9rem', color: canSnooze ? '#cbd5e1' : '#f87171', fontWeight: 600 }}>
        {alarm.maxSnoozes === 0
          ? 'Snooze is disabled for this alarm.'
          : canSnooze
          ? `Snoozes remaining: ${remainingSnoozes} of ${alarm.maxSnoozes}`
          : `Maximum snooze limit (${alarm.maxSnoozes}/${alarm.maxSnoozes}) reached!`}
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '0.75rem' }}>
        <button
          disabled={!canSnooze}
          onClick={onSnooze}
          style={{
            minHeight: '56px',
            minWidth: '180px',
            padding: '0.85rem 1.5rem',
            borderRadius: '999px',
            border: canSnooze ? '2px solid #fbbf24' : '2px solid #475569',
            backgroundColor: 'transparent',
            color: canSnooze ? '#fbbf24' : '#64748b',
            fontSize: '1rem',
            fontWeight: 700,
            cursor: canSnooze ? 'pointer' : 'not-allowed',
          }}
        >
          {canSnooze ? `Snooze (${alarm.snoozeMinutes}m)` : 'No Snoozes Left'}
        </button>

        <button
          onClick={onDismiss}
          style={{
            minHeight: '56px',
            minWidth: '180px',
            padding: '0.85rem 1.5rem',
            borderRadius: '999px',
            border: 'none',
            backgroundColor: '#dc2626',
            color: '#fff',
            fontSize: '1rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Dismiss Alarm
        </button>
      </div>
    </div>
  );
};

```
