# Real-Time WebSocket/SSE Stream & Mock Telemetry Simulator (src/hooks/useTelemetryStream.js

Here is the complete implementation incorporating these enterprise fleet operations modules into the Spiro IoTHub codebase:

- **Live WebSocket / SSE Simulation Feed:** Real-time event streaming updating GPS coordinates, velocity, packet logs, and fault triggers without manual polling.
- **Thermal Runaway & Fault Alarm Audio/Visual Engine:** Configurable voltage/temperature safety boundaries triggering top-bar warnings and chime sounds.
- **Battery Swapping Station Network & Grid Map:** Live cabinet station map layer tracking available charged packs versus empty charging slots.
- **Battery Degradation & Retirement Curves:** SOH (%) degradation vs. charge cycle count projections.
- **Predictive Maintenance & Driver KYC Drawer:** Rider profile association, daily earnings, battery assignment, and mechanical brake/tire health flags.
- **Audit Trail & System Security Log:** Non-repudiation administrative logs recording user actions, immobilizer dispatches, and BMS parameter changes.

---

### 1. Real-Time WebSocket/SSE Stream & Mock Telemetry Simulator (`src/hooks/useTelemetryStream.js`)

```javascript
import { useState, useEffect, useRef, useCallback } from "react";

// Simulated WebSocket / SSE Stream Manager
export function useTelemetryStream(vehicleId, options = {}) {
  const [liveData, setLiveData] = useState(null);
  const [packetLogs, setPacketLogs] = useState([]);
  const [criticalAlarm, setCriticalAlarm] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const audioContextRef = useRef(null);

  // Play audio chime for thermal runaway or critical alerts
  const triggerAlarmChime = useCallback(() => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (
          window.AudioContext || window.webkitAudioContext
        )();
      }
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(880, ctx.currentTime); // 880Hz warning
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      console.warn("Audio alert unavailable", e);
    }
  }, []);

  useEffect(() => {
    setIsConnected(true);

    // Simulate incoming MQTT/SSE packets every 1.5 seconds
    const interval = setInterval(() => {
      const now = new Date();
      const timestamp = now.toTimeString().split(" ")[0];

      // Jitter calculation
      const tempDelta = (Math.random() * 2 - 0.8).toFixed(1);
      const simulatedTemp = Math.min(
        68,
        Math.max(28, 38 + parseFloat(tempDelta)),
      );
      const simulatedVoltageImbalance = (Math.random() * 220).toFixed(0); // mV

      const packet = {
        vehicleId,
        timestamp,
        lat: 6.135 + (Math.random() - 0.5) * 0.005,
        lng: 1.215 + (Math.random() - 0.5) * 0.005,
        speed: Math.floor(Math.random() * 45),
        soc: Math.max(10, Math.floor(65 - (now.getSeconds() % 60) * 0.1)),
        packTemp: simulatedTemp,
        cellImbalanceMv: parseInt(simulatedVoltageImbalance, 10),
        rawHex: `0xAA5501${Math.floor(Math.random() * 0xffffff)
          .toString(16)
          .padStart(6, "0")}`,
      };

      // Thermal Runaway / Fault Detection Logic
      if (packet.packTemp >= 60 || packet.cellImbalanceMv >= 195) {
        const alarmPayload = {
          id: `ALM-${Date.now().toString().slice(-4)}`,
          title:
            packet.packTemp >= 60
              ? "THERMAL RUNAWAY RISK"
              : "CELL VOLTAGE IMBALANCE",
          message:
            packet.packTemp >= 60
              ? `Pack temperature reached ${packet.packTemp}°C (Threshold: 60°C)`
              : `Cell delta exceeded safe range: ${packet.cellImbalanceMv} mV (> 200mV)`,
          severity: "CRITICAL",
          timestamp,
        };
        setCriticalAlarm(alarmPayload);
        triggerAlarmChime();
      }

      setLiveData(packet);
      setPacketLogs((prev) => [packet, ...prev.slice(0, 19)]); // Keep last 20 raw frames
    }, 1500);

    return () => {
      clearInterval(interval);
      setIsConnected(false);
    };
  }, [vehicleId, triggerAlarmChime]);

  return {
    liveData,
    packetLogs,
    criticalAlarm,
    clearAlarm: () => setCriticalAlarm(null),
    isConnected,
  };
}
```

