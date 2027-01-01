# Project Architecture & Folder Structure

Here is a production-grade, full-featured **EV Vehicle & Battery Fleet IoT Tracking Admin Portal** (**Spiro IoTHub**) built from scratch with **React 18/19**, modular custom hooks, an in-memory Axios mock API adapter layer, SVG charts/gauges, interactive maps, RBAC authentication/authorization, breadcrumbs, dense searchable/sortable tables, tabs, and drawer controls.

---

### Project Architecture & Folder Structure

```text
spiro-iothub/
├── index.html
├── package.json
├── src/
│   ├── api/
│   │   ├── axiosClient.js          # Axios instance + Request/Response interceptors
│   │   └── mockAdapter.js          # Mock API router for vehicle/battery telemetry
│   ├── context/
│   │   └── AuthContext.jsx         # RBAC Auth & user session context
│   ├── hooks/
│   │   ├── useApi.js               # Generic data fetching hook with retry & loading
│   │   ├── useDebounce.js          # Input debouncing hook for search
│   │   └── useTableSortFilter.js   # Dynamic client/server table sorter & filter
│   ├── components/
│   │   ├── common/
│   │   │   ├── Breadcrumbs.jsx
│   │   │   ├── KpiCard.jsx
│   │   │   ├── GaugeChart.jsx
│   │   │   ├── DonutChart.jsx
│   │   │   ├── AreaChart.jsx
│   │   │   ├── BarChart.jsx
│   │   │   ├── SpiroMap.jsx
│   │   │   └── Modal.jsx
│   │   └── layout/
│   │       ├── Header.jsx          # Search bar, language toggle, notification, profile
│   │       ├── Sidebar.jsx         # Collapsible icon rail & full drawer
│   │       └── Layout.jsx          # Shell with outlet and breadcrumbs
│   ├── pages/
│   │   ├── Login.jsx               # Authentication view
│   │   ├── DashboardOverview.jsx   # Fleet KPIs, Donut & Bar charts (Fig 5)
│   │   ├── VehicleTracking.jsx     # Split list & MapLibre-style map (Fig 2 & 8)
│   │   ├── VehicleInfo.jsx         # Single bike telemetry, velocity chart (Fig 1 & 3)
│   │   ├── BatteryTracking.jsx     # Dense battery telemetry table (Fig 6)
│   │   └── BatteryInfo.jsx         # Battery detail, historical KPIs, map pin (Fig 7)
│   ├── App.jsx                     # Route definitions & ProtectedRoute wrapper
│   ├── main.jsx                    # Root render
│   └── styles.css                  # Global Tailwind-like Spiro theme variables

```

---

### 1. Mock API & Axios Interceptors (`src/api/`)

#### `src/api/axiosClient.js`

```javascript
import axios from "axios";
import { handleMockRequest } from "./mockAdapter";

const axiosClient = axios.create({
  baseURL: "https://api.spiroiothub.internal/v1",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor: Attach JWT Token
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("spiro_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor: Route requests to Mock Adapter in development
axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Intercept network failures or mock routes
    if (error.config && (!error.response || error.response.status === 404)) {
      try {
        const mockData = await handleMockRequest(error.config);
        return {
          data: mockData,
          status: 200,
          statusText: "OK",
          headers: {},
          config: error.config,
        };
      } catch (mockErr) {
        return Promise.reject(mockErr);
      }
    }
    if (error.response?.status === 401) {
      localStorage.removeItem("spiro_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default axiosClient;
```

#### `src/api/mockAdapter.js`

