# Updated Mock Database & API Routes (src/api/mockAdapter.js)

Here is the updated implementation adding **Trip History Route Playback** (with a timeline scrubber, speed multiplier, and moving vehicle pin), **Real-Time Geofencing & Polygon Breach Alerts**, and **Remote Vehicle Lock/Unlock OTA Controls** (with simulated command delays and confirmation dialogs).

---

### 1. Updated Mock Database & API Routes (`src/api/mockAdapter.js`)

Add historical waypoints, geofence polygons, and remote command action handlers:

```javascript
// Append to MOCK_DATABASE in src/api/mockAdapter.js

// Geofence polygon for Lomé City Operational Perimeter
export const GEOFENCE_PERIMETERS = [
  {
    id: "gf-lome-core",
    name: "Lomé Urban Zone (Authorized)",
    color: "#3b82f6",
    // Polygon vertices: [lat, lng]
    coordinates: [
      [6.1, 1.15],
      [6.2, 1.15],
      [6.22, 1.28],
      [6.11, 1.27],
    ],
  },
];

// High-resolution GPS route history for playback (EC2832)
export const VEHICLE_TRIP_HISTORY = [
  { timestamp: "08:00", lat: 6.125, lng: 1.18, speed: 0, soc: 92, temp: 28 },
  { timestamp: "08:15", lat: 6.132, lng: 1.192, speed: 28, soc: 89, temp: 31 },
  { timestamp: "08:30", lat: 6.145, lng: 1.205, speed: 44, soc: 83, temp: 35 },
  { timestamp: "08:45", lat: 6.16, lng: 1.221, speed: 52, soc: 78, temp: 39 },
  { timestamp: "09:00", lat: 6.182, lng: 1.238, speed: 38, soc: 74, temp: 42 },
  { timestamp: "09:15", lat: 6.205, lng: 1.25, speed: 46, soc: 69, temp: 45 },
  { timestamp: "09:30", lat: 6.23, lng: 1.265, speed: 58, soc: 63, temp: 48 }, // Breaches geofence lat > 6.22
  { timestamp: "09:45", lat: 6.21, lng: 1.255, speed: 32, soc: 59, temp: 44 },
  { timestamp: "10:00", lat: 6.185, lng: 1.23, speed: 18, soc: 55, temp: 39 },
  { timestamp: "10:15", lat: 6.15, lng: 1.21, speed: 0, soc: 54, temp: 34 },
];

// Helper: Ray-casting algorithm to test if vehicle is inside polygon geofence
export function isPointInsidePolygon(point, polygon) {
  const [lat, lng] = point;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0],
      yi = polygon[i][1];
    const xj = polygon[j][0],
      yj = polygon[j][1];
    const intersect =
      yi > lng !== yj > lng && lat < ((xj - xi) * (lng - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// In handleMockRequest(config):
// Add these handling routes:
// 1. GET /vehicles/:id/history -> return VEHICLE_TRIP_HISTORY
// 2. GET /geofences -> return GEOFENCE_PERIMETERS
// 3. POST /vehicles/:id/command -> toggle locked/immobilized state with a 600ms latency
```

---

### 2. Upgraded Map Canvas (`src/components/common/SpiroMap.jsx`)

Updates the custom SVG/Canvas map component to render:

- Geofence boundary overlays with warning strokes.
- Historical polyline track with breadcrumb points.
- Live-moving active marker during playback.