---

### 2. Audit Trail, Swap Station & Maintenance Store (`src/api/fleetModulesData.js`)

```javascript
// Battery Swap Cabinets across West Africa Grid
export const MOCK_SWAP_STATIONS = [
  {
    id: "STN-LOM-01",
    name: "Spiro Cabinet - Lomé Port Central",
    lat: 6.138,
    lng: 1.222,
    country: "Togo",
    totalSlots: 24,
    chargedAvailable: 18,
    chargingInProgress: 5,
    emptySlots: 1,
    status: "OPERATIONAL",
  },
  {
    id: "STN-LOM-02",
    name: "Spiro Cabinet - Université de Lomé",
    lat: 6.175,
    lng: 1.215,
    country: "Togo",
    totalSlots: 16,
    chargedAvailable: 4,
    chargingInProgress: 10,
    emptySlots: 2,
    status: "HIGH_DEMAND",
  },
  {
    id: "STN-COT-01",
    name: "Spiro Hub - Cotonou Marina",
    lat: 6.355,
    lng: 2.42,
    country: "Benin",
    totalSlots: 32,
    chargedAvailable: 26,
    chargingInProgress: 4,
    emptySlots: 2,
    status: "OPERATIONAL",
  },
];

// Driver KYC Profile
export const MOCK_RIDER_PROFILE = {
  riderId: "RDR-88392",
  fullName: "Koffi Mensah",
  avatar: "👨🏾",
  phone: "+228 90 12 34 56",
  kycStatus: "VERIFIED",
  assignedVehicle: "EC2832",
  assignedBattery: "7227AB1LBPA6658",
  dailyEarnings: "18,500 XOF",
  weeklyDistanceKm: 412,
  emergencyContact: {
    name: "Abla Mensah (Spouse)",
    phone: "+228 91 88 77 66",
  },
};

// Predictive Maintenance Anomaly Scores
export const MOCK_PREDICTIVE_MAINTENANCE = [
  {
    component: "Regenerative Brake Pads",
    health: 42,
    threshold: 30,
    status: "WARNING",
    recommendation: "Inspection due within 120 km",
  },
  {
    component: "Front Tire Pressure (TPMS)",
    health: 88,
    threshold: 25,
    status: "NORMAL",
    recommendation: "2.3 Bar - Optimal",
  },
  {
    component: "Rear Tire Tread Depth",
    health: 28,
    threshold: 30,
    status: "ALERT",
    recommendation: "Replace tire tread depth < 1.6mm",
  },
  {
    component: "BMS Cell Balancing Health",
    health: 78,
    threshold: 40,
    status: "NORMAL",
    recommendation: "Imbalance within safe margins",
  },
];

// Battery Degradation Curve Data (SOH vs Cycles)
export const MOCK_DEGRADATION_CURVE = [
  { cycle: 0, soh: 100, projectedSoh: 100 },
  { cycle: 150, soh: 98, projectedSoh: 98 },
  { cycle: 300, soh: 96, projectedSoh: 95 },
  { cycle: 450, soh: 93, projectedSoh: 92 },
  { cycle: 600, soh: 89, projectedSoh: 88 },
  { cycle: 750, soh: 84, projectedSoh: 84 },
  { cycle: 900, soh: null, projectedSoh: 79 }, // End of primary life (< 80%)
  { cycle: 1200, soh: null, projectedSoh: 70 }, // Secondary ESS storage phase
];

// Initial Audit Trail System Logs
export const INITIAL_AUDIT_LOGS = [
  {
    id: "LOG-9921",
    timestamp: "2026-09-10 09:12:44",
    actor: "Super Admin",
    action: "REMOTE_IMMOBILIZE",
    target: "EC2832",
    details: "Triggered remote engine lock after curfew alert breach.",
    status: "SUCCESS",
  },
  {
    id: "LOG-9920",
    timestamp: "2026-09-10 08:45:10",
    actor: "Fleet Dispatcher #4",
    action: "GEOFENCE_MODIFY",
    target: "Zone-Lomé-North",
    details: "Expanded operational perimeter polygon by +2.5km.",
    status: "SUCCESS",
  },
  {
    id: "LOG-9919",
    timestamp: "2026-09-10 07:15:32",
    actor: "System Automation",
    action: "BMS_THRESHOLD_UPDATE",
    target: "7227AB1LBPA6658",
    details: "Over-temperature trigger point recalibrated to 60.0°C.",
    status: "SUCCESS",
  },
];
```