```javascript
// Comprehensive synthetic mock data matching Spiro IoT telemetry
export const MOCK_DATABASE = {
  overview: {
    chapChap: 2680,
    chapChapToday: 22,
    commando: 11135,
    commandoToday: 34,
    spiroVeo: 180,
    spiroVeoToday: 32,
    totalVehicles: 13995,
    running: 2307,
    stopped: 4170,
    socDistribution: [
      { range: "0-10%", count: 2850 },
      { range: "10-20%", count: 720 },
      { range: "20-30%", count: 680 },
      { range: "30-40%", count: 650 },
      { range: "40-50%", count: 710 },
      { range: "50-60%", count: 850 },
      { range: "60-70%", count: 790 },
      { range: "70-80%", count: 730 },
      { range: "80-90%", count: 860 },
      { range: "90-100%", count: 6600 },
    ],
  },
  vehicles: [
    {
      id: "EC2832",
      model: "COMMANDO",
      status: "ONLINE",
      imei: "123123440524",
      batteryId: "7227AB1LBPA6658",
      soh: 97,
      soc: 27,
      odometer: 133,
      availableRange: "42 km",
      avgVelocity: 48.84,
      ignition: "OFF",
      temp: 48.84,
      lat: 6.12939,
      lng: 1.205227,
      country: "Togo",
      lastSeen: "20/06/2024, 13:13:33",
      velocityPoints: [0, 10, 22, 18, 48, 20, 22, 54, 48, 0, 0],
    },
    {
      id: "EC3878",
      model: "CHAP CHAP",
      status: "ONLINE",
      imei: "784328743287",
      batteryId: "3875387538787",
      soh: 98,
      soc: 77,
      odometer: 58628,
      availableRange: "1750 m",
      avgVelocity: 30.57,
      ignition: "ON",
      temp: 12.0,
      lat: 2.7272728,
      lng: 6.982828,
      country: "Benin",
      lastSeen: "20/06/2024, 13:13:29",
      velocityPoints: [0, 35, 12, 55, 38, 75],
    },
    {
      id: "DR7341",
      model: "COMMANDO",
      status: "ONLINE",
      imei: "893274293847",
      batteryId: "7227AB1LBPB2584",
      soh: 94,
      soc: 52,
      odometer: 12800,
      availableRange: "68 km",
      avgVelocity: 38.2,
      ignition: "ON",
      temp: 34.2,
      lat: 6.4521,
      lng: 2.3512,
      country: "Benin",
      lastSeen: "20/06/2024, 13:12:58",
      velocityPoints: [10, 25, 40, 32, 50, 20],
    },
    {
      id: "DR9270",
      model: "VEO",
      status: "OFFLINE",
      imei: "556271829102",
      batteryId: "7227AB1LBPI1001",
      soh: 99,
      soc: 88,
      odometer: 4200,
      availableRange: "110 km",
      avgVelocity: 0,
      ignition: "OFF",
      temp: 28.0,
      lat: 6.1375,
      lng: 1.2125,
      country: "Togo",
      lastSeen: "20/06/2024, 13:12:44",
      velocityPoints: [0, 0, 0, 0],
    },
  ],
  batteries: [
    {
      id: "7227AB1LBPB2584",
      status: "ONLINE",
      soc: 32,
      packVoltage: "75.646V",
      current: "-0.024A",
      temp1: "30°C",
      temp2: "30°C",
      cycleCount: 338,
      soh: 97,
      country: "Benin",
      charging: false,
      firmware: "U8841.11.3",
      lat: 6.687433,
      lng: 2.231179,
      updatedAt: "20/06/2024, 13:15:50",
      history: {
        maxDischargeCurrent: "-92.321 A",
        maxChargeCurrent: "10.285 A",
        maxCellVoltage: "3.65 V",
        minCellVoltage: "2.183 V",
        maxTemp: "68°C",
        minTemp: "5°C",
      },
    },
    {
      id: "7227AB1LBPA4582",
      status: "ONLINE",
      soc: 39,
      packVoltage: "77.357V",
      current: "9.978A",
      temp1: "52°C",
      temp2: "51°C",
      cycleCount: 463,
      soh: 94,
      country: "Benin",
      charging: true,
      firmware: "U8841.10.8",
      lat: 6.5122,
      lng: 2.411,
      updatedAt: "20/06/2024, 13:14:10",
      history: {
        maxDischargeCurrent: "-88.10 A",
        maxChargeCurrent: "12.40 A",
        maxCellVoltage: "3.67 V",
        minCellVoltage: "2.21 V",
        maxTemp: "71°C",
        minTemp: "12°C",
      },
    },
    {
      id: "7227AB1LBPI1001",
      status: "ONLINE",
      soc: 100,
      packVoltage: "79.036V",
      current: "-0.013A",
      temp1: "36°C",
      temp2: "35°C",
      cycleCount: 14,
      soh: 100,
      country: "Togo",
      charging: false,
      firmware: "U8841.11.3",
      lat: 6.13,
      lng: 1.22,
      updatedAt: "20/06/2024, 13:11:02",
      history: {
        maxDischargeCurrent: "-75.0 A",
        maxChargeCurrent: "9.0 A",
        maxCellVoltage: "3.70 V",
        minCellVoltage: "2.40 V",
        maxTemp: "42°C",
        minTemp: "18°C",
      },
    },
    {
      id: "7227AB1LBPG4385",
      status: "ONLINE",
      soc: 0,
      packVoltage: "70.28V",
      current: "-0.002A",
      temp1: "30°C",
      temp2: "30°C",
      cycleCount: 13,
      soh: 100,
      country: "Togo",
      charging: false,
      firmware: "U8841.09.2",
      lat: 6.17,
      lng: 1.19,
      updatedAt: "20/06/2024, 13:05:40",
      history: {
        maxDischargeCurrent: "-60.0 A",
        maxChargeCurrent: "8.5 A",
        maxCellVoltage: "3.60 V",
        minCellVoltage: "2.05 V",
        maxTemp: "50°C",
        minTemp: "15°C",
      },
    },
  ],
};

export const handleMockRequest = async (config) => {
  const url = config.url
    .replace(/^https?:\/\/api\.spiroiothub\.internal\/v1/, "")
    .split("?")[0];
  await new Promise((r) => setTimeout(r, 220)); // network latency simulation

  if (url === "/auth/login") {
    const { username, password } = JSON.parse(config.data || "{}");
    if (username === "admin" && password === "admin123") {
      return {
        token: "mock-jwt-spiro-super-admin-99128",
        user: {
          id: "usr_01",
          name: "Super Admin",
          role: "SUPER_ADMIN",
          email: "admin@spiro.io",
        },
      };
    }
    throw {
      response: {
        status: 401,
        data: { message: "Invalid credentials. Use admin / admin123" },
      },
    };
  }

  if (url === "/overview") return MOCK_DATABASE.overview;
  if (url === "/vehicles") return MOCK_DATABASE.vehicles;
  if (url.startsWith("/vehicles/")) {
    const id = url.split("/")[2];
    const vehicle = MOCK_DATABASE.vehicles.find(
      (v) => v.id.toLowerCase() === id.toLowerCase(),
    );
    if (vehicle) return vehicle;
    return MOCK_DATABASE.vehicles[0]; // fallback
  }

  if (url === "/batteries") return MOCK_DATABASE.batteries;
  if (url.startsWith("/batteries/")) {
    const id = url.split("/")[2];
    const battery = MOCK_DATABASE.batteries.find(
      (b) => b.id.toLowerCase() === id.toLowerCase(),
    );
    if (battery) return battery;
    return MOCK_DATABASE.batteries[0];
  }

  throw { response: { status: 404, data: { message: "Not found" } } };
};
```

---

### 2. Context & Custom Hooks (`src/context/` & `src/hooks/`)

#### `src/context/AuthContext.jsx`

```js
import React, { createContext, useContext, useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("spiro_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("spiro_token"));

  const login = async (username, password) => {
    const res = await axiosClient.post("/auth/login", { username, password });
    const { token: jwt, user: userData } = res.data;
    setToken(jwt);
    setUser(userData);
    localStorage.setItem("spiro_token", jwt);
    localStorage.setItem("spiro_user", JSON.stringify(userData));
    return userData;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("spiro_token");
    localStorage.removeItem("spiro_user");
  };

  const hasPermission = (requiredRole) => {
    if (!user) return false;
    if (user.role === "SUPER_ADMIN") return true;
    return user.role === requiredRole;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        hasPermission,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
```

#### `src/hooks/useApi.js`

```javascript
import { useState, useEffect, useCallback } from "react";
import axiosClient from "../api/axiosClient";

export function useApi(endpoint, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosClient.get(endpoint);
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "API Error");
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
  }, [...dependencies, fetchData]);

  return { data, loading, error, refetch: fetchData };
}
```

#### `src/hooks/useDebounce.js`

```javascript
import { useState, useEffect } from "react";

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}
```

#### `src/hooks/useTableSortFilter.js`

```javascript
import { useState, useMemo } from "react";

export function useTableSortFilter(initialData = [], config = {}) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState(config.defaultSortKey || null);
  const [sortDirection, setSortDirection] = useState(
    config.defaultDirection || "asc",
  );
  const [filters, setFilters] = useState(config.initialFilters || {});

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const filteredSortedData = useMemo(() => {
    let result = [...initialData];

    // Filter by generic search query across designated keys
    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter((item) => {
        const searchPool = config.searchKeys
          ? config.searchKeys.map((k) => item[k]).join(" ")
          : JSON.stringify(item);
        return searchPool.toLowerCase().includes(query);
      });
    }

    // Specific field filters (e.g. country, model, status)
    Object.entries(filters).forEach(([key, val]) => {
      if (val && val !== "ALL") {
        result = result.filter(
          (item) =>
            String(item[key]).toLowerCase() === String(val).toLowerCase(),
        );
      }
    });

    // Sorting
    if (sortKey) {
      result.sort((a, b) => {
        let valA = a[sortKey];
        let valB = b[sortKey];
        if (typeof valA === "string") valA = valA.toLowerCase();
        if (typeof valB === "string") valB = valB.toLowerCase();
        if (valA < valB) return sortDirection === "asc" ? -1 : 1;
        if (valA > valB) return sortDirection === "asc" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [initialData, search, sortKey, sortDirection, filters, config.searchKeys]);

  return {
    data: filteredSortedData,
    search,
    setSearch,
    sortKey,
    sortDirection,
    handleSort,
    filters,
    setFilter: (key, val) => setFilters((prev) => ({ ...prev, [key]: val })),
  };
}
```