```js
import React from "react";

export default function SpiroMap({
  lat = 6.12939,
  lng = 1.205227,
  activeMarker = null,
  routeHistory = [],
  currentPlaybackIndex = null,
  geofence = null,
  geofenceAlert = false,
  showLegend = true,
  height = "100%",
}) {
  // Convert lat/lng to normalized SVG coordinate space (approx bounds: lat 6.08 to 6.25, lng 1.14 to 1.30)
  const mapCoordsToSvg = (pLat, pLng) => {
    const minLat = 6.08,
      maxLat = 6.26;
    const minLng = 1.14,
      maxLng = 1.3;
    const x = ((pLng - minLng) / (maxLng - minLng)) * 800;
    const y = 500 - ((pLat - minLat) / (maxLat - minLat)) * 500;
    return {
      x: Math.max(20, Math.min(780, x)),
      y: Math.max(20, Math.min(480, y)),
    };
  };

  // Build SVG polygon string for geofence
  const geofencePointsSvg = geofence?.coordinates
    ? geofence.coordinates
        .map(([pLat, pLng]) => {
          const { x, y } = mapCoordsToSvg(pLat, pLng);
          return `${x},${y}`;
        })
        .join(" ")
    : "";

  // Build polyline path for historical route
  const routePointsSvg = routeHistory
    .map((wp) => {
      const { x, y } = mapCoordsToSvg(wp.lat, wp.lng);
      return `${x},${y}`;
    })
    .join(" ");

  // Current vehicle playback coordinate
  const currentCoord =
    currentPlaybackIndex !== null && routeHistory[currentPlaybackIndex]
      ? routeHistory[currentPlaybackIndex]
      : { lat, lng };

  const currentMarkerSvgPos = mapCoordsToSvg(
    currentCoord.lat,
    currentCoord.lng,
  );

  return (
    <div
      className="relative w-full h-full rounded-lg overflow-hidden border border-slate-200 bg-[#e6e4df] shadow-inner"
      style={{ minHeight: height }}
    >
      {/* Real Map Canvas Grid */}
      <div
        className="w-full h-full absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(#cfcbbf 1.5px, transparent 1.5px), linear-gradient(to right, #ece8df 1px, transparent 1px), linear-gradient(to bottom, #ece8df 1px, transparent 1px)",
          backgroundSize: "30px 30px, 60px 60px, 60px 60px",
        }}
      />

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 800 500"
        preserveAspectRatio="none"
      >
        {/* Ocean Body */}
        <path
          d="M 0,380 Q 250,390 500,340 T 800,310 L 800,500 L 0,500 Z"
          fill="#93c5fd"
          opacity="0.6"
        />

        {/* Geofence Perimeter Zone */}
        {geofencePointsSvg && (
          <polygon
            points={geofencePointsSvg}
            fill={
              geofenceAlert
                ? "rgba(239, 68, 68, 0.15)"
                : "rgba(59, 130, 246, 0.12)"
            }
            stroke={geofenceAlert ? "#ef4444" : "#2563eb"}
            strokeWidth="2.5"
            strokeDasharray={geofenceAlert ? "6,4" : "none"}
            className="transition-colors duration-300"
          />
        )}

        {/* Historical Route Trail */}
        {routePointsSvg && (
          <polyline
            points={routePointsSvg}
            fill="none"
            stroke="#475569"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.75"
          />
        )}

        {/* Traveled Waypoints Dots */}
        {routeHistory.map((wp, idx) => {
          const { x, y } = mapCoordsToSvg(wp.lat, wp.lng);
          const isPassed =
            currentPlaybackIndex !== null && idx <= currentPlaybackIndex;
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={isPassed ? 4 : 2.5}
              fill={isPassed ? "#2563eb" : "#94a3b8"}
            />
          );
        })}
      </svg>

      {/* Moving Vehicle Marker Pin */}
      <div
        className="absolute transition-all duration-200 pointer-events-auto flex flex-col items-center"
        style={{
          left: `${(currentMarkerSvgPos.x / 800) * 100}%`,
          top: `${(currentMarkerSvgPos.y / 500) * 100}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div className="relative flex items-center justify-center">
          <span
            className={`animate-ping absolute inline-flex h-8 w-8 rounded-full opacity-60 ${geofenceAlert ? "bg-rose-500" : "bg-emerald-400"}`}
          ></span>
          <div
            className={`relative text-white p-2 rounded-full shadow-lg border-2 border-white ${geofenceAlert ? "bg-rose-600" : "bg-emerald-600"}`}
          >
            <span className="text-xs">{geofenceAlert ? "⚠️" : "⚡"}</span>
          </div>
        </div>

        {/* Real-time Marker Tooltip */}
        <div className="bg-white/95 backdrop-blur-md px-2.5 py-1 rounded shadow-md border border-slate-200 text-[10px] font-mono mt-1 whitespace-nowrap text-slate-800">
          <span className="font-bold text-blue-600">
            {activeMarker?.id || "EC2832"}
          </span>{" "}
          | {currentCoord.speed ?? activeMarker?.avgVelocity ?? 0} km/h
        </div>
      </div>

      {/* Geofence Breach Banner */}
      {geofenceAlert && (
        <div className="absolute top-3 left-3 bg-rose-600 text-white px-3 py-1.5 rounded-md shadow-lg flex items-center gap-2 text-xs font-bold animate-pulse z-20">
          <span>🚨 GEOFENCE BREACH:</span>
          <span className="font-normal text-[11px]">
            Vehicle has exited {geofence?.name}
          </span>
        </div>
      )}

      {/* Controls */}
      <div className="absolute top-3 right-3 flex flex-col bg-white rounded-md shadow border border-slate-200 overflow-hidden text-slate-600 text-xs font-bold z-10">
        <button className="px-2.5 py-1.5 hover:bg-slate-50 border-b border-slate-200">
          +
        </button>
        <button className="px-2.5 py-1.5 hover:bg-slate-50 border-b border-slate-200">
          -
        </button>
      </div>

      {showLegend && (
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm p-2 rounded border border-slate-200 text-[10px] z-10">
          <span className="font-bold text-slate-700 block mb-1">Status</span>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>{" "}
            Normal
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 ml-1"></span>{" "}
            Breach
          </div>
        </div>
      )}
    </div>
  );
}
```

---

### 3. Trip History Playback Control Bar (`src/components/telemetry/TripPlaybackBar.jsx`)

Controls route replay with play/pause, scrub slider, 1x/2x/4x speed toggle, and telemetry readout.

```js
import React, { useEffect } from "react";