---

### 3. Battery Degradation Curve SVG Chart (`src/components/telemetry/DegradationChart.jsx`)

Plots recorded SOH against charge cycle counts alongside the projected retirement baseline ($80\%$ EOL threshold).

```js
import React from "react";

export default function DegradationChart({ data = [], height = 200 }) {
  const width = 500;
  const svgHeight = 150;
  const maxCycles = 1200;
  const minSoh = 60;
  const maxSoh = 100;

  const getCoordinates = (cycle, soh) => {
    const x = (cycle / maxCycles) * (width - 40) + 30;
    const y =
      svgHeight - 20 - ((soh - minSoh) / (maxSoh - minSoh)) * (svgHeight - 40);
    return { x, y };
  };

  // Build projected line
  const projectedPath = data
    .map((d, i) => {
      const { x, y } = getCoordinates(d.cycle, d.projectedSoh);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  // Build actual recorded points
  const recordedPoints = data.filter((d) => d.soh !== null);
  const actualPath = recordedPoints
    .map((d, i) => {
      const { x, y } = getCoordinates(d.cycle, d.soh);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  // 80% Retirement Threshold Line
  const retirementY =
    svgHeight - 20 - ((80 - minSoh) / (maxSoh - minSoh)) * (svgHeight - 40);

  return (
    <div className="w-full flex flex-col justify-between" style={{ height }}>
      <div className="w-full h-40 relative">
        <svg
          viewBox={`0 0 ${width} ${svgHeight}`}
          className="w-full h-full overflow-visible"
        >
          {/* 80% EOL Threshold Line */}
          <line
            x1="30"
            y1={retirementY}
            x2={width - 10}
            y2={retirementY}
            stroke="#f43f5e"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text
            x={width - 95}
            y={retirementY - 4}
            fill="#f43f5e"
            fontSize="9"
            fontWeight="bold"
          >
            80% EOL Threshold
          </text>

          {/* Projected Trend Line */}
          <path
            d={projectedPath}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeDasharray="3 3"
          />

          {/* Actual Recorded Line */}
          <path
            d={actualPath}
            fill="none"
            stroke="#1e60f0"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Actual Recorded Dots */}
          {recordedPoints.map((pt) => {
            const { x, y } = getCoordinates(pt.cycle, pt.soh);
            return (
              <circle key={pt.cycle} cx={x} cy={y} r="3.5" fill="#1e60f0" />
            );
          })}
        </svg>
      </div>

      <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-100 pt-1 font-mono">
        <span>0 Cycles</span>
        <span>300 Cycles</span>
        <span>600 Cycles</span>
        <span>900 Cycles</span>
        <span>1200 Cycles</span>
      </div>
      <div className="flex items-center justify-center gap-4 text-[10px] text-slate-500 mt-1">
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-blue-600 inline-block"></span> Recorded
          SOH
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 border-b border-slate-400 border-dashed inline-block"></span>{" "}
          Projected Degradation
        </span>
      </div>
    </div>
  );
}
```

---

### 4. Swap Station Network & Predictive Maintenance Tabs (`src/components/telemetry/SwapAndMaintenanceTabs.jsx`)