---

### 3. Reusable Visualizations & Charts (`src/components/common/`)

#### `src/components/common/DonutChart.jsx`

```js
import React from "react";

export default function DonutChart({ running = 0, stopped = 0, size = 220 }) {
  const total = running + stopped || 1;
  const runningPercent = (running / total) * 100;
  const stoppedPercent = (stopped / total) * 100;

  const strokeWidth = 26;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const runningStroke = (runningPercent / 100) * circumference;
  const stoppedStroke = (stoppedPercent / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox="0 0 160 160"
          className="transform -rotate-90"
        >
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="transparent"
            stroke="#f1f5f9"
            strokeWidth={strokeWidth}
          />
          {/* Stopped segment: Spiro Coral Red */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="transparent"
            stroke="#f87171"
            strokeWidth={strokeWidth}
            strokeDasharray={`${stoppedStroke} ${circumference}`}
            strokeDashoffset={0}
            strokeLinecap="round"
          />
          {/* Running segment: Spiro Emerald Lime */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="transparent"
            stroke="#22c55e"
            strokeWidth={strokeWidth}
            strokeDasharray={`${runningStroke} ${circumference}`}
            strokeDashoffset={-stoppedStroke}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-slate-400">
          <span className="text-3xl">🛵</span>
        </div>
      </div>
      <div className="flex justify-around w-full mt-4 text-center">
        <div>
          <div className="flex items-center gap-1.5 justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
            <span className="text-xs text-slate-500 font-medium">Stopped</span>
          </div>
          <p className="text-lg font-bold text-rose-500">{stopped}</p>
        </div>
        <div>
          <div className="flex items-center gap-1.5 justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="text-xs text-slate-500 font-medium">Running</span>
          </div>
          <p className="text-lg font-bold text-emerald-600">{running}</p>
        </div>
      </div>
    </div>
  );
}
```

#### `src/components/common/BarChart.jsx`

```js
import React from "react";

export default function BarChart({ data = [], height = 220 }) {
  const max = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="w-full flex flex-col justify-end" style={{ height }}>
      <div className="flex items-end justify-between h-44 gap-2 px-2 border-b border-slate-200">
        {data.map((item, idx) => {
          const heightPercent = (item.count / max) * 100;
          // Gradient from warm orange/red to Spiro emerald green
          const barColor =
            idx < 3
              ? "bg-rose-400"
              : idx < 6
                ? "bg-amber-400"
                : "bg-emerald-500";

          return (
            <div
              key={item.range}
              className="flex-1 flex flex-col items-center group relative h-full justify-end"
            >
              <span className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition mb-1">
                {item.count}
              </span>
              <div
                style={{ height: `${Math.max(heightPercent, 4)}%` }}
                className={`w-full max-w-[28px] rounded-t-sm transition-all duration-300 ${barColor}`}
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-between gap-1 px-2 pt-2">
        {data.map((item) => (
          <div
            key={item.range}
            className="flex-1 text-center text-[9px] text-slate-400 font-mono"
          >
            {item.range}
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-slate-400 mt-2 font-medium">
        SoC Range (%)
      </p>
    </div>
  );
}
```

#### `src/components/common/AreaChart.jsx`

```js
import React from "react";

export default function AreaChart({
  points = [0, 10, 25, 45, 20, 60, 40, 10, 0],
  height = 180,
}) {
  const max = Math.max(...points, 80);
  const width = 500;
  const svgHeight = 140;

  const polyCoords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * width;
    const y = svgHeight - (p / max) * (svgHeight - 20) - 10;
    return { x, y, val: p };
  });

  const linePath = polyCoords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${width} ${svgHeight} L 0 ${svgHeight} Z`;

  return (
    <div className="w-full flex flex-col" style={{ height }}>
      <div className="w-full h-40">
        <svg
          viewBox={`0 0 ${width} ${svgHeight}`}
          className="w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#areaGradient)" />
          <path
            d={linePath}
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {polyCoords.map((c, i) => (
            <circle
              key={i}
              cx={c.x}
              cy={c.y}
              r="3.5"
              fill="#1d4ed8"
              className="hover:r-5 transition-all"
            />
          ))}
        </svg>
      </div>
      <div className="flex justify-between text-[10px] text-slate-400 border-t border-slate-100 pt-1 font-mono">
        <span>23:00</span>
        <span>21:00</span>
        <span>19:00</span>
        <span>17:00</span>
        <span>15:00</span>
        <span>13:00</span>
        <span>11:00</span>
      </div>
      <p className="text-center text-[10px] text-slate-400 mt-1">
        Time (Per Hour)
      </p>
    </div>
  );
}
```

#### `src/components/common/GaugeChart.jsx`

```js
import React from "react";

export default function GaugeChart({
  value = 12,
  max = 100,
  label = "Battery",
  unit = "°C",
}) {
  const percent = Math.min(Math.max(value / max, 0), 1);
  const radius = 48;
  const stroke = 12;
  const circ = Math.PI * radius;
  const strokeDashoffset = circ - percent * circ;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-36 h-24 overflow-hidden flex items-end justify-center">
        <svg
          width="120"
          height="70"
          viewBox="0 0 120 70"
          className="overflow-visible"
        >
          {/* Gauge Track */}
          <path
            d="M 12 60 A 48 48 0 0 1 108 60"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth={stroke}
            strokeLinecap="round"
          />
          {/* Active Arc */}
          <path
            d="M 12 60 A 48 48 0 0 1 108 60"
            fill="none"
            stroke={value > 45 ? "#f43f5e" : "#f59e0b"}
            strokeWidth={stroke}
            strokeDasharray={circ}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute bottom-1 text-center font-bold text-2xl text-slate-700">
          {value}
          <span className="text-xs font-normal text-slate-400 ml-0.5">
            {unit}
          </span>
        </div>
      </div>
      <span className="text-xs text-slate-500 font-medium mt-1">{label}</span>
    </div>
  );
}
```

#### `src/components/common/SpiroMap.jsx`

```js
import React from "react";