export default function TripPlaybackBar({
  tripData = [],
  currentIndex,
  onChangeIndex,
  isPlaying,
  setIsPlaying,
  speed,
  setSpeed,
}) {
  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        onChangeIndex((prev) => {
          if (prev >= tripData.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / speed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, speed, tripData.length, onChangeIndex, setIsPlaying]);

  const currentPoint = tripData[currentIndex] || tripData[0];

  return (
    <div className="bg-slate-900 text-white p-3.5 rounded-xl shadow-lg border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Play/Pause & Speed Buttons */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            if (currentIndex >= tripData.length - 1) onChangeIndex(0);
            setIsPlaying(!isPlaying);
          }}
          className="w-9 h-9 flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-500 transition text-sm font-bold shadow"
        >
          {isPlaying ? "⏸" : "▶"}
        </button>

        <div className="flex bg-slate-800 rounded-lg p-0.5 text-xs font-semibold">
          {[1, 2, 4].map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-2 py-1 rounded transition ${
                speed === s
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Range Scrubber */}
      <div className="flex-1 w-full flex items-center gap-3">
        <span className="text-xs font-mono text-slate-400">
          {tripData[0]?.timestamp || "00:00"}
        </span>
        <input
          type="range"
          min="0"
          max={tripData.length - 1}
          value={currentIndex}
          onChange={(e) => onChangeIndex(Number(e.target.value))}
          className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <span className="text-xs font-mono text-slate-400">
          {tripData[tripData.length - 1]?.timestamp || "00:00"}
        </span>
      </div>

      {/* Instantaneous Sensor Metrics Readout */}
      <div className="flex items-center gap-4 text-xs font-mono border-l border-slate-700 pl-4">
        <div>
          <span className="text-[10px] text-slate-400 block">TIME</span>
          <span className="font-bold text-white">
            {currentPoint?.timestamp}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 block">SPEED</span>
          <span className="font-bold text-emerald-400">
            {currentPoint?.speed} km/h
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 block">SOC</span>
          <span className="font-bold text-amber-400">{currentPoint?.soc}%</span>
        </div>
      </div>
    </div>
  );
}
```

---

### 4. Remote Vehicle Lock/Unlock OTA Control Panel (`src/components/telemetry/RemoteOtaControls.jsx`)

Implements vehicle engine immobilizer, remote reboot, and emergency alarm with modal confirmation and command queue simulation.

```js
import React, { useState } from "react";