```js
import React, { useState } from "react";
import {
  MOCK_SWAP_STATIONS,
  MOCK_PREDICTIVE_MAINTENANCE,
  MOCK_RIDER_PROFILE,
} from "../../api/fleetModulesData";

export default function SwapAndMaintenanceTabs() {
  const [activeTab, setActiveTab] = useState("swap"); // 'swap' | 'maintenance' | 'driver'

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold">
        <button
          onClick={() => setActiveTab("swap")}
          className={`flex-1 py-3 px-4 transition ${
            activeTab === "swap"
              ? "bg-white text-blue-600 border-b-2 border-blue-600 shadow-xs"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          ⚡ Swap Station Cabinets ({MOCK_SWAP_STATIONS.length})
        </button>
        <button
          onClick={() => setActiveTab("maintenance")}
          className={`flex-1 py-3 px-4 transition ${
            activeTab === "maintenance"
              ? "bg-white text-blue-600 border-b-2 border-blue-600 shadow-xs"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          🛠️ Predictive Health & Wear
        </button>
        <button
          onClick={() => setActiveTab("driver")}
          className={`flex-1 py-3 px-4 transition ${
            activeTab === "driver"
              ? "bg-white text-blue-600 border-b-2 border-blue-600 shadow-xs"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          👤 Linked Rider KYC & Pay
        </button>
      </div>

      <div className="p-4">
        {/* Tab 1: Swap Station Grid */}
        {activeTab === "swap" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {MOCK_SWAP_STATIONS.map((station) => (
              <div
                key={station.id}
                className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-xs text-slate-800">
                      {station.name}
                    </span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                        station.status === "OPERATIONAL"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {station.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-mono">
                    {station.id} • {station.country}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200/60 grid grid-cols-3 text-center text-xs">
                  <div>
                    <span className="text-[9px] text-slate-400 block font-semibold">
                      AVAILABLE
                    </span>
                    <span className="text-emerald-600 font-extrabold text-sm">
                      {station.chargedAvailable}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 block font-semibold">
                      CHARGING
                    </span>
                    <span className="text-amber-600 font-bold text-sm">
                      {station.chargingInProgress}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 block font-semibold">
                      EMPTY
                    </span>
                    <span className="text-slate-500 font-bold text-sm">
                      {station.emptySlots}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Predictive Maintenance Diagnostics */}
        {activeTab === "maintenance" && (
          <div className="space-y-2.5">
            {MOCK_PREDICTIVE_MAINTENANCE.map((item) => (
              <div
                key={item.component}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200"
              >
                <div className="flex-1 pr-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-800">
                      {item.component}
                    </span>
                    <span
                      className={`text-[10px] font-bold ${item.status === "ALERT" ? "text-rose-600" : item.status === "WARNING" ? "text-amber-600" : "text-emerald-600"}`}
                    >
                      {item.status} ({item.health}% Life)
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.health < 30 ? "bg-rose-500" : item.health < 50 ? "bg-amber-500" : "bg-emerald-500"}`}
                      style={{ width: `${item.health}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    {item.recommendation}
                  </span>
                </div>
                <button className="px-3 py-1 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded border border-slate-300 shadow-2xs">
                  Order Part
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Driver KYC & Daily Economics */}
        {activeTab === "driver" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow-inner border border-slate-200">
                  {MOCK_RIDER_PROFILE.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">
                    {MOCK_RIDER_PROFILE.fullName}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-mono">
                    ID: {MOCK_RIDER_PROFILE.riderId}
                  </p>
                  <span className="inline-block px-1.5 py-0.2 bg-emerald-100 text-emerald-700 font-bold text-[9px] rounded">
                    KYC {MOCK_RIDER_PROFILE.kycStatus}
                  </span>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-200/60 space-y-1 text-slate-600">
                <p>
                  Phone:{" "}
                  <span className="font-medium text-slate-800">
                    {MOCK_RIDER_PROFILE.phone}
                  </span>
                </p>
                <p>
                  ICE Contact:{" "}
                  <span className="font-medium text-slate-800">
                    {MOCK_RIDER_PROFILE.emergencyContact.name} (
                    {MOCK_RIDER_PROFILE.emergencyContact.phone})
                  </span>
                </p>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
              <h5 className="font-bold text-slate-700 uppercase tracking-wide text-[10px]">
                Daily Rider Metrics
              </h5>
              <div className="grid grid-cols-2 gap-2 text-center pt-1">
                <div className="p-2 bg-white rounded border border-slate-200">
                  <span className="text-[10px] text-slate-400 block font-semibold">
                    TODAY REVENUE
                  </span>
                  <span className="text-emerald-600 font-bold text-sm">
                    {MOCK_RIDER_PROFILE.dailyEarnings}
                  </span>
                </div>
                <div className="p-2 bg-white rounded border border-slate-200">
                  <span className="text-[10px] text-slate-400 block font-semibold">
                    WEEK DISTANCE
                  </span>
                  <span className="text-blue-600 font-bold text-sm">
                    {MOCK_RIDER_PROFILE.weeklyDistanceKm} km
                  </span>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 text-center pt-1">
                Connected Bike VIN: {MOCK_RIDER_PROFILE.assignedVehicle}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
```

---

### 5. Audit Trail & Real-Time Security Log Drawer (`src/components/telemetry/AuditTrailDrawer.jsx`)

```js
import React, { useState } from "react";
import { INITIAL_AUDIT_LOGS } from "../../api/fleetModulesData";

export default function AuditTrailDrawer({ newLogItem = null }) {
  const [logs, setLogs] = useState(INITIAL_AUDIT_LOGS);
  const [isOpen, setIsOpen] = useState(false);

  // Append new operations when triggered
  React.useEffect(() => {
    if (newLogItem) {
      setLogs((prev) => [newLogItem, ...prev]);
    }
  }, [newLogItem]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="p-3.5 bg-slate-50 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition select-none"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm">🛡️</span>
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
            Enterprise Security Audit Trail & Remote Logs ({logs.length})
          </h4>
        </div>
        <span className="text-slate-400 text-xs font-mono font-bold">
          {isOpen ? "▲ Collapse" : "▼ Expand"}
        </span>
      </div>

      {isOpen && (
        <div className="p-4 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse font-sans">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 text-[10px] uppercase">
                <th className="pb-2">Timestamp</th>
                <th className="pb-2">Operator</th>
                <th className="pb-2">Action</th>
                <th className="pb-2">Target</th>
                <th className="pb-2">Details</th>
                <th className="pb-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px] text-slate-700">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="py-2 text-slate-500 whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="py-2 font-semibold text-slate-800">
                    {log.actor}
                  </td>
                  <td className="py-2">
                    <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded border border-blue-200 text-[10px] font-bold">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-2 text-blue-600 font-bold">{log.target}</td>
                  <td className="py-2 text-slate-600 font-sans">
                    {log.details}
                  </td>
                  <td className="py-2 text-right">
                    <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded font-bold text-[10px]">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
```

---

### 6. CSV & PDF Automated Fleet Report Generator (`src/utils/reportExporter.js`)

Generates compliant ESG & energy telemetry summaries (Total km, kWh consumed, $CO_2$ emissions saved) ready for download.

```javascript
export function exportFleetCsvReport(vehicleData, trips = []) {
  const totalKm = vehicleData.odometer || 133;
  const kwhConsumed = (totalKm * 0.038).toFixed(2); // Avg 38 Wh/km for electric 2-wheelers
  const co2OffsetKg = (totalKm * 0.082).toFixed(2); // Avg 82g CO2 saved vs 125cc petrol engine

  const csvRows = [
    ["Spiro Fleet Telematics & Carbon Offset Report"],
    ["Generated On", new Date().toISOString()],
    ["Vehicle ID", vehicleData.id],
    ["Model", vehicleData.model],
    ["Battery Pack ID", vehicleData.batteryId],
    [],
    ["Key Metric", "Value", "Unit"],
    ["Odometer Reading", totalKm, "km"],
    ["Total Energy Expended", kwhConsumed, "kWh"],
    ["Net Carbon Offset", co2OffsetKg, "kg CO2eq"],
    ["Current State of Health (SOH)", `${vehicleData.soh}%`, "%"],
    [],
    ["Timestamp", "Latitude", "Longitude", "Speed (km/h)", "SOC (%)"],
  ];

  trips.forEach((t) => {
    csvRows.push([t.timestamp, t.lat, t.lng, t.speed, `${t.soc}%`]);
  });

  const csvContent =
    "data:text/csv;charset=utf-8," + csvRows.map((e) => e.join(",")).join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute(
    "download",
    `Spiro_Fleet_Report_${vehicleData.id}_${Date.now()}.csv`,
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
```

---

### 7. Integrating Everything into the Vehicle Telematics Hub (`src/pages/VehicleInfo.jsx`)

Connects the **Live WebSocket simulator**, **Thermal Alarm Banner & Audio Chime**, **Degradation Curve**, **Audit Trail**, **Swap Station Grid**, and **Report Exporter**:

```js
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { useTelemetryStream } from "../hooks/useTelemetryStream";
import SpiroMap from "../components/common/SpiroMap";
import TripPlaybackBar from "../components/telemetry/TripPlaybackBar";
import RemoteOtaControls from "../components/telemetry/RemoteOtaControls";
import DegradationChart from "../components/telemetry/DegradationChart";
import SwapAndMaintenanceTabs from "../components/telemetry/SwapAndMaintenanceTabs";
import AuditTrailDrawer from "../components/telemetry/AuditTrailDrawer";
import { exportFleetCsvReport } from "../utils/reportExporter";
import {
  VEHICLE_TRIP_HISTORY,
  GEOFENCE_PERIMETERS,
  isPointInsidePolygon,
} from "../api/mockAdapter";
import { MOCK_DEGRADATION_CURVE } from "../api/fleetModulesData";

export default function VehicleInfo() {
  const { id } = useParams();
  const vehicleId = id || "EC2832";
  const { data: vehicle, loading } = useApi(`/vehicles/${vehicleId}`);

  // Live WebSocket Simulation
  const { liveData, criticalAlarm, clearAlarm, isConnected } =
    useTelemetryStream(vehicleId);

  // Playback States
  const [playbackIndex, setPlaybackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [latestAuditLog, setLatestAuditLog] = useState(null);

  if (loading || !vehicle) {
    return (
      <div className="p-12 text-center text-slate-400">
        Loading Telematics & Sensors...
      </div>
    );
  }

  // Active coordinates: Prefer Live Stream over historical replay if not actively scrubbing
  const currentPoint = isPlaying
    ? VEHICLE_TRIP_HISTORY[playbackIndex]
    : liveData || {
        lat: vehicle.lat,
        lng: vehicle.lng,
        speed: vehicle.avgVelocity,
        soc: vehicle.soc,
      };

  // Geofence check
  const currentGeofence = GEOFENCE_PERIMETERS[0];
  const isInside = isPointInsidePolygon(
    [currentPoint.lat, currentPoint.lng],
    currentGeofence.coordinates,
  );
  const isGeofenceAlert = !isInside;

  const handleCommandAudit = (cmdType) => {
    setLatestAuditLog({
      id: `LOG-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString().replace("T", " ").slice(0, 19),
      actor: "Super Admin",
      action: `REMOTE_${cmdType}`,
      target: vehicle.id,
      details: `Executed ${cmdType} OTA operation via cloud dispatcher.`,
      status: "SUCCESS",
    });
  };

  return (
    <div className="space-y-5">
      {/* CRITICAL THERMAL / SAFETY ALARM BANNER (Triggered via WebSocket) */}
      {criticalAlarm && (
        <div className="bg-rose-600 text-white p-4 rounded-xl shadow-lg border border-rose-700 flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🚨</span>
            <div>
              <h4 className="font-black text-sm tracking-wide">
                {criticalAlarm.title}
              </h4>
              <p className="text-xs text-rose-100">{criticalAlarm.message}</p>
            </div>
          </div>
          <button
            onClick={clearAlarm}
            className="px-3 py-1 bg-white text-rose-700 font-bold text-xs rounded hover:bg-rose-50 transition"
          >
            Acknowledge Alert
          </button>
        </div>
      )}

      {/* Top Header & Export Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold text-slate-800">
            Vehicle Telemetry Hub
          </h2>
          <span className="flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200">
            <span
              className={`w-2 h-2 rounded-full ${isConnected ? "bg-emerald-500 animate-ping" : "bg-slate-400"}`}
            ></span>
            <span className="font-mono text-slate-600">
              {isConnected ? "Live WebSocket Active" : "Disconnected"}
            </span>
          </span>
        </div>

        <button
          onClick={() => exportFleetCsvReport(vehicle, VEHICLE_TRIP_HISTORY)}
          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition shadow-xs flex items-center gap-1.5"
        >
          <span>📥</span> Download ESG & Fleet Telemetry CSV
        </button>
      </div>

      {/* Vehicle Identity & Real-Time Sensors */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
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
              <span className="font-semibold text-slate-700">
                Battery Pack:
              </span>{" "}
              {vehicle.batteryId}
            </p>
            {liveData?.rawHex && (
              <p className="font-mono text-[10px] text-slate-400 truncate">
                Last Frame: {liveData.rawHex}
              </p>
            )}
          </div>
        </div>

        {/* 6 Metric KPI Blocks */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-[#4361ee] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">Live Speed</p>
              <p className="text-3xl font-black mt-1">
                {currentPoint.speed}{" "}
                <span className="text-sm font-normal">km/h</span>
              </p>
            </div>
            <span className="text-2xl">⏱️</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">Battery SOC</p>
              <p className="text-3xl font-black mt-1">{currentPoint.soc}%</p>
            </div>
            <span className="text-2xl">⚡</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">
                Pack Temperature
              </p>
              <p className="text-3xl font-black mt-1">
                {liveData?.packTemp ?? vehicle.temp}°C
              </p>
            </div>
            <span className="text-2xl">🌡️</span>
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
                Cell Delta (Imbalance)
              </p>
              <p className="text-2xl font-black mt-1">
                {liveData?.cellImbalanceMv ?? 12} mV
              </p>
            </div>
            <span className="text-2xl">⚖️</span>
          </div>

          <div className="bg-[#4361ee] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 font-semibold">
                Geofence Perimeter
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

      {/* OTA Remote Controls Strip */}
      <RemoteOtaControls
        vehicleId={vehicle.id}
        currentIgnition={vehicle.ignition}
        onCommandExecuted={handleCommandAudit}
      />

      {/* Interactive Map with Geofencing & Real-Time / Playback Pin */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col h-[400px]">
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">
            Telemetry Mapping & Geofence Boundary
          </h4>
          <span className="text-xs text-slate-400 font-mono">
            Lat: {currentPoint.lat.toFixed(5)}, Lng:{" "}
            {currentPoint.lng.toFixed(5)}
          </span>
        </div>
        <div className="flex-1 overflow-hidden rounded-lg">
          <SpiroMap
            lat={currentPoint.lat}
            lng={currentPoint.lng}
            activeMarker={vehicle}
            routeHistory={VEHICLE_TRIP_HISTORY}
            currentPlaybackIndex={isPlaying ? playbackIndex : null}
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

      {/* Battery Degradation & Station Fleet Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
            Battery Degradation & 80% EOL Curve
          </h4>
          <p className="text-[11px] text-slate-400 mb-3">
            Predicted retirement based on discharge cycle stresses
          </p>
          <DegradationChart data={MOCK_DEGRADATION_CURVE} />
        </div>

        <div className="lg:col-span-7">
          <SwapAndMaintenanceTabs />
        </div>
      </div>

      {/* Enterprise Security Audit Trail Log */}
      <AuditTrailDrawer newLogItem={latestAuditLog} />
    </div>
  );
}
```

---

### Verification and Edge Case Coverage

1. **Safety Alarm & Web Audio Chime:**

- If simulated packet temperature reaches or exceeds 60°C or cell voltage imbalance exceeds 195 mV, `triggerAlarmChime()` activates an 880Hz audio oscillation and displays the acknowledgment banner.

1. **Ray-Casting Geofence Validation:**

- Waypoint coordinate `[6.2300, 1.2650]` at timestamp `09:30` breaches the Lomé polygon perimeter ($lat > 6.22$), turning the map region red and changing the status card to `OUT OF BOUNDS`.

1. **Automated ESG Reporting:**

- The CSV exporter computes carbon offsets dynamically using the vehicle's odometer ($0.082 \text{ kg CO}_2\text{/km}$) and packages the waypoints into a downloadable file.

1. **Audit Trail Accountability:**

- Every OTA command (`LOCK`, `UNLOCK`, `REBOOT`) dispatches a record straight to the collapsible Audit Trail table with timestamp, operator ID, and completion status.