export default function SpiroMap({
  lat = 6.12939,
  lng = 1.205227,
  zoom = 10,
  markers = [],
  showLegend = true,
  height = "100%",
  activeMarker = null,
}) {
  return (
    <div
      className="relative w-full h-full rounded-lg overflow-hidden border border-slate-200 bg-[#e5e3df] shadow-inner"
      style={{ minHeight: height }}
    >
      {/* Real Map Canvas Container (Can be swapped with maplibre-gl instance) */}
      <div
        className="w-full h-full absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "radial-gradient(#d4d0c8 1.5px, transparent 1.5px), linear-gradient(to right, #ece8df 1px, transparent 1px), linear-gradient(to bottom, #ece8df 1px, transparent 1px)",
          backgroundSize: "30px 30px, 60px 60px, 60px 60px",
        }}
      />

      {/* Simulated Roads & Coastlines matching West Africa/Lomé/Cotonou */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 800 500"
        preserveAspectRatio="none"
      >
        {/* Ocean Body */}
        <path
          d="M 0,280 Q 200,290 400,260 T 800,220 L 800,500 L 0,500 Z"
          fill="#93c5fd"
          opacity="0.65"
        />
        {/* Coastal Highway */}
        <path
          d="M 0,270 Q 250,280 430,240 T 800,200"
          stroke="#f59e0b"
          strokeWidth="3"
          fill="none"
          strokeDasharray="6,2"
        />
        {/* Country Borders */}
        <path
          d="M 320,0 L 320,265"
          stroke="#94a3b8"
          strokeWidth="1.5"
          strokeDasharray="4,4"
          fill="none"
        />
        <path
          d="M 480,0 L 480,240"
          stroke="#94a3b8"
          strokeWidth="1.5"
          strokeDasharray="4,4"
          fill="none"
        />
      </svg>

      {/* Center Pin / Interactive Marker */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto">
        <div className="relative flex items-center justify-center">
          <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-emerald-400 opacity-60"></span>
          <div className="relative bg-emerald-500 text-white p-2 rounded-full shadow-lg border-2 border-white">
            <span className="text-sm">⚡</span>
          </div>
        </div>
        {activeMarker && (
          <div className="bg-white px-3 py-1.5 rounded-md shadow-xl border border-slate-200 mt-2 text-xs font-sans text-slate-800 pointer-events-auto whitespace-nowrap">
            <p className="font-bold text-blue-600">{activeMarker.id}</p>
            <p className="text-[10px] text-slate-500">
              Lat: {activeMarker.lat || lat}
            </p>
            <p className="text-[10px] text-slate-500">
              Lng: {activeMarker.lng || lng}
            </p>
          </div>
        )}
      </div>

      {/* MapLibre-style Map Navigation Controls */}
      <div className="absolute top-3 right-3 flex flex-col bg-white rounded-md shadow-md border border-slate-200 overflow-hidden text-slate-600 text-sm font-bold z-10">
        <button className="px-2.5 py-1.5 hover:bg-slate-50 border-b border-slate-200">
          +
        </button>
        <button className="px-2.5 py-1.5 hover:bg-slate-50 border-b border-slate-200">
          -
        </button>
        <button className="px-2.5 py-1 hover:bg-slate-50 text-xs">⤢</button>
      </div>

      {/* Speed Range Legend (Bottom Left - from screenshots) */}
      {showLegend && (
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm p-2.5 rounded-md shadow-lg border border-slate-200 text-[11px] z-10">
          <p className="font-bold text-slate-700 mb-1.5">Speed Range</p>
          <div className="space-y-1 font-mono">
            {[
              { label: "< 20", color: "bg-emerald-700" },
              { label: "40+", color: "bg-emerald-500" },
              { label: "60+", color: "bg-emerald-400" },
              { label: "80+", color: "bg-amber-300" },
              { label: "100+", color: "bg-amber-400" },
              { label: "110+", color: "bg-amber-500" },
              { label: "120+", color: "bg-rose-400" },
              { label: "130+", color: "bg-rose-600" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <span className={`w-3 h-2 rounded-xs ${s.color}`}></span>
                <span className="text-slate-600">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Spiro Watermark Branding */}
      <div className="absolute bottom-2 right-2 text-blue-600 font-extrabold text-sm tracking-tight opacity-70">
        spiro<span className="text-xs font-normal">maps</span>
      </div>
    </div>
  );
}
```

---

### 4. Layout, Navigation, Breadcrumbs & Header (`src/components/layout/`)

#### `src/components/common/Breadcrumbs.jsx`

```js
import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const breadcrumbMap = {
    tracking: "Tracking",
    "vehicle-tracking": "Vehicle Tracking",
    "battery-tracking": "Battery Tracking",
    overview: "Dashboard Overview",
    info: "Vehicle info",
    "battery-info": "Battery Info",
  };

  return (
    <nav className="flex items-center space-x-1.5 text-xs text-slate-500 py-3 px-6 bg-slate-50 border-b border-slate-200">
      <Link to="/overview" className="hover:text-blue-600 font-medium">
        Tracking
      </Link>
      {pathnames.map((segment, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;
        const displayName = breadcrumbMap[segment] || segment;

        return (
          <React.Fragment key={routeTo}>
            <span className="text-slate-400">&gt;</span>
            {isLast ? (
              <span className="text-slate-800 font-semibold">
                {displayName}
              </span>
            ) : (
              <Link to={routeTo} className="hover:text-blue-600">
                {displayName}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
```

#### `src/components/layout/Header.jsx`

```js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Header({ toggleSidebar, isSidebarOpen }) {
  const [lang, setLang] = useState("En");
  const [globalSearch, setGlobalSearch] = useState("");
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!globalSearch.trim()) return;
    // Auto-navigate to vehicle or battery if pattern matches
    if (
      globalSearch.toUpperCase().startsWith("EC") ||
      globalSearch.toUpperCase().startsWith("DR")
    ) {
      navigate(`/tracking/vehicle-tracking/info/${globalSearch.trim()}`);
    } else {
      navigate(`/tracking/battery-tracking`);
    }
  };

  return (
    <header className="h-14 bg-[#1e60f0] text-white flex items-center justify-between px-4 sticky top-0 z-30 shadow-md">
      {/* Left branding & Hamburger */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-1.5 hover:bg-blue-600 rounded-md focus:outline-none transition"
        >
          <span className="text-xl">☰</span>
        </button>
        <div
          className="font-black text-lg tracking-wide flex items-center gap-1 cursor-pointer"
          onClick={() => navigate("/overview")}
        >
          Spiro <span className="font-light text-blue-200">IoTHub</span>
        </div>
      </div>

      {/* Center Global Search Pill Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="flex-1 max-w-xl mx-8 relative"
      >
        <input
          type="text"
          value={globalSearch}
          onChange={(e) => setGlobalSearch(e.target.value)}
          placeholder="Search by Vehicle VIN, IMEI, Battery ID..."
          className="w-full bg-white text-slate-800 text-sm pl-9 pr-4 py-1.5 rounded-full border-none focus:ring-2 focus:ring-blue-300 outline-none shadow-sm"
        />
        <span className="absolute left-3 top-2 text-slate-400 text-xs">🔍</span>
      </form>

      {/* Right Controls: Language, Notification, User Profile */}
      <div className="flex items-center gap-5 text-sm">
        {/* Language switch */}
        <div className="flex items-center gap-1 text-xs">
          <span
            className={lang === "Fr" ? "font-bold underline" : "opacity-75"}
          >
            Fr
          </span>
          <button
            onClick={() => setLang((l) => (l === "En" ? "Fr" : "En"))}
            className="w-8 h-4 bg-blue-700 rounded-full p-0.5 relative transition"
          >
            <div
              className={`w-3 h-3 bg-white rounded-full transition-transform ${lang === "En" ? "translate-x-4" : ""}`}
            />
          </button>
          <span
            className={lang === "En" ? "font-bold underline" : "opacity-75"}
          >
            En
          </span>
        </div>

        {/* Bell icon */}
        <button className="relative hover:opacity-80">
          <span>🔔</span>
          <span className="absolute -top-1 -right-1.5 w-2 h-2 bg-emerald-400 rounded-full"></span>
        </button>

        {/* User Pill Dropdown */}
        <div className="flex items-center gap-2 border-l border-blue-400/40 pl-4">
          <div className="w-7 h-7 bg-blue-300/30 rounded-full flex items-center justify-center font-bold text-xs">
            👤
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xs font-semibold">
              {user?.name || "Super Admin"}
            </span>
            <button
              onClick={logout}
              className="text-[10px] text-blue-200 hover:text-white underline text-left"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
```

#### `src/components/layout/Sidebar.jsx`

```js
import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ isOpen }) {
  const menuItems = [
    { to: "/overview", label: "Dashboard Overview", icon: "🎛️" },
    { to: "/tracking/vehicle-tracking", label: "Vehicle Tracking", icon: "🛵" },
    { to: "/tracking/battery-tracking", label: "Battery Tracking", icon: "🔋" },
    { to: "/vehicles", label: "Vehicles Fleet", icon: "🏍️" },
    { to: "/users", label: "User Management", icon: "👥" },
    { to: "/battery-book", label: "Battery Book", icon: "📖" },
  ];

  return (
    <aside
      className={`bg-white border-r border-slate-200 flex flex-col justify-between transition-all duration-200 select-none z-20 ${
        isOpen ? "w-56" : "w-16"
      }`}
    >
      {/* Nav Link Rail */}
      <nav className="py-4 space-y-1.5">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {isOpen && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer Branding */}
      {isOpen && (
        <div className="p-4 border-t border-slate-100 text-[10px] text-slate-400 text-center">
          Spiro IoT Platform v2.4.1
        </div>
      )}
    </aside>
  );
}
```

#### `src/components/layout/Layout.jsx`

```js
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Breadcrumbs from "../common/Breadcrumbs";

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800 antialiased font-sans">
      <Header
        toggleSidebar={() => setIsSidebarOpen((v) => !v)}
        isSidebarOpen={isSidebarOpen}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="flex-1 flex flex-col overflow-y-auto">
          <Breadcrumbs />
          <div className="p-6 flex-1">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
```

---

### 5. Screens & Visual Views (Matched with Uploaded Screenshots)

#### View 1: Fleet Dashboard Overview (`src/pages/DashboardOverview.jsx`)

_Implements the top-level KPI cards, Donut chart for running/stopped ratio, and SoC distribution bar graph matching image 005._

```js
import React from "react";
import { useApi } from "../hooks/useApi";
import DonutChart from "../components/common/DonutChart";
import BarChart from "../components/common/BarChart";

export default function DashboardOverview() {
  const { data: stats, loading } = useApi("/overview");

  if (loading || !stats) {
    return (
      <div className="p-12 text-center text-slate-400">
        Loading Spiro Fleet Telemetry...
      </div>
    );
  }

  const kpis = [
    {
      title: "CHAP-CHAP",
      count: stats.chapChap,
      today: stats.chapChapToday,
      color: "bg-blue-600",
      icon: "🛵",
    },
    {
      title: "COMMANDO",
      count: stats.commando,
      today: stats.commandoToday,
      color: "bg-emerald-500",
      icon: "🏍️",
    },
    {
      title: "SPIRO VEO",
      count: stats.spiroVeo,
      today: stats.spiroVeoToday,
      color: "bg-amber-500",
      icon: "🛵",
    },
    {
      title: "TOTAL VEHICLES",
      count: stats.totalVehicles,
      color: "bg-sky-500",
      icon: "🔄",
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-slate-800">Dashboard Overview</h2>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.title}
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-slate-400 tracking-wider">
                {kpi.title}
              </p>
              <h3 className="text-3xl font-black text-slate-800 mt-1">
                {kpi.count.toLocaleString()}
              </h3>
              {kpi.today && (
                <span className="inline-block mt-2 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  +{kpi.today} Deployed Today
                </span>
              )}
            </div>
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-xl ${kpi.color}`}
            >
              {kpi.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Section: Vehicle Status Donut & Battery Book SoC Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h4 className="text-sm font-bold text-slate-700 mb-2">
            Vehicle Status
          </h4>
          <DonutChart running={stats.running} stopped={stats.stopped} />
        </div>
        <div className="lg:col-span-8 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h4 className="text-sm font-bold text-slate-700 mb-2">
            Battery Book: SoC Range
          </h4>
          <BarChart data={stats.socDistribution} />
        </div>
      </div>
    </div>
  );
}
```

---

#### View 2: Vehicle Tracking Interactive Map & List (`src/pages/VehicleTracking.jsx`)

_Implements the multi-model filtering tabs (COMMANDO, CHAP CHAP, VEO), online/offline counts, left list drawer, and right geographic coordinate map matching images 002 and 008._

```js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import SpiroMap from "../components/common/SpiroMap";

export default function VehicleTracking() {
  const { data: vehicles = [], loading } = useApi("/vehicles");
  const [selectedCountry, setSelectedCountry] = useState("Togo");
  const [selectedModel, setSelectedModel] = useState("COMMANDO");
  const [searchVin, setSearchVin] = useState("");
  const [activeVehicle, setActiveVehicle] = useState(null);
  const navigate = useNavigate();

  const models = ["COMMANDO", "CHAP CHAP", "VEO"];

  const filteredVehicles = (vehicles || []).filter((v) => {
    const matchCountry =
      selectedCountry === "ALL" || v.country === selectedCountry;
    const matchModel = v.model.toUpperCase() === selectedModel.toUpperCase();
    const matchSearch = v.id.toLowerCase().includes(searchVin.toLowerCase());
    return matchCountry && matchModel && matchSearch;
  });

  const onlineCount = filteredVehicles.filter(
    (v) => v.status === "ONLINE",
  ).length;
  const offlineCount = filteredVehicles.filter(
    (v) => v.status === "OFFLINE",
  ).length;

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-bold text-slate-800">Vehicle Tracking</h2>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-hidden">
        {/* Left Side: Controls & Scrollable Vehicle Feed */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden shadow-sm">
          {/* Country Selector */}
          <div className="bg-blue-600 p-2.5">
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="w-full bg-blue-700 text-white font-semibold text-sm px-3 py-1.5 rounded outline-none cursor-pointer"
            >
              <option value="Togo">Togo</option>
              <option value="Benin">Benin</option>
              <option value="ALL">All Regions</option>
            </select>
          </div>

          {/* Search Box */}
          <div className="p-3 border-b border-slate-100">
            <input
              type="text"
              placeholder="Search by VIN (e.g. EC2832)..."
              value={searchVin}
              onChange={(e) => setSearchVin(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Model Filter Tabs */}
          <div className="grid grid-cols-3 p-2 gap-1 bg-slate-100 border-b border-slate-200 text-xs font-bold">
            {models.map((m) => (
              <button
                key={m}
                onClick={() => setSelectedModel(m)}
                className={`py-1.5 rounded transition ${
                  selectedModel === m
                    ? "bg-blue-600 text-white shadow"
                    : "text-slate-600 hover:bg-slate-200"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Counts Sub-strip */}
          <div className="grid grid-cols-3 text-center py-2 bg-slate-50 border-b border-slate-200 text-xs">
            <div className="border-r border-slate-200">
              <span className="text-[10px] text-slate-400 block font-bold">
                ONLINE
              </span>
              <span className="text-emerald-600 font-extrabold">
                {onlineCount}
              </span>
            </div>
            <div className="border-r border-slate-200">
              <span className="text-[10px] text-slate-400 block font-bold">
                OFFLINE
              </span>
              <span className="text-rose-500 font-extrabold">
                {offlineCount}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold">
                TOTAL
              </span>
              <span className="text-slate-700 font-extrabold">
                {filteredVehicles.length}
              </span>
            </div>
          </div>

          {/* Vehicle List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {loading ? (
              <div className="p-6 text-center text-xs text-slate-400">
                Loading vehicles...
              </div>
            ) : filteredVehicles.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                No vehicles match filters
              </div>
            ) : (
              filteredVehicles.map((veh) => (
                <div
                  key={veh.id}
                  onClick={() => setActiveVehicle(veh)}
                  className={`p-3.5 hover:bg-blue-50/50 cursor-pointer transition flex justify-between items-center ${
                    activeVehicle?.id === veh.id
                      ? "bg-blue-50 border-l-4 border-blue-600"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm text-slate-800">
                        {veh.id}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {veh.model}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-emerald-500 text-xs">▶</span>
                      <span className="text-slate-400 text-xs">🔒</span>
                      <span className="text-[10px] text-slate-400">
                        Last: {veh.lastSeen}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-700">
                      {veh.status}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/tracking/vehicle-tracking/info/${veh.id}`);
                      }}
                      className="text-[11px] text-blue-600 hover:underline font-semibold"
                    >
                      Inspect →
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Map Viewer */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm h-full">
          <SpiroMap
            lat={activeVehicle?.lat || 6.12939}
            lng={activeVehicle?.lng || 1.205227}
            activeMarker={activeVehicle}
          />
        </div>
      </div>
    </div>
  );
}
```

---

#### View 3: Single Vehicle Telemetry & Telematics (`src/pages/VehicleInfo.jsx`)

_Implements the bike model visual card, SOH/SOC KPI metrics, Odometer, Velocity Area graph, and Gauge meter matching images 001 and 003._

```js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import AreaChart from "../components/common/AreaChart";
import GaugeChart from "../components/common/GaugeChart";
import SpiroMap from "../components/common/SpiroMap";

export default function VehicleInfo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: vehicle, loading } = useApi(`/vehicles/${id || "EC2832"}`);

  if (loading || !vehicle) {
    return (
      <div className="p-12 text-center text-slate-400">
        Fetching bike telemetry...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Top Banner & Vehicle Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Vehicle Identity Card */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <span className="text-xs font-mono text-slate-400">
                VIN: {vehicle.id}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-blue-600 text-white">
                {vehicle.model}
              </span>
            </div>
            <div className="my-4 flex justify-center">
              {/* Electric Bike Visual Vector / Render */}
              <div className="w-48 h-28 bg-slate-100 rounded-lg flex items-center justify-center text-5xl shadow-inner">
                🛵
              </div>
            </div>
          </div>

          <div className="space-y-1 text-xs border-t border-slate-100 pt-3 text-slate-600">
            <p>
              <span className="font-semibold text-slate-700">IMEI No:</span>{" "}
              {vehicle.imei}
            </p>
            <p>
              <span className="font-semibold text-slate-700">Battery ID:</span>{" "}
              {vehicle.batteryId}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="font-bold text-emerald-600 text-xs">ONLINE</span>
            </div>
          </div>
        </div>

        {/* Telematics KPI Grid: 2 rows of 3 cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#4361ee] text-white p-4 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">Battery ID</p>
              <p className="text-sm font-mono font-bold mt-2 truncate w-32">
                {vehicle.batteryId}
              </p>
            </div>
            <span className="text-2xl opacity-90">🔋</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">SOH</p>
              <p className="text-3xl font-black mt-1">{vehicle.soh}%</p>
            </div>
            <span className="text-2xl opacity-90">🛡️</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">SOC</p>
              <p className="text-3xl font-black mt-1">{vehicle.soc}%</p>
            </div>
            <span className="text-2xl opacity-90">⚡</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">Odometer</p>
              <p className="text-2xl font-black mt-1">{vehicle.odometer} km</p>
            </div>
            <span className="text-2xl opacity-90">📍</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">
                Available Range
              </p>
              <p className="text-2xl font-black mt-1">
                {vehicle.availableRange}
              </p>
            </div>
            <span className="text-2xl opacity-90">🧭</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">
                Velocity (avg)
              </p>
              <p className="text-2xl font-black mt-1">
                {vehicle.avgVelocity}{" "}
                <span className="text-xs font-normal">m/s</span>
              </p>
            </div>
            <span className="text-2xl opacity-90">⏱️</span>
          </div>
        </div>
      </div>

      {/* Middle Diagnostics: GPS Position Map, Velocity Chart & Temperature Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* GPS Position */}
        <div className="lg:col-span-5 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col h-80">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              GPS Position
            </h4>
            <span className="text-[10px] text-slate-400">
              Lat: {vehicle.lat}, Lng: {vehicle.lng}
            </span>
          </div>
          <div className="flex-1 overflow-hidden rounded">
            <SpiroMap
              lat={vehicle.lat}
              lng={vehicle.lng}
              showLegend={true}
              activeMarker={vehicle}
            />
          </div>
        </div>

        {/* Velocity Plot */}
        <div className="lg:col-span-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col h-80 justify-between">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">
            Velocity (m/s)
          </h4>
          <AreaChart points={vehicle.velocityPoints} />
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Ignition State:</span>
            <span
              className={`px-2 py-0.5 rounded font-bold ${vehicle.ignition === "ON" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}
            >
              {vehicle.ignition}
            </span>
          </div>
        </div>

        {/* Temperature & Battery Coordinates */}
        <div className="lg:col-span-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col h-80 justify-between">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">
            Average Temperature
          </h4>
          <GaugeChart value={vehicle.temp} max={80} label="Battery Temp" />
          <div className="bg-slate-50 p-2.5 rounded-lg space-y-1 text-[11px] text-slate-600 font-mono">
            <p>Latitude: {vehicle.lat}</p>
            <p>Longitude: {vehicle.lng}</p>
            <p className="text-blue-600 font-bold">
              {vehicle.id} : {vehicle.soc}% SOC
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

#### View 4: Battery Tracking Telemetry Table (`src/pages/BatteryTracking.jsx`)

_Implements the online/offline battery KPI counters, dense data table with status indicators, pack voltage, current, temperatures, cycle counts, search and sorting matching image 006._

```js
import React from "react";
import { useNavigate } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { useTableSortFilter } from "../hooks/useTableSortFilter";

export default function BatteryTracking() {
  const { data: rawBatteries = [], loading, refetch } = useApi("/batteries");
  const navigate = useNavigate();

  const {
    data: batteries,
    search,
    setSearch,
    sortKey,
    sortDirection,
    handleSort,
    filters,
    setFilter,
  } = useTableSortFilter(rawBatteries || [], {
    searchKeys: ["id", "status", "packVoltage"],
    defaultSortKey: "cycleCount",
    defaultDirection: "desc",
    initialFilters: { country: "Benin" },
  });

  const onlineCount = rawBatteries.filter((b) => b.status === "ONLINE").length;
  const offlineCount = rawBatteries.filter(
    (b) => b.status === "OFFLINE",
  ).length;

  return (
    <div className="space-y-5">
      {/* Top Banner & Country Selector */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Battery Tracking</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Country</span>
          <select
            value={filters.country}
            onChange={(e) => setFilter("country", e.target.value)}
            className="bg-[#1e60f0] text-white text-xs font-semibold px-3 py-1.5 rounded-md outline-none cursor-pointer"
          >
            <option value="Benin">Benin</option>
            <option value="Togo">Togo</option>
            <option value="ALL">All Regions</option>
          </select>
        </div>
      </div>

      {/* 3 Status KPI Banners */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🔋</span>
            <div>
              <span className="text-[10px] font-bold text-slate-400 block tracking-wider">
                ONLINE
              </span>
              <span className="text-2xl font-black text-slate-800">
                {onlineCount}
              </span>
            </div>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🪫</span>
            <div>
              <span className="text-[10px] font-bold text-slate-400 block tracking-wider">
                OFFLINE
              </span>
              <span className="text-2xl font-black text-slate-800">
                {offlineCount}
              </span>
            </div>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">⚡</span>
            <div>
              <span className="text-[10px] font-bold text-slate-400 block tracking-wider">
                TOTAL
              </span>
              <span className="text-2xl font-black text-slate-800">
                {rawBatteries.length}
              </span>
            </div>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
        </div>
      </div>

      {/* Search Bar & Actions */}
      <div className="flex flex-wrap gap-2 items-center justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex-1 max-w-md">
          <input
            type="text"
            placeholder="Enter Battery ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-1.5 rounded-lg transition">
            SEARCH
          </button>
          <button
            onClick={refetch}
            className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg border border-slate-200"
            title="Refresh"
          >
            🔄
          </button>
          <button
            className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg border border-slate-200"
            title="Export CSV"
          >
            📥
          </button>
        </div>
      </div>

      {/* Dense Battery Data Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#1e60f0] text-white select-none">
              <tr>
                {[
                  { key: "id", label: "Battery ID" },
                  { key: "status", label: "Status" },
                  { key: "soc", label: "SOC" },
                  { key: "packVoltage", label: "Pack Voltage" },
                  { key: "current", label: "Current" },
                  { key: "temp1", label: "Battery Temp 1" },
                  { key: "temp2", label: "Battery Temp 2" },
                  { key: "cycleCount", label: "Cycle Count" },
                  { key: "soh", label: "SOH" },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="py-3 px-3.5 font-semibold text-slate-100 cursor-pointer hover:bg-blue-700 transition"
                  >
                    <div className="flex items-center gap-1">
                      <span>{col.label}</span>
                      {sortKey === col.key && (
                        <span>{sortDirection === "asc" ? "▲" : "▼"}</span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan="9" className="text-center py-8 text-slate-400">
                    Loading battery packs...
                  </td>
                </tr>
              ) : batteries.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-8 text-slate-400">
                    No batteries found
                  </td>
                </tr>
              ) : (
                batteries.map((bat) => (
                  <tr
                    key={bat.id}
                    onClick={() =>
                      navigate(`/tracking/battery-tracking/info/${bat.id}`)
                    }
                    className="hover:bg-blue-50/50 cursor-pointer transition"
                  >
                    <td className="py-3 px-3.5 font-mono font-bold text-blue-600 hover:underline">
                      {bat.id}
                    </td>
                    <td className="py-3 px-3.5">
                      <span className="flex items-center gap-1.5">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${bat.status === "ONLINE" ? "bg-emerald-500" : "bg-rose-500"}`}
                        ></span>
                      </span>
                    </td>
                    <td className="py-3 px-3.5 font-bold">{bat.soc}%</td>
                    <td className="py-3 px-3.5 font-mono">{bat.packVoltage}</td>
                    <td className="py-3 px-3.5 font-mono text-slate-500">
                      {bat.current}
                    </td>
                    <td className="py-3 px-3.5">{bat.temp1}</td>
                    <td className="py-3 px-3.5">{bat.temp2}</td>
                    <td className="py-3 px-3.5 font-mono">{bat.cycleCount}</td>
                    <td className="py-3 px-3.5 font-bold">{bat.soh}%</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
```

---

#### View 5: Battery Info & Historical Diagnostics (`src/pages/BatteryInfo.jsx`)

_Implements side KPI tiles (Voltage, Current, Temps, SOH, SOC), detailed telemetry table, historical boundaries, and live geolocation pin matching image 007._

```js
import React from "react";
import { useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import SpiroMap from "../components/common/SpiroMap";

export default function BatteryInfo() {
  const { id } = useParams();
  const { data: battery, loading } = useApi(
    `/batteries/${id || "7227AB1LBPB2584"}`,
  );

  if (loading || !battery) {
    return (
      <div className="p-12 text-center text-slate-400">
        Loading battery profile...
      </div>
    );
  }

  const verticalKpis = [
    {
      label: "Voltage",
      value: battery.packVoltage,
      icon: "⚡",
      color: "bg-sky-50 text-sky-600 border-sky-200",
    },
    {
      label: "Current",
      value: battery.current,
      icon: "🔌",
      color: "bg-orange-50 text-orange-600 border-orange-200",
    },
    {
      label: "Battery Temperature 1",
      value: battery.temp1,
      icon: "🌡️",
      color: "bg-purple-50 text-purple-600 border-purple-200",
    },
    {
      label: "Battery Temperature 2",
      value: battery.temp2,
      icon: "🌡️",
      color: "bg-teal-50 text-teal-600 border-teal-200",
    },
    {
      label: "SOH",
      value: `${battery.soh}`,
      icon: "🛡️",
      color: "bg-rose-50 text-rose-600 border-rose-200",
    },
    {
      label: "SOC",
      value: `${battery.soc}%`,
      icon: "🔋",
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Header & Export button */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Battery Info</h2>
        <button className="bg-[#1e60f0] text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-blue-700 transition flex items-center gap-1">
          <span>📥</span> Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Stacked KPI Tiles */}
        <div className="lg:col-span-2 space-y-3">
          {verticalKpis.map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg border ${kpi.color}`}
              >
                {kpi.icon}
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">
                  {kpi.label}
                </p>
                <p className="text-sm font-black text-slate-800">{kpi.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Center Column: Battery Details Table */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-[#1e60f0] text-white p-3 font-bold text-sm">
            Battery Details
          </div>
          <div className="p-4 divide-y divide-slate-100 text-xs space-y-2">
            {[
              { label: "Battery ID", value: battery.id },
              { label: "Battery Status", value: battery.status },
              { label: "Charging", value: String(battery.charging) },
              { label: "Cycle Count", value: battery.cycleCount },
              { label: "Battery Software Version", value: battery.firmware },
              { label: "Latitude", value: battery.lat },
              { label: "Longitude", value: battery.lng },
              { label: "Last Updated Time", value: battery.updatedAt },
            ].map((row) => (
              <div key={row.label} className="flex justify-between py-2">
                <span className="text-slate-500 font-medium">{row.label}</span>
                <span className="font-bold text-slate-800 text-right">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Third Column: Battery History */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-[#1e60f0] text-white p-3 font-bold text-sm">
            Battery History
          </div>
          <div className="p-4 divide-y divide-slate-100 text-xs space-y-2">
            {[
              {
                label: "Maximum Discharge Current",
                value: battery.history?.maxDischargeCurrent,
              },
              {
                label: "Maximum Charge Current",
                value: battery.history?.maxChargeCurrent,
              },
              {
                label: "Maximum Cell Voltage",
                value: battery.history?.maxCellVoltage,
              },
              {
                label: "Minimum Cell Voltage",
                value: battery.history?.minCellVoltage,
              },
              { label: "Maximum Temperature", value: battery.history?.maxTemp },
              { label: "Minimum Temperature", value: battery.history?.minTemp },
            ].map((row) => (
              <div key={row.label} className="flex justify-between py-2">
                <span className="text-slate-500 font-medium">{row.label}</span>
                <span className="font-bold text-slate-800 text-right">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Geographic Cell Location */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[520px]">
          <div className="p-3 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-700">
            Current Battery GPS Beacon
          </div>
          <div className="flex-1">
            <SpiroMap
              lat={battery.lat}
              lng={battery.lng}
              showLegend={false}
              activeMarker={battery}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

#### View 6: Login & RBAC Authentication (`src/pages/Login.jsx`)

```js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      await login(username, password);
      navigate("/overview");
    } catch (error) {
      setErr(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1e60f0] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 text-blue-600 rounded-full text-2xl mb-2 font-black">
            ⚡
          </div>
          <h2 className="text-2xl font-black text-slate-800">Spiro IoTHub</h2>
          <p className="text-xs text-slate-400 mt-1">
            Smart Electric Fleet Telematics Platform
          </p>
        </div>

        {err && (
          <div className="mb-4 bg-rose-50 text-rose-600 text-xs p-3 rounded-lg border border-rose-200 font-medium">
            {err}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1e60f0] text-white py-2.5 rounded-lg text-sm font-bold shadow hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Sign In to Portal"}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-400">
          Demo Access: <span className="font-mono text-blue-600">admin</span> /{" "}
          <span className="font-mono text-blue-600">admin123</span>
        </div>
      </div>
    </div>
  );
}
```

---

### 6. App Root Routing & Guarding (`src/App.jsx` & `src/main.jsx`)

#### `src/App.jsx`

```js
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/layout/Layout";
import Login from "./pages/Login";
import DashboardOverview from "./pages/DashboardOverview";
import VehicleTracking from "./pages/VehicleTracking";
import VehicleInfo from "./pages/VehicleInfo";
import BatteryTracking from "./pages/BatteryTracking";
import BatteryInfo from "./pages/BatteryInfo";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/overview" replace />} />
        <Route path="overview" element={<DashboardOverview />} />

        {/* Vehicle routes */}
        <Route path="tracking/vehicle-tracking" element={<VehicleTracking />} />
        <Route
          path="tracking/vehicle-tracking/info/:id"
          element={<VehicleInfo />}
        />
        <Route path="vehicles" element={<VehicleTracking />} />

        {/* Battery routes */}
        <Route path="tracking/battery-tracking" element={<BatteryTracking />} />
        <Route
          path="tracking/battery-tracking/info/:id"
          element={<BatteryInfo />}
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/overview" replace />} />
      </Route>
    </Routes>
  );
}
```

#### `src/main.jsx`

```js
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import App from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
```

#### `src/styles.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --spiro-blue: #1e60f0;
  --spiro-lime: #22c55e;
  --spiro-coral: #f87171;
  --spiro-amber: #f59e0b;
}

body {
  margin: 0;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial,
    sans-serif;
  background-color: #f8fafc;
  color: #1e293b;
}

/* Custom scrollbars matching the dark/blue theme */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #f1f5f9;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
```

---

### Step-by-Step Run Instructions

1. **Initialize Project:**

```bash
npm create vite@latest spiro-iothub -- --template react
cd spiro-iothub
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

```

1. In `tailwind.config.js`, configure content paths:

```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
```

1. Copy the code files into the designated `src/` directories.
2. Run the development server:

```bash
npm run dev

```

1. Navigate to `http://localhost:5173`. Log in using `admin` / `admin123`.

This application replicates the **Spiro IoTHub** visual language and user flows:

- **Brand styling**: Spiro electric blue headers, lime/coral KPI states, and light gray map canvas.
- **Telematics visualizations**: Area speed trends, Donut running/stopped counts, and half-radial battery temperature gauges.
- **Component-driven architecture**: Custom hooks (`useApi`, `useTableSortFilter`, `useDebounce`), resilient route handling, interceptor-driven mock API layer, and dense data tables.