export default function RemoteOtaControls({
  vehicleId,
  currentIgnition,
  onCommandExecuted,
}) {
  const [isLocked, setIsLocked] = useState(currentIgnition === "OFF");
  const [isPending, setIsPending] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null); // 'LOCK' | 'UNLOCK' | 'REBOOT'

  const executeOtaCommand = (actionType) => {
    setIsPending(true);
    setConfirmAction(null);

    // Simulate OTA payload dispatch to MQTT / LoRaWAN gateway
    setTimeout(() => {
      setIsPending(false);
      if (actionType === "LOCK") setIsLocked(true);
      if (actionType === "UNLOCK") setIsLocked(false);
      if (onCommandExecuted) {
        onCommandExecuted(actionType);
      }
    }, 1200);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">
          Remote OTA Telematics Command
        </h4>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            isLocked
              ? "bg-rose-100 text-rose-700"
              : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {isLocked ? "ENGINE IMMOBILIZED" : "VEHICLE ACTIVE"}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {isLocked ? (
          <button
            disabled={isPending}
            onClick={() => setConfirmAction("UNLOCK")}
            className="py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition disabled:opacity-50"
          >
            🔓 Remote Unlock
          </button>
        ) : (
          <button
            disabled={isPending}
            onClick={() => setConfirmAction("LOCK")}
            className="py-2.5 px-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition disabled:opacity-50"
          >
            🔒 Immobilize Engine
          </button>
        )}

        <button
          disabled={isPending}
          onClick={() => setConfirmAction("REBOOT")}
          className="py-2.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition disabled:opacity-50"
        >
          🔄 BMS Reboot
        </button>

        <button
          disabled={isPending}
          onClick={() => alert(`Honk/Blink command sent to ${vehicleId}`)}
          className="py-2.5 px-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-xs flex items-center justify-center gap-1.5 transition disabled:opacity-50"
        >
          📢 Ping Horn
        </button>
      </div>

      {isPending && (
        <div className="mt-2 text-center text-xs text-blue-600 font-medium animate-pulse">
          Sending authenticated OTA command packet to Gateway...
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmAction && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 text-left">
            <h3 className="font-bold text-slate-800 text-sm">
              Confirm {confirmAction} Command
            </h3>
            <p className="text-xs text-slate-500 mt-2">
              Are you sure you want to broadcast an immediate{" "}
              <b>{confirmAction}</b> instruction to vehicle{" "}
              <span className="font-mono text-blue-600">{vehicleId}</span>?
            </p>
            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => setConfirmAction(null)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={() => executeOtaCommand(confirmAction)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700"
              >
                Confirm & Dispatch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
```

---

### 5. Unified Integration into `VehicleInfo.jsx`

Integrates the **Route History**, **Geofence evaluation**, and **OTA Controls** directly on the Vehicle Telemetry screen:

```js
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import SpiroMap from "../components/common/SpiroMap";
import TripPlaybackBar from "../components/telemetry/TripPlaybackBar";
import RemoteOtaControls from "../components/telemetry/RemoteOtaControls";
import AreaChart from "../components/common/AreaChart";
import GaugeChart from "../components/common/GaugeChart";
import {
  VEHICLE_TRIP_HISTORY,
  GEOFENCE_PERIMETERS,
  isPointInsidePolygon,
} from "../api/mockAdapter";

export default function VehicleInfo() {
  const { id } = useParams();
  const vehicleId = id || "EC2832";
  const { data: vehicle, loading } = useApi(`/vehicles/${vehicleId}`);

  // Playback States
  const [playbackIndex, setPlaybackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  if (loading || !vehicle) {
    return (
      <div className="p-12 text-center text-slate-400">
        Loading Telemetry & Sensors...
      </div>
    );
  }

  // Evaluate Geofence Breach dynamically based on current playback point
  const currentPoint = VEHICLE_TRIP_HISTORY[playbackIndex] || {
    lat: vehicle.lat,
    lng: vehicle.lng,
  };
  const currentGeofence = GEOFENCE_PERIMETERS[0];
  const isInside = isPointInsidePolygon(
    [currentPoint.lat, currentPoint.lng],
    currentGeofence.coordinates,
  );
  const isGeofenceAlert = !isInside;

  return (
    <div className="space-y-5">
      {/* Top Banner KPI Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Vehicle Identity & Model */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-mono text-slate-400">
                VIN: {vehicle.id}
              </span>
              <h3 className="text-xl font-black text-slate-800">
                {vehicle.model}
              </h3>
            </div>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-blue-600 text-white">
              {vehicle.status}
            </span>
          </div>

          <div className="my-3 flex justify-center text-5xl">🛵</div>

          <div className="space-y-1 text-xs border-t border-slate-100 pt-3 text-slate-600">
            <p>
              <span className="font-semibold text-slate-700">IMEI:</span>{" "}
              {vehicle.imei}
            </p>
            <p>
              <span className="font-semibold text-slate-700">Battery:</span>{" "}
              {vehicle.batteryId}
            </p>
          </div>
        </div>

        {/* Live KPIs */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-[#4361ee] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">SOH</p>
              <p className="text-3xl font-black mt-1">{vehicle.soh}%</p>
            </div>
            <span className="text-2xl">🛡️</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">SOC</p>
              <p className="text-3xl font-black mt-1">
                {currentPoint.soc ?? vehicle.soc}%
              </p>
            </div>
            <span className="text-2xl">⚡</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">
                Current Speed
              </p>
              <p className="text-2xl font-black mt-1">
                {currentPoint.speed ?? vehicle.avgVelocity} km/h
              </p>
            </div>
            <span className="text-2xl">⏱️</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">Odometer</p>
              <p className="text-2xl font-black mt-1">{vehicle.odometer} km</p>
            </div>
            <span className="text-2xl">📍</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">
                Available Range
              </p>
              <p className="text-2xl font-black mt-1">
                {vehicle.availableRange}
              </p>
            </div>
            <span className="text-2xl">🧭</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">
                Geofence Status
              </p>
              <p
                className={`text-sm font-bold mt-1 ${isGeofenceAlert ? "text-rose-300" : "text-emerald-300"}`}
              >
                {isGeofenceAlert ? "OUT OF BOUNDS" : "AUTHORIZED"}
              </p>
            </div>
            <span className="text-2xl">{isGeofenceAlert ? "⚠️" : "✅"}</span>
          </div>
        </div>
      </div>

      {/* OTA Remote Command Strip */}
      <RemoteOtaControls
        vehicleId={vehicle.id}
        currentIgnition={vehicle.ignition}
        onCommandExecuted={(cmd) =>
          console.log(`Dispatched ${cmd} to ${vehicle.id}`)
        }
      />

      {/* Map View with Geofencing & Moving Replay Marker */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col h-[420px]">
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">
            Live GPS & Geofence Boundary
          </h4>
          <span className="text-xs text-slate-400 font-mono">
            Lat: {currentPoint.lat}, Lng: {currentPoint.lng}
          </span>
        </div>
        <div className="flex-1 overflow-hidden rounded-lg">
          <SpiroMap
            lat={currentPoint.lat}
            lng={currentPoint.lng}
            activeMarker={vehicle}
            routeHistory={VEHICLE_TRIP_HISTORY}
            currentPlaybackIndex={playbackIndex}
            geofence={currentGeofence}
            geofenceAlert={isGeofenceAlert}
          />
        </div>
      </div>

      {/* Trip Replay Timeline Control Bar */}
      <TripPlaybackBar
        tripData={VEHICLE_TRIP_HISTORY}
        currentIndex={playbackIndex}
        onChangeIndex={setPlaybackIndex}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        speed={playbackSpeed}
        setSpeed={setPlaybackSpeed}
      />

      {/* Additional Telemetry Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
            Historical Velocity Profile
          </h4>
          <AreaChart points={vehicle.velocityPoints} />
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-2 self-start">
            BMS Battery Temperature
          </h4>
          <GaugeChart
            value={currentPoint.temp ?? vehicle.temp}
            max={80}
            label="Temperature"
          />
        </div>
      </div>
    </div>
  );
}
```
