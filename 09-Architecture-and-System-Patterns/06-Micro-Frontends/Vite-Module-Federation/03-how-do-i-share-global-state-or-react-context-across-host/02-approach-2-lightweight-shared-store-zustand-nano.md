# Approach 2: Lightweight Shared Store (Zustand / Nano Stores)

### Approach 2: Lightweight Shared Store (Zustand / Nano Stores)

If you want state to be framework-agnostic or avoid bidirectional remote dependencies (Host depending on Remote, and Remote depending on Host), share an external store package (like Zustand or Nano Stores) via the `shared` config.

#### 1. Add Store to `shared` in Both Configs

```typescript
// in both host/vite.config.ts and remote/vite.config.ts
shared: ['react', 'react-dom', 'zustand']

```

#### 2. Define the Store in a Shared Package or Host

```typescript
// sharedStore.ts
import { create } from 'zustand';

interface SessionState {
  token: string | null;
  user: { name: string } | null;
  setSession: (token: string, user: { name: string }) => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  token: null,
  user: null,
  setSession: (token, user) => set({ token, user }),
  clearSession: () => set({ token: null, user: null }),
}));

```

Because `zustand` is declared as a shared singleton, both Host and Remote update and subscribe to the exact same store instance in memory.

---

### Summary Checklist for Shared State in Vite MF

| Requirement                         | Setting / Action                                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------- |
| **Avoid duplicate React instances** | `shared: ['react', 'react-dom']` in both host and remote configs.                        |
| **Top-Level Await support**         | `build.target: 'esnext'` in both configs.                                                |
| **CORS enablement**                 | `server.cors: true` and `preview.cors: true` on the Remote.                              |
| **Context Provider placement**      | The Provider component must wrap the subtree *above* the remote component's mount point. |
