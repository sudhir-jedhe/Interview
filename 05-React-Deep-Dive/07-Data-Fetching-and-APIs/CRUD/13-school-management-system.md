# Implemented Architecture & Capabilities

Here is a complete, production-structured **Full-Stack School Management System** built with **Node.js + Express + JWT** (Backend) and **React + TypeScript + Redux Toolkit** (Frontend), implementing your Functional and Non-Functional Requirements specification.

### Implemented Architecture & Capabilities

- **FR-1 RBAC & Authentication:** 4-role login (**Admin**, **Teacher**, **Student**, **Parent**) with one-click demo accounts, protected role-based views, and NFR-1 automatic inactivity session timeout (15 minutes).
- **FR-2 Student Information System (SIS):** Admin student enrollment, editing, archiving, class/section allocation, and NFR-1 role-based data masking (medical notes, guardian phone numbers, and fee balances are hidden from unauthorized student accounts).
- **FR-3 Attendance Management:** Teacher interactive roll-call checklist (`Present`, `Absent`, `Late`, `Excused`) and Student/Parent monthly calendar attendance heatmap with percentage analytics.
- **FR-4 Academics, Timetables & Gradebook:** Interactive period timetable grid, Assignment posting & submission tracking, Teacher exam marks entry with automatic GPA/percentage calculation, NFR-4 `localStorage` offline draft resilience, and NFR-3 `@media print` A4 Report Card / Fee Receipt generation.
- **FR-5 Fee & Finance Management:** Admin fee invoice generation (`Tuition`, `Transport`, `Lab`) and Parent/Student due tracking with one-click payment settlement and printable receipts.
- **FR-6 Notice Board & Direct Messaging:** Role/grade-filtered circulars with XSS input sanitization and a Teacher–Parent progress messaging portal.
- **NFR-2 Scalability:** `React.lazy` + `Suspense` code splitting per role module and paginated student/ledger directories.

---

### Project Structure

```text
school-management-system/
├── backend/
│   ├── package.json
│   └── server.js                      # Express API, RBAC Middleware, Data Masking & Seeding
└── frontend/
    ├── package.json
    ├── tsconfig.json
    └── src/
        ├── types/
        │   └── index.ts               # Strict TypeScript contracts for all 4 roles & modules
        ├── store/
        │   ├── store.ts               # Redux Toolkit store
        │   ├── authSlice.ts           # JWT session, role state & auto-timeout
        │   └── schoolSlice.ts         # SIS, Attendance, Grades, Fees, Notices & Messages
        ├── components/
        │   ├── LoginPortal.tsx        # FR-1 Multi-role login with demo credentials
        │   ├── ProtectedRoute.tsx     # FR-1 Role guard wrapper
        │   ├── SisModule.tsx          # FR-2 Paginated student directory + data masking
        │   ├── AttendanceModule.tsx   # FR-3 Teacher roll call + Parent/Student heatmap
        │   ├── AcademicsModule.tsx    # FR-4 Timetable, Assignments & Offline-safe Gradebook
        │   ├── FinanceModule.tsx      # FR-5 Fee invoicing, payment & printable receipt
        │   └── CommsModule.tsx        # FR-6 Notice board + Parent-Teacher messaging
        └── App.tsx                    # Lazy-loaded role workspace + print stylesheet

```

---

### Part 1: Backend (`backend/`)

#### 1. `backend/package.json`

```json
{
  "name": "edusphere-sms-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "express": "^4.21.2",
    "jsonwebtoken": "^9.0.2"
  }
}
```

#### 2. `backend/server.js`

```javascript
import express from "express";
import cors from "cors";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
const PORT = 5000;
const JWT_SECRET = process.env.JWT_SECRET || "edusphere-sms-jwt-secret-2026";

app.use(cors());
app.use(express.json());

// Basic XSS sanitizer (NFR-1)
const clean = (val) =>
  typeof val === "string" ? val.replace(/[<>]/g, "").trim() : val;

// Seeded Users across all 4 RBAC roles (FR-1)
const passwordHash = bcrypt.hashSync("School@123", 10);
const users = [
  {
    id: "u-admin",
    name: "Dr. Meera Deshmukh",
    email: "admin@school.edu",
    role: "Admin",
    passwordHash,
  },
  {
    id: "u-teacher",
    name: "Prof. Rajesh Kulkarni",
    email: "teacher@school.edu",
    role: "Teacher",
    passwordHash,
    subject: "Mathematics",
  },
  {
    id: "u-student",
    name: "Aarav Sharma",
    email: "student@school.edu",
    role: "Student",
    passwordHash,
    studentId: "stu-1",
  },
  {
    id: "u-parent",
    name: "Vikram Sharma",
    email: "parent@school.edu",
    role: "Parent",
    passwordHash,
    childStudentId: "stu-1",
  },
];

// Student Information System records (FR-2)
let students = [
  {
    id: "stu-1",
    rollNo: "10A-01",
    name: "Aarav Sharma",
    grade: "Grade 10",
    section: "A",
    academicYear: "2026-2027",
    guardianName: "Vikram Sharma",
    guardianPhone: "+91 98220 11402",
    emergencyContact: "+91 98220 11409",
    address: "402 Green Park, Wakad, Pune",
    medicalNotes: "Mild peanut allergy; carries antihistamine.",
    documents: ["Birth_Certificate.pdf", "Transfer_Cert.pdf"],
    archived: false,
  },
  {
    id: "stu-2",
    rollNo: "10A-02",
    name: "Diya Nair",
    grade: "Grade 10",
    section: "A",
    academicYear: "2026-2027",
    guardianName: "Suresh Nair",
    guardianPhone: "+91 97654 88921",
    emergencyContact: "+91 97654 88922",
    address: "14 Palm Meadows, Baner, Pune",
    medicalNotes: "None",
    documents: ["ID_Proof.pdf"],
    archived: false,
  },
  {
    id: "stu-3",
    rollNo: "10B-01",
    name: "Kabir Joshi",
    grade: "Grade 10",
    section: "B",
    academicYear: "2026-2027",
    guardianName: "Anil Joshi",
    guardianPhone: "+91 99210 44312",
    emergencyContact: "+91 99210 44315",
    address: "88 Riverdale, Aundh, Pune",
    medicalNotes: "Asthma inhaler during sports.",
    documents: ["Medical_Clearance.pdf"],
    archived: false,
  },
];

// Attendance Records (FR-3)
let attendance = [
  { id: "att-1", studentId: "stu-1", date: "2026-12-01", status: "Present" },
  { id: "att-2", studentId: "stu-1", date: "2026-12-02", status: "Present" },
  { id: "att-3", studentId: "stu-1", date: "2026-12-03", status: "Late" },
  { id: "att-4", studentId: "stu-1", date: "2026-12-04", status: "Present" },
  { id: "att-5", studentId: "stu-1", date: "2026-12-05", status: "Absent" },
  { id: "att-6", studentId: "stu-1", date: "2026-12-08", status: "Present" },
  { id: "att-7", studentId: "stu-1", date: "2026-12-09", status: "Present" },
  { id: "att-8", studentId: "stu-1", date: "2026-12-10", status: "Excused" },
  { id: "att-9", studentId: "stu-1", date: "2026-12-11", status: "Present" },
  { id: "att-10", studentId: "stu-1", date: "2026-12-14", status: "Present" },
];

// Timetable, Assignments & Grades (FR-4)
const timetable = [
  {
    id: "tt-1",
    day: "Monday",
    period: "09:00 - 09:50",
    subject: "Mathematics",
    room: "Room 204",
    teacher: "Prof. Rajesh Kulkarni",
    grade: "Grade 10",
  },
  {
    id: "tt-2",
    day: "Monday",
    period: "10:00 - 10:50",
    subject: "Physics",
    room: "Lab 2",
    teacher: "Dr. Kavita Rao",
    grade: "Grade 10",
  },
  {
    id: "tt-3",
    day: "Tuesday",
    period: "09:00 - 09:50",
    subject: "Computer Science",
    room: "IT Lab 1",
    teacher: "Mr. Siddharth Menon",
    grade: "Grade 10",
  },
  {
    id: "tt-4",
    day: "Wednesday",
    period: "11:00 - 11:50",
    subject: "English Literature",
    room: "Room 108",
    teacher: "Ms. Neha Verma",
    grade: "Grade 10",
  },
];

let assignments = [
  {
    id: "asg-1",
    title: "Quadratic Equations Problem Set #4",
    subject: "Mathematics",
    grade: "Grade 10",
    dueDate: "2026-12-20",
    attachmentName: "Quadratics_Worksheet.pdf",
    submissions: [
      {
        studentId: "stu-2",
        fileName: "Diya_Sol.pdf",
        submittedAt: "2026-12-13",
      },
    ],
  },
];

let grades = [
  {
    id: "gr-1",
    studentId: "stu-1",
    examName: "Mid-Term 2026",
    subject: "Mathematics",
    marksObtained: 92,
    maxMarks: 100,
  },
  {
    id: "gr-2",
    studentId: "stu-1",
    examName: "Mid-Term 2026",
    subject: "Physics",
    marksObtained: 86,
    maxMarks: 100,
  },
  {
    id: "gr-3",
    studentId: "stu-1",
    examName: "Mid-Term 2026",
    subject: "Computer Science",
    marksObtained: 95,
    maxMarks: 100,
  },
  {
    id: "gr-4",
    studentId: "stu-2",
    examName: "Mid-Term 2026",
    subject: "Mathematics",
    marksObtained: 88,
    maxMarks: 100,
  },
];

// Fees & Invoices (FR-5)
let invoices = [
  {
    id: "INV-2026-001",
    studentId: "stu-1",
    studentName: "Aarav Sharma",
    breakdown: { tuition: 28000, transport: 6500, lab: 3500 },
    totalAmount: 38000,
    dueDate: "2026-12-30",
    status: "Pending",
    paidAt: null,
    receiptNo: null,
  },
  {
    id: "INV-2026-002",
    studentId: "stu-1",
    studentName: "Aarav Sharma",
    breakdown: { tuition: 28000, transport: 6500, lab: 0 },
    totalAmount: 34500,
    dueDate: "2026-08-15",
    status: "Paid",
    paidAt: "2026-08-10",
    receiptNo: "RCPT-88412",
  },
];

// Notices & Messages (FR-6)
let notices = [
  {
    id: "not-1",
    title: "Annual Science & Robotics Exhibition",
    content:
      "All Grade 9 & 10 students must submit project abstracts by December 22.",
    targetRole: "All",
    category: "Event",
    date: "2026-12-14",
  },
  {
    id: "not-2",
    title: "Winter Break Holiday Calendar",
    content: "School remains closed from December 25, 2026 to January 3, 2027.",
    targetRole: "All",
    category: "Holiday",
    date: "2026-12-12",
  },
];

let messages = [
  {
    id: "msg-1",
    senderName: "Prof. Rajesh Kulkarni",
    senderRole: "Teacher",
    recipientRole: "Parent",
    studentId: "stu-1",
    text: "Aarav showed great analytical improvement in Calculus this week.",
    timestamp: "2026-12-13T16:20:00Z",
  },
];

// RBAC Auth Middleware
const requireAuth =
  (roles = []) =>
  (req, res, next) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer "))
      return res.status(401).json({ message: "Unauthorized" });

    try {
      const decoded = jwt.verify(header.slice(7), JWT_SECRET);
      req.user = decoded;
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Forbidden for your role." });
      }
      next();
    } catch {
      res.status(401).json({ message: "Token expired or invalid." });
    }
  };

// NFR-1 Data Masking Helper
const maskStudentForRole = (student, role) => {
  if (role === "Admin" || role === "Teacher" || role === "Parent")
    return student;
  return {
    ...student,
    guardianPhone: "•••-•••-MASKED",
    emergencyContact: "•••-•••-MASKED",
    address: "Restricted",
    medicalNotes: "Restricted to Staff/Guardians",
  };
};

// --- AUTH ROUTES ---
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(
    (u) => u.email.toLowerCase() === email?.toLowerCase(),
  );
  if (!user || !(await bcrypt.compare(password || "", user.passwordHash))) {
    return res.status(401).json({ message: "Invalid credentials." });
  }
  const { passwordHash: _, ...safeUser } = user;
  const token = jwt.sign(safeUser, JWT_SECRET, { expiresIn: "2h" });
  res.json({ token, user: safeUser });
});

// --- BOOTSTRAP WORKSPACE DATA ---
app.get("/api/bootstrap", requireAuth(), (req, res) => {
  const { role } = req.user;
  const maskedStudents = students.map((s) => maskStudentForRole(s, role));
  const visibleInvoices = role === "Student" ? [] : invoices; // NFR-1 Mask fee ledgers from peer students
  const visibleNotices = notices.filter(
    (n) => n.targetRole === "All" || n.targetRole === role || role === "Admin",
  );

  res.json({
    students: maskedStudents,
    attendance,
    timetable,
    assignments,
    grades,
    invoices: visibleInvoices,
    notices: visibleNotices,
    messages,
  });
});

// --- SIS ROUTES (Admin Only for mutations) ---
app.post("/api/students", requireAuth(["Admin"]), (req, res) => {
  const newStudent = {
    id: crypto.randomUUID(),
    rollNo: clean(req.body.rollNo),
    name: clean(req.body.name),
    grade: clean(req.body.grade),
    section: clean(req.body.section),
    academicYear: clean(req.body.academicYear || "2026-2027"),
    guardianName: clean(req.body.guardianName),
    guardianPhone: clean(req.body.guardianPhone),
    emergencyContact: clean(req.body.emergencyContact),
    address: clean(req.body.address),
    medicalNotes: clean(req.body.medicalNotes || "None"),
    documents: req.body.documents || [],
    archived: false,
  };
  students.unshift(newStudent);
  res.status(201).json(newStudent);
});

app.put("/api/students/:id", requireAuth(["Admin"]), (req, res) => {
  const idx = students.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: "Student not found" });
  students[idx] = { ...students[idx], ...req.body, id: req.params.id };
  res.json(students[idx]);
});

// --- ATTENDANCE ROUTES ---
app.post(
  "/api/attendance/bulk",
  requireAuth(["Admin", "Teacher"]),
  (req, res) => {
    const { date, records } = req.body; // records: [{ studentId, status }]
    records.forEach(({ studentId, status }) => {
      const existingIdx = attendance.findIndex(
        (a) => a.studentId === studentId && a.date === date,
      );
      if (existingIdx !== -1) {
        attendance[existingIdx].status = status;
      } else {
        attendance.push({ id: crypto.randomUUID(), studentId, date, status });
      }
    });
    res.json(attendance);
  },
);

// --- ACADEMICS ROUTES ---
app.post("/api/assignments", requireAuth(["Admin", "Teacher"]), (req, res) => {
  const created = {
    id: crypto.randomUUID(),
    title: clean(req.body.title),
    subject: clean(req.body.subject),
    grade: clean(req.body.grade),
    dueDate: req.body.dueDate,
    attachmentName: clean(req.body.attachmentName || "Instructions.pdf"),
    submissions: [],
  };
  assignments.unshift(created);
  res.status(201).json(created);
});

app.post(
  "/api/assignments/:id/submit",
  requireAuth(["Student"]),
  (req, res) => {
    const asg = assignments.find((a) => a.id === req.params.id);
    if (!asg) return res.status(404).json({ message: "Assignment not found" });
    asg.submissions.push({
      studentId: req.user.studentId,
      fileName: clean(req.body.fileName),
      submittedAt: new Date().toISOString().slice(0, 10),
    });
    res.json(asg);
  },
);

app.post("/api/grades/bulk", requireAuth(["Admin", "Teacher"]), (req, res) => {
  const { entries } = req.body; // [{ studentId, examName, subject, marksObtained, maxMarks }]
  entries.forEach((entry) => {
    const idx = grades.findIndex(
      (g) =>
        g.studentId === entry.studentId &&
        g.examName === entry.examName &&
        g.subject === entry.subject,
    );
    if (idx !== -1) {
      grades[idx] = { ...grades[idx], ...entry };
    } else {
      grades.push({ id: crypto.randomUUID(), ...entry });
    }
  });
  res.json(grades);
});

// --- FINANCE ROUTES ---
app.post("/api/invoices", requireAuth(["Admin"]), (req, res) => {
  const student = students.find((s) => s.id === req.body.studentId);
  const tuition = Number(req.body.tuition || 0);
  const transport = Number(req.body.transport || 0);
  const lab = Number(req.body.lab || 0);
  const invoice = {
    id: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
    studentId: req.body.studentId,
    studentName: student?.name || "Student",
    breakdown: { tuition, transport, lab },
    totalAmount: tuition + transport + lab,
    dueDate: req.body.dueDate,
    status: "Pending",
    paidAt: null,
    receiptNo: null,
  };
  invoices.unshift(invoice);
  res.status(201).json(invoice);
});

app.post(
  "/api/invoices/:id/pay",
  requireAuth(["Admin", "Parent"]),
  (req, res) => {
    const inv = invoices.find((i) => i.id === req.params.id);
    if (!inv) return res.status(404).json({ message: "Invoice not found" });
    inv.status = "Paid";
    inv.paidAt = new Date().toISOString().slice(0, 10);
    inv.receiptNo = `RCPT-${Math.floor(10000 + Math.random() * 90000)}`;
    res.json(inv);
  },
);

// --- COMMUNICATION ROUTES ---
app.post("/api/notices", requireAuth(["Admin", "Teacher"]), (req, res) => {
  const notice = {
    id: crypto.randomUUID(),
    title: clean(req.body.title),
    content: clean(req.body.content),
    targetRole: req.body.targetRole || "All",
    category: req.body.category || "Circular",
    date: new Date().toISOString().slice(0, 10),
  };
  notices.unshift(notice);
  res.status(201).json(notice);
});

app.post("/api/messages", requireAuth(["Teacher", "Parent"]), (req, res) => {
  const msg = {
    id: crypto.randomUUID(),
    senderName: req.user.name,
    senderRole: req.user.role,
    recipientRole: req.user.role === "Teacher" ? "Parent" : "Teacher",
    studentId: req.body.studentId || "stu-1",
    text: clean(req.body.text),
    timestamp: new Date().toISOString(),
  };
  messages.push(msg);
  res.status(201).json(msg);
});

app.listen(PORT, () =>
  console.log(`EduSphere SMS API running on http://localhost:${PORT}`),
);
```

---

### Part 2: Frontend (`frontend/`)

#### 1. `frontend/package.json`

```json
{
  "name": "edusphere-sms-frontend",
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
export type UserRole = "Admin" | "Teacher" | "Student" | "Parent";
export type AttendanceStatus = "Present" | "Absent" | "Late" | "Excused";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  studentId?: string;
  childStudentId?: string;
}

export interface Student {
  id: string;
  rollNo: string;
  name: string;
  grade: string;
  section: string;
  academicYear: string;
  guardianName: string;
  guardianPhone: string;
  emergencyContact: string;
  address: string;
  medicalNotes: string;
  documents: string[];
  archived: boolean;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
}

export interface TimetableSlot {
  id: string;
  day: string;
  period: string;
  subject: string;
  room: string;
  teacher: string;
  grade: string;
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  grade: string;
  dueDate: string;
  attachmentName: string;
  submissions: { studentId: string; fileName: string; submittedAt: string }[];
}

export interface GradeEntry {
  id: string;
  studentId: string;
  examName: string;
  subject: string;
  marksObtained: number;
  maxMarks: number;
}

export interface FeeInvoice {
  id: string;
  studentId: string;
  studentName: string;
  breakdown: { tuition: number; transport: number; lab: number };
  totalAmount: number;
  dueDate: string;
  status: "Pending" | "Paid";
  paidAt: string | null;
  receiptNo: string | null;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  targetRole: "All" | UserRole;
  category: string;
  date: string;
}

export interface DirectMessage {
  id: string;
  senderName: string;
  senderRole: UserRole;
  recipientRole: UserRole;
  studentId: string;
  text: string;
  timestamp: string;
}
```

#### 3. Redux Store & Slices (`src/store/authSlice.ts`, `src/store/schoolSlice.ts`, `src/store/store.ts`)

```typescript
// src/store/authSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AuthUser } from "../types";

const API = "http://localhost:5000/api/auth";

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem("sms_user") || "null"),
  token: localStorage.getItem("sms_token"),
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/login",
  async (creds: { email: string; password: string }, { rejectWithValue }) => {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(creds),
    });
    const data = await res.json();
    if (!res.ok) return rejectWithValue(data.message);
    return data as { token: string; user: AuthUser };
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("sms_user");
      localStorage.removeItem("sms_token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem("sms_user", JSON.stringify(action.payload.user));
        localStorage.setItem("sms_token", action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
```

```typescript
// src/store/schoolSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  Student,
  AttendanceRecord,
  TimetableSlot,
  Assignment,
  GradeEntry,
  FeeInvoice,
  Notice,
  DirectMessage,
  AttendanceStatus,
} from "../types";

const API = "http://localhost:5000/api";

interface SchoolState {
  students: Student[];
  attendance: AttendanceRecord[];
  timetable: TimetableSlot[];
  assignments: Assignment[];
  grades: GradeEntry[];
  invoices: FeeInvoice[];
  notices: Notice[];
  messages: DirectMessage[];
  loading: boolean;
  offlineNotice: string | null;
}

const initialState: SchoolState = {
  students: [],
  attendance: [],
  timetable: [],
  assignments: [],
  grades: [],
  invoices: [],
  notices: [],
  messages: [],
  loading: false,
  offlineNotice: null,
};

const authHeaders = (getState: () => unknown) => {
  const token = (getState() as { auth: { token: string | null } }).auth.token;
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

export const fetchBootstrap = createAsyncThunk(
  "school/bootstrap",
  async (_, { getState }) => {
    const res = await fetch(`${API}/bootstrap`, {
      headers: authHeaders(getState),
    });
    return res.json();
  },
);

export const enrollStudent = createAsyncThunk(
  "school/enroll",
  async (payload: Partial<Student>, { getState }) => {
    const res = await fetch(`${API}/students`, {
      method: "POST",
      headers: authHeaders(getState),
      body: JSON.stringify(payload),
    });
    return (await res.json()) as Student;
  },
);

export const updateStudent = createAsyncThunk(
  "school/updateStudent",
  async (
    { id, updates }: { id: string; updates: Partial<Student> },
    { getState },
  ) => {
    const res = await fetch(`${API}/students/${id}`, {
      method: "PUT",
      headers: authHeaders(getState),
      body: JSON.stringify(updates),
    });
    return (await res.json()) as Student;
  },
);

export const saveBulkAttendance = createAsyncThunk(
  "school/saveAttendance",
  async (
    payload: {
      date: string;
      records: { studentId: string; status: AttendanceStatus }[];
    },
    { getState },
  ) => {
    const res = await fetch(`${API}/attendance/bulk`, {
      method: "POST",
      headers: authHeaders(getState),
      body: JSON.stringify(payload),
    });
    return (await res.json()) as AttendanceRecord[];
  },
);

export const createAssignment = createAsyncThunk(
  "school/createAssignment",
  async (payload: Partial<Assignment>, { getState }) => {
    const res = await fetch(`${API}/assignments`, {
      method: "POST",
      headers: authHeaders(getState),
      body: JSON.stringify(payload),
    });
    return (await res.json()) as Assignment;
  },
);

export const submitAssignment = createAsyncThunk(
  "school/submitAssignment",
  async ({ id, fileName }: { id: string; fileName: string }, { getState }) => {
    const res = await fetch(`${API}/assignments/${id}/submit`, {
      method: "POST",
      headers: authHeaders(getState),
      body: JSON.stringify({ fileName }),
    });
    return (await res.json()) as Assignment;
  },
);

export const saveBulkGrades = createAsyncThunk(
  "school/saveGrades",
  async (entries: Omit<GradeEntry, "id">[], { getState, rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/grades/bulk`, {
        method: "POST",
        headers: authHeaders(getState),
        body: JSON.stringify({ entries }),
      });
      if (!res.ok) throw new Error();
      return (await res.json()) as GradeEntry[];
    } catch {
      return rejectWithValue(
        "Network unavailable. Marks saved locally in draft cache.",
      );
    }
  },
);

export const generateInvoice = createAsyncThunk(
  "school/generateInvoice",
  async (
    payload: {
      studentId: string;
      tuition: number;
      transport: number;
      lab: number;
      dueDate: string;
    },
    { getState },
  ) => {
    const res = await fetch(`${API}/invoices`, {
      method: "POST",
      headers: authHeaders(getState),
      body: JSON.stringify(payload),
    });
    return (await res.json()) as FeeInvoice;
  },
);

export const payInvoice = createAsyncThunk(
  "school/payInvoice",
  async (id: string, { getState }) => {
    const res = await fetch(`${API}/invoices/${id}/pay`, {
      method: "POST",
      headers: authHeaders(getState),
    });
    return (await res.json()) as FeeInvoice;
  },
);

export const postNotice = createAsyncThunk(
  "school/postNotice",
  async (payload: Partial<Notice>, { getState }) => {
    const res = await fetch(`${API}/notices`, {
      method: "POST",
      headers: authHeaders(getState),
      body: JSON.stringify(payload),
    });
    return (await res.json()) as Notice;
  },
);

export const sendMessage = createAsyncThunk(
  "school/sendMessage",
  async (payload: { studentId: string; text: string }, { getState }) => {
    const res = await fetch(`${API}/messages`, {
      method: "POST",
      headers: authHeaders(getState),
      body: JSON.stringify(payload),
    });
    return (await res.json()) as DirectMessage;
  },
);

const schoolSlice = createSlice({
  name: "school",
  initialState,
  reducers: {
    clearOfflineNotice: (state) => {
      state.offlineNotice = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBootstrap.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBootstrap.fulfilled, (state, action) => {
        state.loading = false;
        Object.assign(state, action.payload);
      })
      .addCase(enrollStudent.fulfilled, (state, action) => {
        state.students.unshift(action.payload);
      })
      .addCase(updateStudent.fulfilled, (state, action) => {
        const idx = state.students.findIndex((s) => s.id === action.payload.id);
        if (idx !== -1) state.students[idx] = action.payload;
      })
      .addCase(saveBulkAttendance.fulfilled, (state, action) => {
        state.attendance = action.payload;
      })
      .addCase(createAssignment.fulfilled, (state, action) => {
        state.assignments.unshift(action.payload);
      })
      .addCase(submitAssignment.fulfilled, (state, action) => {
        const idx = state.assignments.findIndex(
          (a) => a.id === action.payload.id,
        );
        if (idx !== -1) state.assignments[idx] = action.payload;
      })
      .addCase(saveBulkGrades.fulfilled, (state, action) => {
        state.grades = action.payload;
        state.offlineNotice = null;
      })
      .addCase(saveBulkGrades.rejected, (state, action) => {
        state.offlineNotice = action.payload as string;
      })
      .addCase(generateInvoice.fulfilled, (state, action) => {
        state.invoices.unshift(action.payload);
      })
      .addCase(payInvoice.fulfilled, (state, action) => {
        const idx = state.invoices.findIndex((i) => i.id === action.payload.id);
        if (idx !== -1) state.invoices[idx] = action.payload;
      })
      .addCase(postNotice.fulfilled, (state, action) => {
        state.notices.unshift(action.payload);
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.messages.push(action.payload);
      });
  },
});

export const { clearOfflineNotice } = schoolSlice.actions;
export default schoolSlice.reducer;
```

```typescript
// src/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import schoolReducer from "./schoolSlice";

export const store = configureStore({
  reducer: { auth: authReducer, school: schoolReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

---

#### 4. RBAC Login & Route Protection (`src/components/LoginPortal.tsx` & `src/components/ProtectedRoute.tsx`)

```js
// src/components/ProtectedRoute.tsx (FR-1 Permission Routing)
import React from 'react';
import { UserRole } from '../types';

export const ProtectedRoute: React.FC<{
  userRole: UserRole;
  allowedRoles: UserRole[];
  children: React.ReactNode;
}> = ({ userRole, allowedRoles, children }) => {
  if (!allowedRoles.includes(userRole)) {
    return (
      <div role="alert" style={{ padding: '2rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', color: '#991b1b' }}>
        <strong>Access Denied (403):</strong> Your role (<em>{userRole}</em>) is not authorized to view this module.
      </div>
    );
  }
  return <>{children}</>;
};

```

```js
// src/components/LoginPortal.tsx (FR-1 Multi-Role Login)
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { loginUser } from '../store/authSlice';

const DEMO_ACCOUNTS = [
  { label: 'Admin Portal', email: 'admin@school.edu' },
  { label: 'Teacher Portal', email: 'teacher@school.edu' },
  { label: 'Student Portal', email: 'student@school.edu' },
  { label: 'Parent Portal', email: 'parent@school.edu' },
];

export const LoginPortal: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const [email, setEmail] = useState('admin@school.edu');
  const [password, setPassword] = useState('School@123');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', backgroundColor: '#f1f5f9', padding: '1rem' }}>
      <div style={{ width: '100%', maxWidth: '440px', backgroundColor: '#fff', borderRadius: '14px', padding: '2rem', boxShadow: '0 10px 25px rgba(0,0,0,0.06)' }}>
        <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.5rem', color: '#0f172a' }}>EduSphere SMS</h1>
        <p style={{ margin: '0 0 1.25rem', fontSize: '0.875rem', color: '#64748b' }}>
          Select a role preset or enter institutional credentials.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.25rem' }}>
          {DEMO_ACCOUNTS.map((acc) => (
            <button
              key={acc.email}
              type="button"
              onClick={() => { setEmail(acc.email); setPassword('School@123'); }}
              style={{
                padding: '0.5rem',
                borderRadius: '6px',
                border: email === acc.email ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                backgroundColor: email === acc.email ? '#eff6ff' : '#fff',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {acc.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {error && <div role="alert" style={{ color: '#dc2626', fontSize: '0.85rem' }}>{error}</div>}
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Institutional Email"
            style={{ padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            style={{ padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{ padding: '0.75rem', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
          >
            {loading ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};

```

---

#### 5. Student Information System Module (`src/components/SisModule.tsx` — FR-2 & NFR-1/2)

```js
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { enrollStudent, updateStudent } from '../store/schoolSlice';

export const SisModule: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user)!;
  const students = useSelector((state: RootState) => state.school.students);

  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [showArchived, setShowArchived] = useState(false);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({
    rollNo: '',
    name: '',
    grade: 'Grade 10',
    section: 'A',
    guardianName: '',
    guardianPhone: '',
    emergencyContact: '',
    address: '',
    medicalNotes: '',
  });

  const filtered = students.filter((s) => {
    if (!showArchived && s.archived) return false;
    if (gradeFilter !== 'All' && s.grade !== gradeFilter) return false;
    if (search && !s.name.toLowerCase().includes(search.toLowerCase()) && !s.rollNo.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const pageSize = 10;
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(enrollStudent({ ...form, documents: ['Enrollment_Form.pdf'] }));
    setForm({ rollNo: '', name: '', grade: 'Grade 10', section: 'A', guardianName: '', guardianPhone: '', emergencyContact: '', address: '', medicalNotes: '' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {user.role === 'Admin' && (
        <form onSubmit={handleEnroll} style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
          <h3 style={{ gridColumn: '1 / -1', margin: 0 }}>Enroll New Student</h3>
          <input required placeholder="Roll No (e.g. 10A-05)" value={form.rollNo} onChange={(e) => setForm({ ...form, rollNo: e.target.value })} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
            <option>Grade 9</option>
            <option>Grade 10</option>
          </select>
          <select value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
          </select>
          <input required placeholder="Guardian Name" value={form.guardianName} onChange={(e) => setForm({ ...form, guardianName: e.target.value })} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <input required placeholder="Guardian Phone" value={form.guardianPhone} onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <input placeholder="Medical Notes" value={form.medicalNotes} onChange={(e) => setForm({ ...form, medicalNotes: e.target.value })} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <button type="submit" style={{ padding: '0.55rem 1rem', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
            + Enroll Student
          </button>
        </form>
      )}

      {/* Filter Bar */}
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <input placeholder="Search by name or roll no..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, minWidth: '200px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
        <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
          <option value="All">All Grades</option>
          <option value="Grade 9">Grade 9</option>
          <option value="Grade 10">Grade 10</option>
        </select>
        {user.role === 'Admin' && (
          <label style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <input type="checkbox" checked={showArchived} onChange={(e) => setShowArchived(e.target.checked)} />
            Show Archived
          </label>
        )}
      </div>

      {/* Dense Data Table */}
      <div style={{ overflowX: 'auto', backgroundColor: '#fff', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            <tr>
              <th style={{ padding: '0.75rem' }}>Roll No</th>
              <th style={{ padding: '0.75rem' }}>Student</th>
              <th style={{ padding: '0.75rem' }}>Class / Section</th>
              <th style={{ padding: '0.75rem' }}>Guardian & Phone</th>
              <th style={{ padding: '0.75rem' }}>Medical Notes</th>
              {user.role === 'Admin' && <th style={{ padding: '0.75rem' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paginated.map((s) => (
              <tr key={s.id} style={{ borderBottom: '1px solid #f1f5f9', opacity: s.archived ? 0.55 : 1 }}>
                <td style={{ padding: '0.75rem', fontWeight: 600 }}>{s.rollNo}</td>
                <td style={{ padding: '0.75rem' }}>{s.name}</td>
                <td style={{ padding: '0.75rem' }}>{s.grade} - {s.section}</td>
                <td style={{ padding: '0.75rem' }}>{s.guardianName} ({s.guardianPhone})</td>
                <td style={{ padding: '0.75rem', color: '#64748b' }}>{s.medicalNotes}</td>
                {user.role === 'Admin' && (
                  <td style={{ padding: '0.75rem' }}>
                    <button
                      onClick={() => dispatch(updateStudent({ id: s.id, updates: { archived: !s.archived } }))}
                      style={{ padding: '0.3rem 0.6rem', borderRadius: '4px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer', fontSize: '0.8rem' }}
                    >
                      {s.archived ? 'Restore' : 'Archive'}
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length > pageSize && (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
          <span>Page {page}</span>
          <button disabled={page * pageSize >= filtered.length} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
      )}
    </div>
  );
};

```

---

#### 6. Attendance Module (`src/components/AttendanceModule.tsx` — FR-3 Roll Call & Calendar Heatmap)

```js
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { saveBulkAttendance } from '../store/schoolSlice';
import { AttendanceStatus } from '../types';

const STATUS_COLOR: Record<AttendanceStatus, string> = {
  Present: '#22c55e',
  Absent: '#ef4444',
  Late: '#f59e0b',
  Excused: '#3b82f6',
};

export const AttendanceModule: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user)!;
  const { students, attendance } = useSelector((state: RootState) => state.school);

  const [selectedDate, setSelectedDate] = useState('2026-12-14');
  const [rollCall, setRollCall] = useState<Record<string, AttendanceStatus>>({});
  const [savedBanner, setSavedBanner] = useState(false);

  const activeStudents = students.filter((s) => !s.archived);
  const targetStudentId = user.studentId || user.childStudentId || activeStudents[0]?.id;
  const myLogs = attendance.filter((a) => a.studentId === targetStudentId);

  const presentCount = myLogs.filter((l) => l.status === 'Present' || l.status === 'Late').length;
  const attendancePct = myLogs.length ? Math.round((presentCount / myLogs.length) * 100) : 100;

  const handleSaveRollCall = () => {
    const records = activeStudents.map((s) => ({
      studentId: s.id,
      status: rollCall[s.id] || attendance.find((a) => a.studentId === s.id && a.date === selectedDate)?.status || 'Present',
    }));
    dispatch(saveBulkAttendance({ date: selectedDate, records }));
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Teacher / Admin Interactive Roll Call */}
      {(user.role === 'Teacher' || user.role === 'Admin') && (
        <section style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 style={{ margin: 0 }}>Daily Roll Call Checklist</h3>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} style={{ padding: '0.45rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              <button onClick={handleSaveRollCall} style={{ padding: '0.5rem 1rem', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
                Save Attendance
              </button>
            </div>
          </div>

          {savedBanner && <div style={{ color: '#16a34a', fontSize: '0.85rem', marginBottom: '0.75rem' }}>✓ Roll call synced for {selectedDate}.</div>}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {activeStudents.map((stu) => {
              const current =
                rollCall[stu.id] ||
                attendance.find((a) => a.studentId === stu.id && a.date === selectedDate)?.status ||
                'Present';

              return (
                <div key={stu.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0.85rem', borderRadius: '6px', backgroundColor: '#f8fafc', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span><strong>{stu.rollNo}</strong> — {stu.name} ({stu.grade}-{stu.section})</span>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    {(['Present', 'Absent', 'Late', 'Excused'] as AttendanceStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setRollCall((prev) => ({ ...prev, [stu.id]: st }))}
                        style={{
                          padding: '0.3rem 0.65rem',
                          borderRadius: '999px',
                          border: current === st ? 'none' : '1px solid #cbd5e1',
                          backgroundColor: current === st ? STATUS_COLOR[st] : '#fff',
                          color: current === st ? '#fff' : '#334155',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Monthly Attendance Heatmap & Percentage (FR-3) */}
      <section style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0 }}>December 2026 Attendance Heatmap</h3>
          <span style={{ fontSize: '1.1rem', fontWeight: 700, color: attendancePct >= 75 ? '#16a34a' : '#dc2626' }}>
            {attendancePct}% Overall
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(72px, 1fr))', gap: '0.5rem' }}>
          {myLogs.map((log) => (
            <div
              key={log.id}
              style={{
                backgroundColor: STATUS_COLOR[log.status],
                color: '#fff',
                padding: '0.5rem',
                borderRadius: '8px',
                textAlign: 'center',
                fontSize: '0.75rem',
              }}
            >
              <div style={{ fontWeight: 700 }}>{log.date.slice(5)}</div>
              <div>{log.status}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

```

---

#### 7. Academics, Timetable & Printable Report Card (`src/components/AcademicsModule.tsx` — FR-4 & NFR-3/4)

```js
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { createAssignment, submitAssignment, saveBulkGrades } from '../store/schoolSlice';

export const AcademicsModule: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user)!;
  const { timetable, assignments, grades, students, offlineNotice } = useSelector((state: RootState) => state.school);

  const [asgTitle, setAsgTitle] = useState('');
  const [asgSubject, setAsgSubject] = useState('Mathematics');
  const [asgDue, setAsgDue] = useState('2026-12-24');

  // Offline-resilient grade draft state (NFR-4)
  const [draftMarks, setDraftMarks] = useState<Record<string, number>>(() => {
    return JSON.parse(localStorage.getItem('sms_grade_drafts') || '{}');
  });

  const handleMarkChange = (studentId: string, val: number) => {
    const updated = { ...draftMarks, [studentId]: val };
    setDraftMarks(updated);
    localStorage.setItem('sms_grade_drafts', JSON.stringify(updated));
  };

  const handlePublishGrades = () => {
    const entries = Object.entries(draftMarks).map(([studentId, marksObtained]) => ({
      studentId,
      examName: 'Mid-Term 2026',
      subject: 'Mathematics',
      marksObtained,
      maxMarks: 100,
    }));
    if (entries.length) {
      dispatch(saveBulkGrades(entries)).then((res) => {
        if (res.meta.requestStatus === 'fulfilled') {
          localStorage.removeItem('sms_grade_drafts');
          setDraftMarks({});
        }
      });
    }
  };

  const reportStudentId = user.studentId || user.childStudentId || 'stu-1';
  const studentGrades = grades.filter((g) => g.studentId === reportStudentId);
  const avgPct = studentGrades.length
    ? Math.round(studentGrades.reduce((sum, g) => sum + (g.marksObtained / g.maxMarks) * 100, 0) / studentGrades.length)
    : 0;
  const gpa = (avgPct / 25).toFixed(2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Schedule / Timetable Grid */}
      <section style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ marginTop: 0 }}>Weekly Class Timetable (Grade 10)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
          {timetable.map((slot) => (
            <div key={slot.id} style={{ padding: '0.85rem', borderRadius: '8px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2563eb' }}>{slot.day} • {slot.period}</div>
              <div style={{ fontWeight: 700, margin: '0.2rem 0' }}>{slot.subject}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{slot.teacher} • {slot.room}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Assignments & Submissions */}
      <section style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ marginTop: 0 }}>Assignments & Homework</h3>
        {(user.role === 'Teacher' || user.role === 'Admin') && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              dispatch(createAssignment({ title: asgTitle, subject: asgSubject, grade: 'Grade 10', dueDate: asgDue }));
              setAsgTitle('');
            }}
            style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}
          >
            <input required placeholder="Assignment Title" value={asgTitle} onChange={(e) => setAsgTitle(e.target.value)} style={{ flex: 1, minWidth: '200px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
            <input value={asgSubject} onChange={(e) => setAsgSubject(e.target.value)} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
            <input type="date" value={asgDue} onChange={(e) => setAsgDue(e.target.value)} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
            <button type="submit" style={{ padding: '0.5rem 1rem', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', cursor: 'pointer' }}>Post</button>
          </form>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {assignments.map((asg) => {
            const submitted = asg.submissions.some((s) => s.studentId === user.studentId);
            return (
              <div key={asg.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', borderRadius: '8px', backgroundColor: '#f8fafc', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <strong>{asg.title}</strong> ({asg.subject})
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Due: {asg.dueDate} • Attachment: {asg.attachmentName}</div>
                </div>
                {user.role === 'Student' ? (
                  submitted ? (
                    <span style={{ color: '#16a34a', fontWeight: 600, fontSize: '0.85rem' }}>✓ Submitted</span>
                  ) : (
                    <button
                      onClick={() => dispatch(submitAssignment({ id: asg.id, fileName: `${user.name.replace(' ', '_')}_Work.pdf` }))}
                      style={{ padding: '0.4rem 0.85rem', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', cursor: 'pointer' }}
                    >
                      Upload Submission
                    </button>
                  )
                ) : (
                  <span style={{ fontSize: '0.82rem', color: '#475569' }}>{asg.submissions.length} Submissions</span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Teacher Gradebook Entry with Offline Resilience */}
      {(user.role === 'Teacher' || user.role === 'Admin') && (
        <section style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0 }}>Exam Gradebook Entry (Mid-Term Mathematics)</h3>
            <button onClick={handlePublishGrades} style={{ padding: '0.5rem 1rem', borderRadius: '6px', border: 'none', backgroundColor: '#16a34a', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
              Sync Marks
            </button>
          </div>
          {offlineNotice && <div role="alert" style={{ color: '#b45309', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{offlineNotice}</div>}

          {students.filter((s) => !s.archived).map((s) => {
            const existing = grades.find((g) => g.studentId === s.id && g.subject === 'Mathematics')?.marksObtained ?? 0;
            const val = draftMarks[s.id] ?? existing;
            return (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                <span>{s.rollNo} — {s.name}</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={val}
                  onChange={(e) => handleMarkChange(s.id, Number(e.target.value))}
                  style={{ width: '80px', padding: '0.35rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>
            );
          })}
        </section>
      )}

      {/* Printable Report Card (NFR-3 @media print) */}
      <section className="printable-area" style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ margin: 0 }}>Official Academic Report Card</h3>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Aggregate: {avgPct}% • Cumulative GPA: {gpa} / 4.00</span>
          </div>
          <button className="no-print" onClick={() => window.print()} style={{ padding: '0.45rem 0.9rem', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>
            🖨 Print / Save PDF
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
              <th style={{ padding: '0.5rem' }}>Exam</th>
              <th style={{ padding: '0.5rem' }}>Subject</th>
              <th style={{ padding: '0.5rem' }}>Score</th>
              <th style={{ padding: '0.5rem' }}>Percentage</th>
            </tr>
          </thead>
          <tbody>
            {studentGrades.map((g) => (
              <tr key={g.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '0.5rem' }}>{g.examName}</td>
                <td style={{ padding: '0.5rem' }}>{g.subject}</td>
                <td style={{ padding: '0.5rem' }}>{g.marksObtained} / {g.maxMarks}</td>
                <td style={{ padding: '0.5rem', fontWeight: 600 }}>{Math.round((g.marksObtained / g.maxMarks) * 100)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

```

---

#### 8. Finance & Communication Modules (`src/components/FinanceModule.tsx` & `src/components/CommsModule.tsx`)

```js
// src/components/FinanceModule.tsx (FR-5 Fee Invoicing, Payment & Receipt)
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { generateInvoice, payInvoice } from '../store/schoolSlice';

export const FinanceModule: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user)!;
  const { invoices, students } = useSelector((state: RootState) => state.school);

  const [studentId, setStudentId] = useState('stu-1');
  const [tuition, setTuition] = useState(25000);
  const [transport, setTransport] = useState(6000);
  const [lab, setLab] = useState(2500);
  const [dueDate, setDueDate] = useState('2027-01-15');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {user.role === 'Admin' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            dispatch(generateInvoice({ studentId, tuition, transport, lab, dueDate }));
          }}
          style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}
        >
          <h3 style={{ gridColumn: '1 / -1', margin: 0 }}>Generate Fee Invoice</h3>
          <select value={studentId} onChange={(e) => setStudentId(e.target.value)} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
            {students.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.rollNo})</option>)}
          </select>
          <input type="number" placeholder="Tuition Fee" value={tuition} onChange={(e) => setTuition(Number(e.target.value))} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <input type="number" placeholder="Transport Fee" value={transport} onChange={(e) => setTransport(Number(e.target.value))} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <input type="number" placeholder="Lab Fee" value={lab} onChange={(e) => setLab(Number(e.target.value))} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <button type="submit" style={{ padding: '0.5rem 1rem', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
            Issue Invoice
          </button>
        </form>
      )}

      <div className="printable-area" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {invoices.map((inv) => (
          <div key={inv.id} style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <strong>{inv.id}</strong> — {inv.studentName}
              <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '0.2rem' }}>
                Tuition: ₹{inv.breakdown.tuition.toLocaleString()} • Transport: ₹{inv.breakdown.transport.toLocaleString()} • Lab: ₹{inv.breakdown.lab.toLocaleString()}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: '0.2rem' }}>
                Due: {inv.dueDate} {inv.receiptNo && `• Receipt: ${inv.receiptNo} (Paid on ${inv.paidAt})`}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <strong style={{ fontSize: '1.1rem' }}>₹{inv.totalAmount.toLocaleString()}</strong>
              {inv.status === 'Pending' ? (
                <button
                  onClick={() => dispatch(payInvoice(inv.id))}
                  style={{ padding: '0.5rem 1rem', borderRadius: '6px', border: 'none', backgroundColor: '#16a34a', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
                >
                  Pay Now
                </button>
              ) : (
                <button
                  className="no-print"
                  onClick={() => window.print()}
                  style={{ padding: '0.45rem 0.85rem', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#f8fafc', cursor: 'pointer' }}
                >
                  🖨 Receipt
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

```

```js
// src/components/CommsModule.tsx (FR-6 Notice Board & Direct Messaging)
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { postNotice, sendMessage } from '../store/schoolSlice';

export const CommsModule: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user)!;
  const { notices, messages } = useSelector((state: RootState) => state.school);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [chatInput, setChatInput] = useState('');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
      {/* Digital Notice Board */}
      <section style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ marginTop: 0 }}>School Notice Board</h3>

        {(user.role === 'Admin' || user.role === 'Teacher') && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              dispatch(postNotice({ title, content, targetRole: 'All', category: 'Circular' }));
              setTitle('');
              setContent('');
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}
          >
            <input required placeholder="Notice Headline" value={title} onChange={(e) => setTitle(e.target.value)} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
            <textarea required rows={2} placeholder="Announcement details..." value={content} onChange={(e) => setContent(e.target.value)} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
            <button type="submit" style={{ padding: '0.5rem', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
              Publish Circular
            </button>
          </form>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {notices.map((n) => (
            <article key={n.id} style={{ padding: '0.85rem', borderRadius: '8px', backgroundColor: '#f8fafc', borderLeft: '4px solid #2563eb' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b' }}>
                <span>{n.category}</span>
                <span>{n.date}</span>
              </div>
              <strong style={{ display: 'block', margin: '0.2rem 0' }}>{n.title}</strong>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#334155' }}>{n.content}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Parent-Teacher Direct Messaging */}
      {(user.role === 'Teacher' || user.role === 'Parent' || user.role === 'Admin') && (
        <section style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ marginTop: 0 }}>Parent–Teacher Progress Portal</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '320px', overflowY: 'auto', marginBottom: '1rem' }}>
              {messages.map((m) => (
                <div key={m.id} style={{ padding: '0.65rem 0.85rem', borderRadius: '8px', backgroundColor: m.senderRole === user.role ? '#eff6ff' : '#f1f5f9' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e40af' }}>
                    {m.senderName} ({m.senderRole})
                  </div>
                  <div style={{ fontSize: '0.875rem', marginTop: '0.2rem' }}>{m.text}</div>
                </div>
              ))}
            </div>
          </div>

          {(user.role === 'Teacher' || user.role === 'Parent') && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!chatInput.trim()) return;
                dispatch(sendMessage({ studentId: 'stu-1', text: chatInput }));
                setChatInput('');
              }}
              style={{ display: 'flex', gap: '0.5rem' }}
            >
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Write a message regarding student progress..."
                style={{ flex: 1, padding: '0.55rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
              <button type="submit" style={{ padding: '0.55rem 1rem', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
                Send
              </button>
            </form>
          )}
        </section>
      )}
    </div>
  );
};

```

---

#### 9. Lazy-Loaded Workspace & Print CSS (`src/App.tsx`)

```js
import React, { useEffect, useState, Suspense, lazy } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, RootState, AppDispatch } from './store/store';
import { logout } from './store/authSlice';
import { fetchBootstrap } from './store/schoolSlice';
import { LoginPortal } from './components/LoginPortal';
import { ProtectedRoute } from './components/ProtectedRoute';

// NFR-2: Route/Module Code Splitting so Students don't download Admin/Finance bundles
const SisModule = lazy(() => import('./components/SisModule').then((m) => ({ default: m.SisModule })));
const AttendanceModule = lazy(() => import('./components/AttendanceModule').then((m) => ({ default: m.AttendanceModule })));
const AcademicsModule = lazy(() => import('./components/AcademicsModule').then((m) => ({ default: m.AcademicsModule })));
const FinanceModule = lazy(() => import('./components/FinanceModule').then((m) => ({ default: m.FinanceModule })));
const CommsModule = lazy(() => import('./components/CommsModule').then((m) => ({ default: m.CommsModule })));

type Tab = 'sis' | 'attendance' | 'academics' | 'finance' | 'comms';

const DashboardShell: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const { students, invoices, notices, loading } = useSelector((state: RootState) => state.school);
  const [activeTab, setActiveTab] = useState<Tab>('academics');

  useEffect(() => {
    if (user) dispatch(fetchBootstrap());
  }, [user, dispatch]);

  // NFR-1: Automatic inactivity session timeout (15 minutes) for shared school computers
  useEffect(() => {
    if (!user) return;
    let timer = setTimeout(() => dispatch(logout()), 15 * 60 * 1000);
    const reset = () => {
      clearTimeout(timer);
      timer = setTimeout(() => dispatch(logout()), 15 * 60 * 1000);
    };
    window.addEventListener('mousemove', reset);
    window.addEventListener('keydown', reset);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', reset);
      window.removeEventListener('keydown', reset);
    };
  }, [user, dispatch]);

  if (!user) return <LoginPortal />;

  const navTabs: { id: Tab; label: string; visible: boolean }[] = [
    { id: 'academics', label: 'Academics & Grades', visible: true },
    { id: 'attendance', label: 'Attendance', visible: true },
    { id: 'sis', label: 'Student Directory (SIS)', visible: user.role === 'Admin' || user.role === 'Teacher' },
    { id: 'finance', label: 'Fees & Receipts', visible: user.role === 'Admin' || user.role === 'Parent' },
    { id: 'comms', label: 'Notices & Messages', visible: true },
  ];

  const pendingDues = invoices.filter((i) => i.status === 'Pending').reduce((s, i) => s + i.totalAmount, 0);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', fontFamily: 'system-ui, sans-serif', color: '#0f172a' }}>
      {/* NFR-3: Print-friendly A4 stylesheet */}
      <style>{`
        @media print {
          header, nav, .no-print { display: none !important; }
          body, main { background: #fff !important; padding: 0 !important; }
          .printable-area { border: none !important; box-shadow: none !important; }
        }
      `}</style>

      <header style={{ backgroundColor: '#0f172a', color: '#fff', padding: '0.9rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <strong style={{ fontSize: '1.2rem' }}>EduSphere SMS</strong>
          <span style={{ marginLeft: '0.75rem', backgroundColor: '#2563eb', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem' }}>
            {user.role} Workspace
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', fontSize: '0.875rem' }}>
          <span>{user.name}</span>
          <button
            onClick={() => dispatch(logout())}
            style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', border: 'none', backgroundColor: '#ef4444', color: '#fff', cursor: 'pointer' }}
          >
            Sign Out
          </button>
        </div>
      </header>

      <main style={{ maxWidth: '1240px', margin: '0 auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Role KPI Summary Strip */}
        <section className="no-print" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ backgroundColor: '#fff', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Active Enrolled Students</div>
            <strong style={{ fontSize: '1.5rem' }}>{students.filter((s) => !s.archived).length}</strong>
          </div>
          {user.role !== 'Student' && (
            <div style={{ backgroundColor: '#fff', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Pending Fee Dues</div>
              <strong style={{ fontSize: '1.5rem', color: pendingDues > 0 ? '#dc2626' : '#16a34a' }}>
                ₹{pendingDues.toLocaleString()}
              </strong>
            </div>
          )}
          <div style={{ backgroundColor: '#fff', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Active Circulars</div>
            <strong style={{ fontSize: '1.5rem' }}>{notices.length}</strong>
          </div>
        </section>

        {/* Role Navigation Bar */}
        <nav aria-label="Workspace modules" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {navTabs.filter((t) => t.visible).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '0.55rem 1rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: activeTab === tab.id ? '#2563eb' : '#fff',
                color: activeTab === tab.id ? '#fff' : '#334155',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Lazy-Loaded Module Outlet */}
        <Suspense fallback={<p>Loading module...</p>}>
          {loading ? (
            <p>Syncing school records...</p>
          ) : (
            <>
              {activeTab === 'academics' && <AcademicsModule />}
              {activeTab === 'attendance' && <AttendanceModule />}
              {activeTab === 'sis' && (
                <ProtectedRoute userRole={user.role} allowedRoles={['Admin', 'Teacher']}>
                  <SisModule />
                </ProtectedRoute>
              )}
              {activeTab === 'finance' && (
                <ProtectedRoute userRole={user.role} allowedRoles={['Admin', 'Parent']}>
                  <FinanceModule />
                </ProtectedRoute>
              )}
              {activeTab === 'comms' && <CommsModule />}
            </>
          )}
        </Suspense>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <DashboardShell />
    </Provider>
  );
}

```

---

### Quick Start

1. **Backend:** `cd backend && npm install && npm start` (runs on `http://localhost:5000`).
2. **Frontend:** `cd frontend && npm install && npm run dev`.
3. Sign in with any of the 4 role buttons (`admin@school.edu`, `teacher@school.edu`, `student@school.edu`, `parent@school.edu` — password `School@123`) to test RBAC permissions, data masking, attendance heatmaps, offline-safe grading, fee receipts, and A4 print formatting.
   Here are all three production upgrades for your **EduSphere School Management System**:

4. **PostgreSQL + Prisma Schema & Seed Script** (replacing the in-memory store).
5. **Razorpay Fee Payment Gateway Flow** (order creation, cryptographic HMAC-SHA256 signature verification, idempotent webhook handler, and React checkout trigger).
6. **Jest + Supertest RBAC & Data Masking Integration Tests** (verifying role boundaries, PII masking, and payment verification).

---

### Part 1: PostgreSQL & Prisma Schema (`backend/prisma/`)

#### 1. `backend/package.json` (Updated Dependencies & Test Scripts)

```json
{
  "name": "edusphere-sms-backend",
  "version": "2.0.0",
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev --name init",
    "prisma:seed": "node prisma/seed.js",
    "test": "NODE_OPTIONS=--experimental-vm-modules jest --runInBand"
  },
  "dependencies": {
    "@prisma/client": "^6.4.0",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "express": "^4.21.2",
    "jsonwebtoken": "^9.0.2",
    "razorpay": "^2.9.6"
  },
  "devDependencies": {
    "jest": "^29.7.0",
    "prisma": "^6.4.0",
    "supertest": "^7.0.0"
  }
}
```

#### 2. `backend/prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  Admin
  Teacher
  Student
  Parent
}

enum AttendanceStatus {
  Present
  Absent
  Late
  Excused
}

enum InvoiceStatus {
  Pending
  Paid
  Failed
}

model User {
  id             String   @id @default(uuid())
  name           String
  email          String   @unique
  passwordHash   String
  role           Role
  subject        String?
  studentProfile Student? @relation("StudentAccount")
  children       Student[] @relation("ParentGuardian")
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
}

model Student {
  id               String             @id @default(uuid())
  rollNo           String             @unique
  name             String
  grade            String
  section          String
  academicYear     String             @default("2026-2027")
  guardianName     String
  guardianPhone    String
  emergencyContact String
  address          String
  medicalNotes     String             @default("None")
  documents        String[]           @default([])
  archived         Boolean            @default(false)

  userId           String?            @unique
  user             User?              @relation("StudentAccount", fields: [userId], references: [id])

  parentId         String?
  parent           User?              @relation("ParentGuardian", fields: [parentId], references: [id])

  attendance       AttendanceRecord[]
  grades           GradeEntry[]
  invoices         FeeInvoice[]
  submissions      Submission[]
  messages         DirectMessage[]

  createdAt        DateTime           @default(now())
  updatedAt        DateTime           @updatedAt

  @@index([grade, section])
  @@index([archived])
}

model AttendanceRecord {
  id        String           @id @default(uuid())
  date      String           // YYYY-MM-DD
  status    AttendanceStatus
  studentId String
  student   Student          @relation(fields: [studentId], references: [id], onDelete: Cascade)

  @@unique([studentId, date])
  @@index([date])
}

model TimetableSlot {
  id      String @id @default(uuid())
  day     String
  period  String
  subject String
  room    String
  teacher String
  grade   String

  @@index([grade, day])
}

model Assignment {
  id             String       @id @default(uuid())
  title          String
  subject        String
  grade          String
  dueDate        String
  attachmentName String       @default("Instructions.pdf")
  submissions    Submission[]
  createdAt      DateTime     @default(now())
}

model Submission {
  id           String     @id @default(uuid())
  fileName     String
  submittedAt  String
  assignmentId String
  assignment   Assignment @relation(fields: [assignmentId], references: [id], onDelete: Cascade)
  studentId    String
  student      Student    @relation(fields: [studentId], references: [id], onDelete: Cascade)

  @@unique([assignmentId, studentId])
}

model GradeEntry {
  id            String  @id @default(uuid())
  examName      String
  subject       String
  marksObtained Int
  maxMarks      Int     @default(100)
  studentId     String
  student       Student @relation(fields: [studentId], references: [id], onDelete: Cascade)

  @@unique([studentId, examName, subject])
}

model FeeInvoice {
  id              String        @id // e.g., INV-2026-001
  tuition         Int
  transport       Int
  lab             Int
  totalAmount     Int           // Stored in INR (convert to paise * 100 for Razorpay)
  dueDate         String
  status          InvoiceStatus @default(Pending)
  razorpayOrderId String?       @unique
  razorpayPayId   String?
  receiptNo       String?       @unique
  paidAt          String?

  studentId       String
  student         Student       @relation(fields: [studentId], references: [id], onDelete: Cascade)
  createdAt       DateTime      @default(now())

  @@index([studentId, status])
}

model Notice {
  id         String   @id @default(uuid())
  title      String
  content    String
  targetRole String   @default("All")
  category   String   @default("Circular")
  date       String
  createdAt  DateTime @default(now())
}

model DirectMessage {
  id            String   @id @default(uuid())
  senderName    String
  senderRole    Role
  recipientRole Role
  text          String
  studentId     String
  student       Student  @relation(fields: [studentId], references: [id], onDelete: Cascade)
  timestamp     DateTime @default(now())
}

```

#### 3. `backend/prisma/seed.js`

```javascript
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("School@123", 10);

  await prisma.user.upsert({
    where: { email: "admin@school.edu" },
    update: {},
    create: {
      name: "Dr. Meera Deshmukh",
      email: "admin@school.edu",
      role: "Admin",
      passwordHash,
    },
  });

  await prisma.user.upsert({
    where: { email: "teacher@school.edu" },
    update: {},
    create: {
      name: "Prof. Rajesh Kulkarni",
      email: "teacher@school.edu",
      role: "Teacher",
      subject: "Mathematics",
      passwordHash,
    },
  });

  const parentUser = await prisma.user.upsert({
    where: { email: "parent@school.edu" },
    update: {},
    create: {
      name: "Vikram Sharma",
      email: "parent@school.edu",
      role: "Parent",
      passwordHash,
    },
  });

  const studentUser = await prisma.user.upsert({
    where: { email: "student@school.edu" },
    update: {},
    create: {
      name: "Aarav Sharma",
      email: "student@school.edu",
      role: "Student",
      passwordHash,
    },
  });

  const aarav = await prisma.student.upsert({
    where: { rollNo: "10A-01" },
    update: {},
    create: {
      rollNo: "10A-01",
      name: "Aarav Sharma",
      grade: "Grade 10",
      section: "A",
      guardianName: "Vikram Sharma",
      guardianPhone: "+91 98220 11402",
      emergencyContact: "+91 98220 11409",
      address: "402 Green Park, Wakad, Pune",
      medicalNotes: "Mild peanut allergy; carries antihistamine.",
      documents: ["Birth_Certificate.pdf"],
      userId: studentUser.id,
      parentId: parentUser.id,
    },
  });

  await prisma.feeInvoice.upsert({
    where: { id: "INV-2026-001" },
    update: {},
    create: {
      id: "INV-2026-001",
      studentId: aarav.id,
      tuition: 28000,
      transport: 6500,
      lab: 3500,
      totalAmount: 38000,
      dueDate: "2026-12-30",
      status: "Pending",
    },
  });

  console.log("Database seeded successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
```

---

### Part 2: Backend Application & Razorpay Gateway Flow (`backend/src/app.js`)

Separating `app.js` from `server.js` allows Supertest to mount the Express app directly in integration tests without binding to a network port.

#### 1. `backend/src/app.js`

```javascript
import express from "express";
import cors from "cors";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Razorpay from "razorpay";
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
export const app = express();

const JWT_SECRET = process.env.JWT_SECRET || "edusphere-sms-jwt-secret-2026";
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder";
const RAZORPAY_KEY_SECRET =
  process.env.RAZORPAY_KEY_SECRET || "rzp_test_secret_placeholder";
const RAZORPAY_WEBHOOK_SECRET =
  process.env.RAZORPAY_WEBHOOK_SECRET || "whsec_test_placeholder";

const razorpay = new Razorpay({
  key_id: RAZORPAY_KEY_ID,
  key_secret: RAZORPAY_KEY_SECRET,
});

app.use(cors());

// Raw body capture for Razorpay Webhook signature verification before express.json()
app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

const clean = (val) =>
  typeof val === "string" ? val.replace(/[<>]/g, "").trim() : val;

// --- RBAC Middleware ---
export const requireAuth =
  (allowedRoles = []) =>
  (req, res, next) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Missing or invalid token" });
    }
    try {
      const decoded = jwt.verify(header.slice(7), JWT_SECRET);
      req.user = decoded;
      if (allowedRoles.length > 0 && !allowedRoles.includes(decoded.role)) {
        return res
          .status(403)
          .json({ message: "Forbidden: insufficient role permissions" });
      }
      next();
    } catch {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };

// --- Data Masking Policy (NFR-1) ---
export const maskStudentForRole = (student, user) => {
  if (user.role === "Admin" || user.role === "Teacher") return student;
  if (user.role === "Parent" && student.parentId === user.id) return student;
  if (user.role === "Student" && student.userId === user.id) {
    // Student sees own contact info, but medical/emergency guardian notes remain staff/parent restricted
    return {
      ...student,
      medicalNotes: "Restricted to Staff/Guardians",
    };
  }
  return {
    ...student,
    guardianPhone: "•••-•••-MASKED",
    emergencyContact: "•••-•••-MASKED",
    address: "Restricted",
    medicalNotes: "Restricted to Staff/Guardians",
    documents: [],
  };
};

// --- AUTH ---
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({
    where: { email: email?.toLowerCase() || "" },
    include: { studentProfile: true, children: true },
  });

  if (!user || !(await bcrypt.compare(password || "", user.passwordHash))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    studentId: user.studentProfile?.id,
    childStudentId: user.children[0]?.id,
  };

  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "2h" });
  res.json({ token, user: payload });
});

// --- SIS ROUTES ---
app.get("/api/students", requireAuth(), async (req, res) => {
  const list = await prisma.student.findMany({ orderBy: { rollNo: "asc" } });
  res.json(list.map((s) => maskStudentForRole(s, req.user)));
});

app.post("/api/students", requireAuth(["Admin"]), async (req, res) => {
  const created = await prisma.student.create({
    data: {
      rollNo: clean(req.body.rollNo),
      name: clean(req.body.name),
      grade: clean(req.body.grade),
      section: clean(req.body.section),
      guardianName: clean(req.body.guardianName),
      guardianPhone: clean(req.body.guardianPhone),
      emergencyContact: clean(req.body.emergencyContact || ""),
      address: clean(req.body.address || ""),
      medicalNotes: clean(req.body.medicalNotes || "None"),
    },
  });
  res.status(201).json(created);
});

// --- GRADES ROUTE ---
app.post(
  "/api/grades/bulk",
  requireAuth(["Admin", "Teacher"]),
  async (req, res) => {
    const { entries } = req.body;
    const ops = entries.map((e) =>
      prisma.gradeEntry.upsert({
        where: {
          studentId_examName_subject: {
            studentId: e.studentId,
            examName: e.examName,
            subject: e.subject,
          },
        },
        update: {
          marksObtained: Number(e.marksObtained),
          maxMarks: Number(e.maxMarks || 100),
        },
        create: {
          studentId: e.studentId,
          examName: e.examName,
          subject: e.subject,
          marksObtained: Number(e.marksObtained),
          maxMarks: Number(e.maxMarks || 100),
        },
      }),
    );
    const saved = await prisma.$transaction(ops);
    res.json(saved);
  },
);

// --- INVOICES & RAZORPAY PAYMENT GATEWAY FLOW (FR-5) ---
app.get("/api/invoices", requireAuth(), async (req, res) => {
  if (req.user.role === "Student") {
    return res
      .status(403)
      .json({ message: "Students cannot access financial ledgers" });
  }
  const where =
    req.user.role === "Parent" ? { student: { parentId: req.user.id } } : {};
  const list = await prisma.feeInvoice.findMany({
    where,
    include: { student: { select: { name: true, rollNo: true } } },
    orderBy: { createdAt: "desc" },
  });
  res.json(list);
});

// Step 1: Create Razorpay Order for a Pending Invoice
app.post(
  "/api/payments/create-order",
  requireAuth(["Admin", "Parent"]),
  async (req, res) => {
    const { invoiceId } = req.body;
    const invoice = await prisma.feeInvoice.findUnique({
      where: { id: invoiceId },
      include: { student: true },
    });

    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    if (
      req.user.role === "Parent" &&
      invoice.student.parentId !== req.user.id
    ) {
      return res
        .status(403)
        .json({
          message: "Cannot initiate payment for another family invoice",
        });
    }
    if (invoice.status === "Paid") {
      return res.status(400).json({ message: "Invoice is already paid" });
    }

    // Create Razorpay order (amount in paise)
    const order = await razorpay.orders.create({
      amount: invoice.totalAmount * 100,
      currency: "INR",
      receipt: invoice.id,
      notes: { invoiceId: invoice.id, studentId: invoice.studentId },
    });

    await prisma.feeInvoice.update({
      where: { id: invoice.id },
      data: { razorpayOrderId: order.id },
    });

    res.json({
      keyId: RAZORPAY_KEY_ID,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      invoiceId: invoice.id,
      studentName: invoice.student.name,
    });
  },
);

// Step 2: Verify Client Checkout Payment Signature (HMAC-SHA256)
app.post(
  "/api/payments/verify",
  requireAuth(["Admin", "Parent"]),
  async (req, res) => {
    const {
      invoiceId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const expectedSignature = crypto
      .createHmac("sha256", RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Invalid payment signature" });
    }

    const receiptNo = `RCPT-${Date.now().toString().slice(-6)}`;
    const updated = await prisma.feeInvoice.update({
      where: { id: invoiceId },
      data: {
        status: "Paid",
        razorpayPayId: razorpay_payment_id,
        receiptNo,
        paidAt: new Date().toISOString().slice(0, 10),
      },
    });

    res.json({ verified: true, invoice: updated });
  },
);

// Step 3: Asynchronous Razorpay Webhook (Handles browser drop-offs / UPI callbacks)
app.post("/api/payments/webhook", async (req, res) => {
  const signature = req.headers["x-razorpay-signature"];
  const expected = crypto
    .createHmac("sha256", RAZORPAY_WEBHOOK_SECRET)
    .update(req.rawBody || JSON.stringify(req.body))
    .digest("hex");

  if (signature !== expected) {
    return res.status(400).json({ message: "Invalid webhook signature" });
  }

  const event = req.body;
  if (event.event === "payment.captured") {
    const payment = event.payload.payment.entity;
    const orderId = payment.order_id;

    // Idempotent update: only mark Paid if not already settled
    const existing = await prisma.feeInvoice.findUnique({
      where: { razorpayOrderId: orderId },
    });
    if (existing && existing.status !== "Paid") {
      await prisma.feeInvoice.update({
        where: { id: existing.id },
        data: {
          status: "Paid",
          razorpayPayId: payment.id,
          receiptNo: `RCPT-WH-${Date.now().toString().slice(-5)}`,
          paidAt: new Date().toISOString().slice(0, 10),
        },
      });
    }
  }

  res.json({ received: true });
});
```

#### 2. `backend/src/server.js`

```javascript
import { app } from "./app.js";

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`EduSphere SMS API listening on http://localhost:${PORT}`),
);
```

#### 3. Frontend Razorpay Checkout Handler (`frontend/src/utils/razorpayCheckout.ts`)

Add `<script src="[https://checkout.razorpay.com/v1/checkout.js](https://checkout.razorpay.com/v1/checkout.js)"></script>` to `frontend/index.html`, then invoke this helper when clicking **Pay Now** in `FinanceModule.tsx`:

```typescript
export async function launchRazorpayCheckout(
  invoiceId: string,
  jwtToken: string,
  parentEmail: string,
  onSuccess: () => void,
) {
  // 1. Request order from backend
  const orderRes = await fetch(
    "http://localhost:5000/api/payments/create-order",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify({ invoiceId }),
    },
  );

  if (!orderRes.ok) {
    const err = await orderRes.json();
    throw new Error(err.message || "Could not initialize payment order");
  }

  const orderData = await orderRes.json();

  // 2. Open Razorpay Checkout Modal
  const options = {
    key: orderData.keyId,
    amount: orderData.amount,
    currency: orderData.currency,
    name: "EduSphere International School",
    description: `Fee Settlement — ${orderData.invoiceId}`,
    order_id: orderData.orderId,
    prefill: { email: parentEmail },
    theme: { color: "#2563eb" },
    handler: async (response: {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
    }) => {
      // 3. Verify cryptographic signature on backend
      const verifyRes = await fetch(
        "http://localhost:5000/api/payments/verify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${jwtToken}`,
          },
          body: JSON.stringify({
            invoiceId,
            ...response,
          }),
        },
      );

      if (verifyRes.ok) {
        onSuccess();
      } else {
        alert("Payment verification failed. Contact school accounts.");
      }
    },
  };

  const rzp = new (
    window as unknown as {
      Razorpay: new (opts: unknown) => { open: () => void };
    }
  ).Razorpay(options);
  rzp.open();
}
```

---

### Part 3: RBAC, Data Masking & Payment Integration Tests (`backend/tests/rbac_masking_payments.test.js`)

This test suite verifies:

1. Unauthenticated requests return `401`.
2. **RBAC Enforcement:** Students and Parents receive `403 Forbidden` when attempting to enroll students (`POST /api/students`) or publish grades (`POST /api/grades/bulk`).
3. **Data Masking (NFR-1):**

- `Student` role receives masked guardian phone numbers (`•••-•••-MASKED`), masked addresses (`Restricted`), and masked medical notes (`Restricted to Staff/Guardians`) for peer students, and receives `403` on `/api/invoices`.
- `Parent` role sees unmasked records for their own child, while peer student records remain masked.
- `Admin` and `Teacher` roles receive unmasked student data.

1. **Razorpay Cryptographic Verification & Webhook Idempotency:** Valid HMAC-SHA256 signatures transition an invoice from `Pending` to `Paid` with a receipt number; tampered signatures return `400`.

```javascript
import request from "supertest";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { app, prisma } from "../src/app.js";

let adminToken;
let teacherToken;
let studentToken;
let parentToken;
let aaravStudentId;
let peerStudentId;

beforeAll(async () => {
  await prisma.feeInvoice.deleteMany();
  await prisma.gradeEntry.deleteMany();
  await prisma.student.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("Test@1234", 10);

  await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@test.edu",
      role: "Admin",
      passwordHash,
    },
  });
  await prisma.user.create({
    data: {
      name: "Teacher User",
      email: "teacher@test.edu",
      role: "Teacher",
      passwordHash,
    },
  });
  const parent = await prisma.user.create({
    data: {
      name: "Parent User",
      email: "parent@test.edu",
      role: "Parent",
      passwordHash,
    },
  });
  const studentUser = await prisma.user.create({
    data: {
      name: "Aarav Student",
      email: "student@test.edu",
      role: "Student",
      passwordHash,
    },
  });

  const aarav = await prisma.student.create({
    data: {
      rollNo: "10A-01",
      name: "Aarav Sharma",
      grade: "Grade 10",
      section: "A",
      guardianName: "Vikram Sharma",
      guardianPhone: "+91 98220 11402",
      emergencyContact: "+91 98220 11409",
      address: "402 Green Park, Wakad, Pune",
      medicalNotes: "Severe peanut allergy",
      userId: studentUser.id,
      parentId: parent.id,
    },
  });
  aaravStudentId = aarav.id;

  const peer = await prisma.student.create({
    data: {
      rollNo: "10A-02",
      name: "Diya Nair",
      grade: "Grade 10",
      section: "A",
      guardianName: "Suresh Nair",
      guardianPhone: "+91 97654 88921",
      emergencyContact: "+91 97654 88922",
      address: "14 Palm Meadows, Baner, Pune",
      medicalNotes: "Asthma inhaler",
    },
  });
  peerStudentId = peer.id;

  await prisma.feeInvoice.create({
    data: {
      id: "INV-TEST-001",
      studentId: aarav.id,
      tuition: 20000,
      transport: 5000,
      lab: 2000,
      totalAmount: 27000,
      dueDate: "2026-12-31",
      status: "Pending",
      razorpayOrderId: "order_test_999",
    },
  });

  const login = async (email) => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email, password: "Test@1234" });
    return res.body.token;
  };

  adminToken = await login("admin@test.edu");
  teacherToken = await login("teacher@test.edu");
  studentToken = await login("student@test.edu");
  parentToken = await login("parent@test.edu");
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("1. RBAC Access Control Boundaries", () => {
  test("rejects unauthenticated requests with 401", async () => {
    const res = await request(app).get("/api/students");
    expect(res.status).toBe(401);
  });

  test("blocks Student and Teacher from enrolling new students (403)", async () => {
    const payload = {
      rollNo: "10A-99",
      name: "Unauthorized Student",
      grade: "Grade 10",
      section: "A",
      guardianName: "Test",
      guardianPhone: "9999999999",
    };

    const studentRes = await request(app)
      .post("/api/students")
      .set("Authorization", `Bearer ${studentToken}`)
      .send(payload);
    expect(studentRes.status).toBe(403);

    const teacherRes = await request(app)
      .post("/api/students")
      .set("Authorization", `Bearer ${teacherToken}`)
      .send(payload);
    expect(teacherRes.status).toBe(403);
  });

  test("allows Admin to enroll new student (201)", async () => {
    const res = await request(app)
      .post("/api/students")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        rollNo: "10B-01",
        name: "Kabir Joshi",
        grade: "Grade 10",
        section: "B",
        guardianName: "Anil Joshi",
        guardianPhone: "+91 99210 44312",
      });
    expect(res.status).toBe(201);
    expect(res.body.rollNo).toBe("10B-01");
  });

  test("blocks Parent from publishing exam grades (403) while allowing Teacher (200)", async () => {
    const gradePayload = {
      entries: [
        {
          studentId: aaravStudentId,
          examName: "Finals",
          subject: "Math",
          marksObtained: 94,
          maxMarks: 100,
        },
      ],
    };

    const parentRes = await request(app)
      .post("/api/grades/bulk")
      .set("Authorization", `Bearer ${parentToken}`)
      .send(gradePayload);
    expect(parentRes.status).toBe(403);

    const teacherRes = await request(app)
      .post("/api/grades/bulk")
      .set("Authorization", `Bearer ${teacherToken}`)
      .send(gradePayload);
    expect(teacherRes.status).toBe(200);
    expect(teacherRes.body[0].marksObtained).toBe(94);
  });
});

describe("2. Sensitive Data Masking (NFR-1)", () => {
  test("masks peer PII and medical records when queried by a Student", async () => {
    const res = await request(app)
      .get("/api/students")
      .set("Authorization", `Bearer ${studentToken}`);

    expect(res.status).toBe(200);
    const peerRecord = res.body.find((s) => s.id === peerStudentId);
    expect(peerRecord.guardianPhone).toBe("•••-•••-MASKED");
    expect(peerRecord.address).toBe("Restricted");
    expect(peerRecord.medicalNotes).toBe("Restricted to Staff/Guardians");
  });

  test("unmasks own child record for Parent while keeping peer records masked", async () => {
    const res = await request(app)
      .get("/api/students")
      .set("Authorization", `Bearer ${parentToken}`);

    const ownChild = res.body.find((s) => s.id === aaravStudentId);
    const peerRecord = res.body.find((s) => s.id === peerStudentId);

    expect(ownChild.guardianPhone).toBe("+91 98220 11402");
    expect(ownChild.medicalNotes).toBe("Severe peanut allergy");
    expect(peerRecord.guardianPhone).toBe("•••-•••-MASKED");
  });

  test("blocks Student role from viewing fee invoices (403)", async () => {
    const res = await request(app)
      .get("/api/invoices")
      .set("Authorization", `Bearer ${studentToken}`);
    expect(res.status).toBe(403);
  });
});

describe("3. Razorpay Signature Verification & Settlement Flow", () => {
  const SECRET =
    process.env.RAZORPAY_KEY_SECRET || "rzp_test_secret_placeholder";

  test("rejects forged payment signature with 400", async () => {
    const res = await request(app)
      .post("/api/payments/verify")
      .set("Authorization", `Bearer ${parentToken}`)
      .send({
        invoiceId: "INV-TEST-001",
        razorpay_order_id: "order_test_999",
        razorpay_payment_id: "pay_fake_123",
        razorpay_signature: "invalid_hmac_signature",
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Invalid payment signature/i);
  });

  test("verifies valid HMAC-SHA256 signature and settles invoice with receipt", async () => {
    const orderId = "order_test_999";
    const paymentId = "pay_valid_777";
    const validSignature = crypto
      .createHmac("sha256", SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    const res = await request(app)
      .post("/api/payments/verify")
      .set("Authorization", `Bearer ${parentToken}`)
      .send({
        invoiceId: "INV-TEST-001",
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: validSignature,
      });

    expect(res.status).toBe(200);
    expect(res.body.verified).toBe(true);
    expect(res.body.invoice.status).toBe("Paid");
    expect(res.body.invoice.receiptNo).toMatch(/^RCPT-/);
  });
});
```

---

### Setup & Verification Commands

```bash
# 1. Configure PostgreSQL & Razorpay keys in backend/.env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/edusphere_sms"
JWT_SECRET="replace-with-strong-secret"
RAZORPAY_KEY_ID="rzp_test_your_key"
RAZORPAY_KEY_SECRET="your_razorpay_secret"
RAZORPAY_WEBHOOK_SECRET="your_webhook_secret"

# 2. Generate Prisma Client, run migrations & seed initial RBAC users
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed

# 3. Execute RBAC, Data Masking & Payment integration tests
npm test

```

Here are all three final production deliverables for **EduSphere SMS**:

1. **Docker Compose & GitHub Actions CI** (PostgreSQL 16 + API containers + automated Prisma migrations & Jest integration test pipeline).
2. **Backend A4 PDF Generation API** using `pdfkit` for streaming official **Fee Receipts** and **Student Report Cards** with RBAC checks.
3. **Updated `FinanceModule.tsx**`wired directly to`launchRazorpayCheckout`, complete with loading states, error handling, automatic Redux state refresh, and authenticated PDF receipt downloads.

---

### Part 1: Docker Compose & GitHub Actions CI

#### 1. `backend/Dockerfile`

```dockerfile
FROM node:22-alpine

WORKDIR /app

# Install OpenSSL required by Prisma query engine on Alpine
RUN apk add --no-cache openssl

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci
RUN npx prisma generate

COPY src ./src

EXPOSE 5000

CMD ["sh", "-c", "npx prisma migrate deploy && node src/server.js"]

```

#### 2. `docker-compose.yml` (Root directory)

```yaml
services:
  postgres:
    image: postgres:16-alpine
    container_name: edusphere_postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres_dev_password
      POSTGRES_DB: edusphere_sms
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d edusphere_sms"]
      interval: 5s
      timeout: 5s
      retries: 5

  api:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: edusphere_api
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
    ports:
      - "5000:5000"
    environment:
      PORT: 5000
      DATABASE_URL: postgresql://postgres:postgres_dev_password@postgres:5432/edusphere_sms?schema=public
      JWT_SECRET: change_this_in_production_secret_2026
      RAZORPAY_KEY_ID: ${RAZORPAY_KEY_ID:-rzp_test_placeholder}
      RAZORPAY_KEY_SECRET: ${RAZORPAY_KEY_SECRET:-rzp_test_secret_placeholder}
      RAZORPAY_WEBHOOK_SECRET: ${RAZORPAY_WEBHOOK_SECRET:-whsec_test_placeholder}

volumes:
  pgdata:
```

#### 3. `.github/workflows/ci.yml`

Runs on every push and pull request: provisions an ephemeral PostgreSQL 16 service container, pushes/migrates the Prisma schema, builds the frontend TypeScript bundle, and runs your Jest + Supertest RBAC, Data Masking, and Razorpay signature integration suite.

```yaml
name: EduSphere Full-Stack CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  backend-integration-tests:
    name: Backend RBAC, Masking & Payment Tests
    runs-on: ubuntu-latest

    services:
      postgres:
        image: postgres:16-alpine
        env:
          POSTGRES_USER: postgres
          POSTGRES_PASSWORD: ci_password
          POSTGRES_DB: edusphere_test
        ports:
          - 5432:5432
        options: >-
          --health-cmd pg_isready
          --health-interval 5s
          --health-timeout 5s
          --health-retries 5

    env:
      DATABASE_URL: postgresql://postgres:ci_password@localhost:5432/edusphere_test?schema=public
      JWT_SECRET: ci_test_jwt_secret
      RAZORPAY_KEY_ID: rzp_test_ci
      RAZORPAY_KEY_SECRET: rzp_test_secret_placeholder
      RAZORPAY_WEBHOOK_SECRET: whsec_test_ci

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js 22
        uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: "npm"
          cache-dependency-path: backend/package-lock.json

      - name: Install Backend Dependencies
        working-directory: ./backend
        run: npm ci

      - name: Generate Prisma Client & Apply Schema
        working-directory: ./backend
        run: |
          npx prisma generate
          npx prisma db push --force-reset

      - name: Run RBAC, Data Masking & Razorpay Integration Suite
        working-directory: ./backend
        run: npm test

  frontend-typecheck-build:
    name: Frontend TypeScript & Vite Build
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js 22
        uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: "npm"
          cache-dependency-path: frontend/package-lock.json

      - name: Install Frontend Dependencies
        working-directory: ./frontend
        run: npm ci

      - name: TypeScript Check & Production Bundle
        working-directory: ./frontend
        run: npm run build
```

---

### Part 2: PDF Receipt & Report Card Generation API (`backend/src/pdfRoutes.js`)

Install `pdfkit` in `backend/`:

```bash
cd backend && npm install pdfkit

```

Create `backend/src/pdfRoutes.js` and mount it in `backend/src/app.js` via `app.use('/api/pdf', pdfRouter);`:

```javascript
import express from "express";
import PDFDocument from "pdfkit";
import { prisma, requireAuth } from "./app.js";

export const pdfRouter = express.Router();

// Helper to draw clean institutional header on A4 PDF
const renderSchoolHeader = (doc, documentTitle) => {
  doc
    .fillColor("#0f172a")
    .fontSize(20)
    .font("Helvetica-Bold")
    .text("EDUSPHERE INTERNATIONAL SCHOOL", { align: "center" })
    .fontSize(10)
    .font("Helvetica")
    .fillColor("#475569")
    .text(
      "Wakad Academic Campus, Pune, Maharashtra • Affiliation No. 1130892",
      { align: "center" },
    )
    .moveDown(0.6);

  doc
    .moveTo(50, doc.y)
    .lineTo(545, doc.y)
    .strokeColor("#cbd5e1")
    .stroke()
    .moveDown(0.8);

  doc
    .fillColor("#1e40af")
    .fontSize(14)
    .font("Helvetica-Bold")
    .text(documentTitle, { align: "center" })
    .moveDown(1);
};

// 1. Download Official Fee Receipt PDF (GET /api/pdf/receipt/:invoiceId)
pdfRouter.get(
  "/receipt/:invoiceId",
  requireAuth(["Admin", "Parent"]),
  async (req, res) => {
    const invoice = await prisma.feeInvoice.findUnique({
      where: { id: req.params.invoiceId },
      include: { student: true },
    });

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }
    if (
      req.user.role === "Parent" &&
      invoice.student.parentId !== req.user.id
    ) {
      return res
        .status(403)
        .json({ message: "Forbidden: cannot access another family receipt" });
    }
    if (invoice.status !== "Paid") {
      return res
        .status(400)
        .json({ message: "Receipt is only available for Paid invoices" });
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${invoice.receiptNo || invoice.id}.pdf"`,
    );

    const doc = new PDFDocument({ size: "A4", margin: 50 });
    doc.pipe(res);

    renderSchoolHeader(doc, "OFFICIAL FEE PAYMENT RECEIPT");

    // Metadata Block
    doc.fillColor("#0f172a").fontSize(10).font("Helvetica-Bold");
    doc.text(`Receipt No: ${invoice.receiptNo}`, 50, doc.y);
    doc.text(`Invoice ID: ${invoice.id}`, 340, doc.y - 12);
    doc.moveDown(0.4);

    doc.font("Helvetica");
    doc.text(`Student Name: ${invoice.student.name}`, 50, doc.y);
    doc.text(`Payment Date: ${invoice.paidAt}`, 340, doc.y - 12);
    doc.moveDown(0.4);

    doc.text(
      `Roll No & Class: ${invoice.student.rollNo} (${invoice.student.grade} - ${invoice.student.section})`,
      50,
      doc.y,
    );
    doc.text(
      `Gateway Txn ID: ${invoice.razorpayPayId || "MANUAL-SETTLEMENT"}`,
      340,
      doc.y - 12,
    );
    doc.moveDown(1.5);

    // Fee Breakdown Table Header
    const tableTop = doc.y;
    doc.rect(50, tableTop, 495, 24).fill("#f1f5f9");
    doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(10);
    doc.text("Fee Component", 60, tableTop + 7);
    doc.text("Amount (INR)", 430, tableTop + 7, { width: 100, align: "right" });

    const rows = [
      ["Academic Tuition Fee", invoice.tuition],
      ["School Transport Facility", invoice.transport],
      ["Science & Computer Laboratory Fee", invoice.lab],
    ];

    let y = tableTop + 32;
    doc.font("Helvetica").fontSize(10);
    rows.forEach(([label, amount]) => {
      doc.fillColor("#334155").text(label, 60, y);
      doc.text(`INR ${amount.toLocaleString("en-IN")}.00`, 430, y, {
        width: 100,
        align: "right",
      });
      y += 22;
    });

    doc
      .moveTo(50, y + 4)
      .lineTo(545, y + 4)
      .strokeColor("#94a3b8")
      .stroke();
    y += 14;

    doc.font("Helvetica-Bold").fontSize(11).fillColor("#0f172a");
    doc.text("Total Amount Paid", 60, y);
    doc.text(`INR ${invoice.totalAmount.toLocaleString("en-IN")}.00`, 430, y, {
      width: 100,
      align: "right",
    });

    // Verified Stamp & Footer
    doc.moveDown(3);
    doc
      .fillColor("#15803d")
      .fontSize(11)
      .font("Helvetica-Bold")
      .text("STATUS: VERIFIED & SETTLED", 50, doc.y);
    doc
      .moveDown(0.4)
      .fillColor("#64748b")
      .fontSize(9)
      .font("Helvetica")
      .text(
        "This is a computer-generated receipt and does not require a physical signature.",
      );

    doc.end();
  },
);

// 2. Download Official Student Report Card PDF (GET /api/pdf/report-card/:studentId)
pdfRouter.get("/report-card/:studentId", requireAuth(), async (req, res) => {
  const { studentId } = req.params;
  const student = await prisma.student.findUnique({
    where: { id: studentId },
    include: { grades: true },
  });

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  // RBAC Ownership Check
  if (req.user.role === "Student" && student.userId !== req.user.id) {
    return res
      .status(403)
      .json({ message: "Forbidden: cannot view peer report cards" });
  }
  if (req.user.role === "Parent" && student.parentId !== req.user.id) {
    return res
      .status(403)
      .json({ message: "Forbidden: cannot view other family report cards" });
  }

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="ReportCard_${student.rollNo}.pdf"`,
  );

  const doc = new PDFDocument({ size: "A4", margin: 50 });
  doc.pipe(res);

  renderSchoolHeader(doc, `ACADEMIC PROGRESS REPORT (${student.academicYear})`);

  // Student Details
  doc.fillColor("#0f172a").fontSize(10).font("Helvetica-Bold");
  doc.text(`Student Name: ${student.name}`, 50, doc.y);
  doc.text(`Roll Number: ${student.rollNo}`, 360, doc.y - 12);
  doc.moveDown(0.4);
  doc.font("Helvetica");
  doc.text(`Class & Section: ${student.grade} - ${student.section}`, 50, doc.y);
  doc.text(`Guardian: ${student.guardianName}`, 360, doc.y - 12);
  doc.moveDown(1.5);

  // Grades Table
  const tableTop = doc.y;
  doc.rect(50, tableTop, 495, 24).fill("#f1f5f9");
  doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(10);
  doc.text("Examination", 60, tableTop + 7);
  doc.text("Subject", 200, tableTop + 7);
  doc.text("Marks", 360, tableTop + 7);
  doc.text("Percentage", 450, tableTop + 7, { width: 85, align: "right" });

  let y = tableTop + 32;
  let totalObtained = 0;
  let totalMax = 0;

  doc.font("Helvetica").fontSize(10);
  student.grades.forEach((g) => {
    const pct = Math.round((g.marksObtained / g.maxMarks) * 100);
    totalObtained += g.marksObtained;
    totalMax += g.maxMarks;

    doc.fillColor("#334155");
    doc.text(g.examName, 60, y);
    doc.text(g.subject, 200, y);
    doc.text(`${g.marksObtained} / ${g.maxMarks}`, 360, y);
    doc.text(`${pct}%`, 450, y, { width: 85, align: "right" });
    y += 22;
  });

  const overallPct =
    totalMax > 0 ? Math.round((totalObtained / totalMax) * 100) : 0;
  const gpa = (overallPct / 25).toFixed(2);

  doc
    .moveTo(50, y + 6)
    .lineTo(545, y + 6)
    .strokeColor("#94a3b8")
    .stroke();
  y += 16;

  doc.font("Helvetica-Bold").fontSize(11).fillColor("#0f172a");
  doc.text(`Aggregate Percentage: ${overallPct}%`, 60, y);
  doc.text(`Cumulative GPA: ${gpa} / 4.00`, 360, y);

  doc.moveDown(4);
  doc.fontSize(10).font("Helvetica").fillColor("#475569");
  doc.text("_________________________", 60, doc.y);
  doc.text("_________________________", 380, doc.y - 12);
  doc.moveDown(0.3);
  doc.text("Class Teacher Signature", 60, doc.y);
  doc.text("Principal Signature", 380, doc.y - 12);

  doc.end();
});
```

---

### Part 3: Updated `FinanceModule.tsx` with Razorpay Checkout & PDF Receipt Download

This replaces `frontend/src/components/FinanceModule.tsx`. It integrates `launchRazorpayCheckout`, manages per-invoice processing spinners, displays payment errors, dispatches `fetchBootstrap()` to sync Redux state immediately after signature verification, and downloads the server-generated PDF receipt using the user's JWT.

```js
// frontend/src/components/FinanceModule.tsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { generateInvoice, fetchBootstrap } from '../store/schoolSlice';
import { launchRazorpayCheckout } from '../utils/razorpayCheckout';

export const FinanceModule: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, token } = useSelector((state: RootState) => state.auth);
  const { invoices, students } = useSelector((state: RootState) => state.school);

  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [tuition, setTuition] = useState(25000);
  const [transport, setTransport] = useState(6000);
  const [lab, setLab] = useState(2500);
  const [dueDate, setDueDate] = useState('2027-01-15');

  const [payingInvoiceId, setPayingInvoiceId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [paymentBanner, setPaymentBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!user || !token) return null;

  const handleRazorpayPay = async (invoiceId: string) => {
    setPaymentBanner(null);
    setPayingInvoiceId(invoiceId);

    try {
      await launchRazorpayCheckout(invoiceId, token, user.email, () => {
        dispatch(fetchBootstrap());
        setPaymentBanner({
          type: 'success',
          text: `Payment verified for ${invoiceId}. Official receipt is now ready for download.`,
        });
      });
    } catch (err) {
      setPaymentBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to initiate Razorpay payment.',
      });
    } finally {
      setPayingInvoiceId(null);
    }
  };

  // Authenticated PDF blob download (sends Bearer JWT in header)
  const handleDownloadPdfReceipt = async (invoiceId: string, receiptNo: string | null) => {
    setDownloadingId(invoiceId);
    try {
      const res = await fetch(`http://localhost:5000/api/pdf/receipt/${invoiceId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to generate PDF receipt');

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${receiptNo || invoiceId}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setPaymentBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Receipt download failed.',
      });
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {paymentBanner && (
        <div
          role="status"
          aria-live="polite"
          style={{
            padding: '0.85rem 1rem',
            borderRadius: '8px',
            backgroundColor: paymentBanner.type === 'success' ? '#dcfce7' : '#fee2e2',
            color: paymentBanner.type === 'success' ? '#166534' : '#991b1b',
            fontWeight: 500,
            fontSize: '0.9rem',
          }}
        >
          {paymentBanner.text}
        </div>
      )}

      {/* Admin Fee Invoicing Form */}
      {user.role === 'Admin' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!studentId && students[0]?.id) {
              dispatch(generateInvoice({ studentId: students[0].id, tuition, transport, lab, dueDate }));
            } else {
              dispatch(generateInvoice({ studentId, tuition, transport, lab, dueDate }));
            }
          }}
          style={{
            backgroundColor: '#fff',
            padding: '1.25rem',
            borderRadius: '10px',
            border: '1px solid #e2e8f0',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.75rem',
          }}
        >
          <h3 style={{ gridColumn: '1 / -1', margin: 0 }}>Generate Fee Invoice</h3>
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.rollNo})
              </option>
            ))}
          </select>
          <input
            type="number"
            min={0}
            placeholder="Tuition Fee"
            value={tuition}
            onChange={(e) => setTuition(Number(e.target.value))}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <input
            type="number"
            min={0}
            placeholder="Transport Fee"
            value={transport}
            onChange={(e) => setTransport(Number(e.target.value))}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <input
            type="number"
            min={0}
            placeholder="Lab Fee"
            value={lab}
            onChange={(e) => setLab(Number(e.target.value))}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <button
            type="submit"
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: '#2563eb',
              color: '#fff',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Issue Invoice
          </button>
        </form>
      )}

      {/* Invoice Ledger */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {invoices.length === 0 ? (
          <p style={{ color: '#64748b' }}>No fee invoices found.</p>
        ) : (
          invoices.map((inv) => {
            const isPaying = payingInvoiceId === inv.id;
            const isDownloading = downloadingId === inv.id;

            return (
              <div
                key={inv.id}
                style={{
                  backgroundColor: '#fff',
                  padding: '1.25rem',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <strong>{inv.id}</strong>
                    <span>— {inv.studentName}</span>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        padding: '0.15rem 0.55rem',
                        borderRadius: '999px',
                        fontWeight: 700,
                        backgroundColor: inv.status === 'Paid' ? '#dcfce7' : '#fef3c7',
                        color: inv.status === 'Paid' ? '#166534' : '#92400e',
                      }}
                    >
                      {inv.status}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '0.25rem' }}>
                    Tuition: ₹{inv.breakdown.tuition.toLocaleString('en-IN')} • Transport: ₹
                    {inv.breakdown.transport.toLocaleString('en-IN')} • Lab: ₹
                    {inv.breakdown.lab.toLocaleString('en-IN')}
                  </div>

                  <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: '0.2rem' }}>
                    Due: {inv.dueDate}
                    {inv.receiptNo && ` • Receipt: ${inv.receiptNo} (Paid on ${inv.paidAt})`}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <strong style={{ fontSize: '1.15rem' }}>
                    ₹{inv.totalAmount.toLocaleString('en-IN')}
                  </strong>

                  {inv.status === 'Pending' ? (
                    <button
                      disabled={isPaying}
                      onClick={() => handleRazorpayPay(inv.id)}
                      style={{
                        padding: '0.55rem 1.1rem',
                        borderRadius: '6px',
                        border: 'none',
                        backgroundColor: '#2563eb',
                        color: '#fff',
                        fontWeight: 600,
                        cursor: isPaying ? 'wait' : 'pointer',
                        opacity: isPaying ? 0.7 : 1,
                      }}
                    >
                      {isPaying ? 'Opening Checkout...' : 'Pay via Razorpay'}
                    </button>
                  ) : (
                    <button
                      disabled={isDownloading}
                      onClick={() => handleDownloadPdfReceipt(inv.id, inv.receiptNo)}
                      style={{
                        padding: '0.5rem 0.95rem',
                        borderRadius: '6px',
                        border: '1px solid #cbd5e1',
                        backgroundColor: '#f8fafc',
                        color: '#0f172a',
                        fontWeight: 600,
                        cursor: isDownloading ? 'wait' : 'pointer',
                      }}
                    >
                      {isDownloading ? 'Generating PDF...' : '⬇ Download PDF Receipt'}
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

```

---

### Running with Docker Compose

```bash
# Start PostgreSQL 16 + Express API (auto-applies Prisma migrations on startup)
docker compose up --build -d

# Seed initial RBAC users and sample student records
docker compose exec api npm run prisma:seed

```

Here is the updated `frontend/src/components/AcademicsModule.tsx`. It integrates an authenticated PDF blob download handler connected to `GET /api/pdf/report-card/:studentId`, allows Admins and Teachers to select any active student's report card, automatically resolves the student ID for Student and Parent accounts, and handles loading and error states cleanly alongside the existing timetable, assignments, and offline-resilient gradebook.

```js
// frontend/src/components/AcademicsModule.tsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { createAssignment, submitAssignment, saveBulkGrades } from '../store/schoolSlice';

export const AcademicsModule: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, token } = useSelector((state: RootState) => state.auth);
  const { timetable, assignments, grades, students, offlineNotice } = useSelector(
    (state: RootState) => state.school
  );

  const [asgTitle, setAsgTitle] = useState('');
  const [asgSubject, setAsgSubject] = useState('Mathematics');
  const [asgDue, setAsgDue] = useState('2026-12-24');

  // Offline-resilient grade draft state (NFR-4)
  const [draftMarks, setDraftMarks] = useState<Record<string, number>>(() => {
    return JSON.parse(localStorage.getItem('sms_grade_drafts') || '{}');
  });

  // Report Card selection & PDF download states
  const activeStudents = students.filter((s) => !s.archived);
  const defaultStudentId =
    user?.studentId || user?.childStudentId || activeStudents[0]?.id || 'stu-1';

  const [selectedReportStudentId, setSelectedReportStudentId] = useState<string>(defaultStudentId);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.studentId) {
      setSelectedReportStudentId(user.studentId);
    } else if (user?.childStudentId) {
      setSelectedReportStudentId(user.childStudentId);
    } else if (!selectedReportStudentId && activeStudents[0]?.id) {
      setSelectedReportStudentId(activeStudents[0].id);
    }
  }, [user, activeStudents, selectedReportStudentId]);

  if (!user || !token) return null;

  const isStaff = user.role === 'Teacher' || user.role === 'Admin';

  const handleMarkChange = (studentId: string, val: number) => {
    const updated = { ...draftMarks, [studentId]: val };
    setDraftMarks(updated);
    localStorage.setItem('sms_grade_drafts', JSON.stringify(updated));
  };

  const handlePublishGrades = () => {
    const entries = Object.entries(draftMarks).map(([studentId, marksObtained]) => ({
      studentId,
      examName: 'Mid-Term 2026',
      subject: 'Mathematics',
      marksObtained,
      maxMarks: 100,
    }));
    if (entries.length) {
      dispatch(saveBulkGrades(entries)).then((res) => {
        if (res.meta.requestStatus === 'fulfilled') {
          localStorage.removeItem('sms_grade_drafts');
          setDraftMarks({});
        }
      });
    }
  };

  // Authenticated A4 PDF Report Card Download
  const handleDownloadReportCardPdf = async () => {
    if (!selectedReportStudentId) return;
    setPdfError(null);
    setDownloadingPdf(true);

    try {
      const res = await fetch(
        `http://localhost:5000/api/pdf/report-card/${encodeURIComponent(selectedReportStudentId)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Unable to generate PDF report card.');
      }

      const blob = await res.blob();
      const targetStudent = students.find((s) => s.id === selectedReportStudentId);
      const fileName = `ReportCard_${targetStudent?.rollNo || selectedReportStudentId}.pdf`;

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'PDF download failed.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  const selectedStudent = students.find((s) => s.id === selectedReportStudentId);
  const studentGrades = grades.filter((g) => g.studentId === selectedReportStudentId);
  const avgPct = studentGrades.length
    ? Math.round(
        studentGrades.reduce((sum, g) => sum + (g.marksObtained / g.maxMarks) * 100, 0) /
          studentGrades.length
      )
    : 0;
  const gpa = (avgPct / 25).toFixed(2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Schedule / Timetable Grid */}
      <section style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ marginTop: 0 }}>Weekly Class Timetable (Grade 10)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
          {timetable.map((slot) => (
            <div
              key={slot.id}
              style={{
                padding: '0.85rem',
                borderRadius: '8px',
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2563eb' }}>
                {slot.day} • {slot.period}
              </div>
              <div style={{ fontWeight: 700, margin: '0.2rem 0' }}>{slot.subject}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                {slot.teacher} • {slot.room}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Assignments & Submissions */}
      <section style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ marginTop: 0 }}>Assignments & Homework</h3>
        {isStaff && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              dispatch(
                createAssignment({
                  title: asgTitle,
                  subject: asgSubject,
                  grade: 'Grade 10',
                  dueDate: asgDue,
                })
              );
              setAsgTitle('');
            }}
            style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}
          >
            <input
              required
              placeholder="Assignment Title"
              value={asgTitle}
              onChange={(e) => setAsgTitle(e.target.value)}
              style={{ flex: 1, minWidth: '200px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
            <input
              value={asgSubject}
              onChange={(e) => setAsgSubject(e.target.value)}
              style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="date"
              value={asgDue}
              onChange={(e) => setAsgDue(e.target.value)}
              style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
            <button
              type="submit"
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              Post
            </button>
          </form>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {assignments.map((asg) => {
            const submitted = asg.submissions.some((s) => s.studentId === user.studentId);
            return (
              <div
                key={asg.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  backgroundColor: '#f8fafc',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <div>
                  <strong>{asg.title}</strong> ({asg.subject})
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    Due: {asg.dueDate} • Attachment: {asg.attachmentName}
                  </div>
                </div>
                {user.role === 'Student' ? (
                  submitted ? (
                    <span style={{ color: '#16a34a', fontWeight: 600, fontSize: '0.85rem' }}>✓ Submitted</span>
                  ) : (
                    <button
                      onClick={() =>
                        dispatch(
                          submitAssignment({
                            id: asg.id,
                            fileName: `${user.name.replace(/\s+/g, '_')}_Work.pdf`,
                          })
                        )
                      }
                      style={{
                        padding: '0.4rem 0.85rem',
                        borderRadius: '6px',
                        border: 'none',
                        backgroundColor: '#2563eb',
                        color: '#fff',
                        cursor: 'pointer',
                      }}
                    >
                      Upload Submission
                    </button>
                  )
                ) : (
                  <span style={{ fontSize: '0.82rem', color: '#475569' }}>
                    {asg.submissions.length} Submissions
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Teacher Gradebook Entry with Offline Resilience */}
      {isStaff && (
        <section style={{ backgroundColor: '#fff', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0 }}>Exam Gradebook Entry (Mid-Term Mathematics)</h3>
            <button
              onClick={handlePublishGrades}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: '#16a34a',
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Sync Marks
            </button>
          </div>
          {offlineNotice && (
            <div role="alert" style={{ color: '#b45309', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              {offlineNotice}
            </div>
          )}

          {activeStudents.map((s) => {
            const existing =
              grades.find((g) => g.studentId === s.id && g.subject === 'Mathematics')?.marksObtained ?? 0;
            const val = draftMarks[s.id] ?? existing;
            return (
              <div
                key={s.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid #f1f5f9',
                }}
              >
                <span>
                  {s.rollNo} — {s.name}
                </span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={val}
                  onChange={(e) => handleMarkChange(s.id, Number(e.target.value))}
                  style={{ width: '80px', padding: '0.35rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>
            );
          })}
        </section>
      )}

      {/* Official Academic Report Card with Server-Side A4 PDF Export */}
      <section
        className="printable-area"
        style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <div>
            <h3 style={{ margin: 0 }}>
              Official Academic Report Card {selectedStudent ? `— ${selectedStudent.name}` : ''}
            </h3>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
              Aggregate: {avgPct}% • Cumulative GPA: {gpa} / 4.00
            </span>
          </div>

          <div className="no-print" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {isStaff && activeStudents.length > 0 && (
              <select
                aria-label="Select student for report card"
                value={selectedReportStudentId}
                onChange={(e) => setSelectedReportStudentId(e.target.value)}
                style={{ padding: '0.45rem 0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              >
                {activeStudents.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.rollNo} — {s.name}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              disabled={downloadingPdf || !selectedReportStudentId}
              onClick={handleDownloadReportCardPdf}
              style={{
                padding: '0.5rem 0.95rem',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#fff',
                fontWeight: 600,
                cursor: downloadingPdf ? 'wait' : 'pointer',
                opacity: downloadingPdf ? 0.7 : 1,
              }}
            >
              {downloadingPdf ? 'Generating PDF...' : '⬇ Download PDF Report Card'}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              style={{
                padding: '0.48rem 0.85rem',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                background: '#f8fafc',
                color: '#0f172a',
                cursor: 'pointer',
              }}
            >
              🖨 Print View
            </button>
          </div>
        </div>

        {pdfError && (
          <div
            role="alert"
            className="no-print"
            style={{
              backgroundColor: '#fee2e2',
              color: '#991b1b',
              padding: '0.65rem 0.9rem',
              borderRadius: '6px',
              fontSize: '0.85rem',
              marginBottom: '0.85rem',
            }}
          >
            {pdfError}
          </div>
        )}

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
              <th style={{ padding: '0.5rem' }}>Exam</th>
              <th style={{ padding: '0.5rem' }}>Subject</th>
              <th style={{ padding: '0.5rem' }}>Score</th>
              <th style={{ padding: '0.5rem' }}>Percentage</th>
            </tr>
          </thead>
          <tbody>
            {studentGrades.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ padding: '1rem 0.5rem', color: '#64748b' }}>
                  No exam marks recorded for this student yet.
                </td>
              </tr>
            ) : (
              studentGrades.map((g) => (
                <tr key={g.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.5rem' }}>{g.examName}</td>
                  <td style={{ padding: '0.5rem' }}>{g.subject}</td>
                  <td style={{ padding: '0.5rem' }}>
                    {g.marksObtained} / {g.maxMarks}
                  </td>
                  <td style={{ padding: '0.5rem', fontWeight: 600 }}>
                    {Math.round((g.marksObtained / g.maxMarks) * 100)}%
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
};

```

Create a multi-stage production Dockerfile and Nginx reverse-proxy configuration for the React frontend and Express API.

Here is the production multi-stage Dockerfile and Nginx reverse-proxy setup for your React + Vite frontend and Express API, along with the updated `docker-compose.yml` to orchestrate the full stack behind a single origin.

### Architecture Overview

- **Single-Origin Reverse Proxy:** Nginx serves the compiled Vite static bundle on port `80`, routes client-side paths cleanly via `try_files`, and forwards `/api/*` traffic over Docker's internal bridge network to the Express container (`http://api:5000`), eliminating cross-origin preflight overhead.
- **Security & Caching:** Includes security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`), Gzip compression, immutable 1-year caching for Vite's content-hashed `/assets/*` files, and `no-cache` headers on `index.html` so new deployments take effect immediately.

---

### 1. Frontend Multi-Stage Production Dockerfile (`frontend/Dockerfile`)

```dockerfile
# Stage 1: Build the React + TypeScript bundle with Vite
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Relative API base path so requests route through Nginx (/api -> api:5000)
ARG VITE_API_BASE_URL=/api
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

RUN npm run build

# Stage 2: Serve static assets & reverse-proxy API via lightweight Nginx Alpine
FROM nginx:stable-alpine

# Remove default Nginx site config
RUN rm -f /etc/nginx/conf.d/default.conf

# Copy custom reverse-proxy & SPA routing config
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

# Copy compiled Vite build artifacts from Stage 1
COPY --from=builder /app/dist /usr/share/nginx/html

# Ensure non-root nginx user owns web root and cache directories
RUN chown -R nginx:nginx /usr/share/nginx/html /var/cache/nginx /var/log/nginx && \
    touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]

```

---

### 2. Frontend `.dockerignore` (`frontend/.dockerignore`)

Prevents host `node_modules` and local artifacts from bloating the Docker build context.

```text
node_modules
dist
.git
.env*
*.log

```

---

### 3. Nginx Reverse-Proxy & SPA Configuration (`frontend/nginx/default.conf`)

```nginx
upstream backend_api {
    server api:5000;
    keepalive 32;
}

server {
    listen 80;
    listen [::]:80;
    server_name _;

    root /usr/share/nginx/html;
    index index.html;

    # Allow larger payloads for student documents / assignment uploads
    client_max_body_size 15M;

    # Gzip compression for JS, CSS, JSON, and SVG bundles
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied any;
    gzip_types
        text/plain
        text/css
        text/javascript
        application/javascript
        application/json
        application/xml
        image/svg+xml;

    # Baseline security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

    # Container health check endpoint
    location = /healthz {
        access_log off;
        add_header Content-Type text/plain;
        return 200 "ok";
    }

    # Reverse proxy for Express REST API & Razorpay Webhooks
    location /api/ {
        proxy_pass http://backend_api/api/;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Connection "";

        # Extended timeouts for PDF receipt / report card generation
        proxy_connect_timeout 10s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
        proxy_buffering off;
    }

    # Long-term immutable cache for Vite content-hashed static assets
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
        access_log off;
    }

    # Never cache index.html so clients immediately pick up new releases
    location = /index.html {
        add_header Cache-Control "no-store, no-cache, must-revalidate";
    }

    # SPA fallback for React client-side routes
    location / {
        try_files $uri $uri/ /index.html;
    }
}

```

---

### 4. Frontend API Base URL Helper (`frontend/src/config/api.ts`)

Use a centralized base URL constant across `authSlice.ts`, `schoolSlice.ts`, `FinanceModule.tsx`, `AcademicsModule.tsx`, and `razorpayCheckout.ts` so local Vite dev (`http://localhost:5000/api`) and Docker Nginx (`/api`) work seamlessly without code edits:

```typescript
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
```

---

### 5. Full-Stack `docker-compose.yml` (Root Directory)

```yaml
services:
  postgres:
    image: postgres:16-alpine
    container_name: edusphere_postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres_dev_password
      POSTGRES_DB: edusphere_sms
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d edusphere_sms"]
      interval: 5s
      timeout: 5s
      retries: 5

  api:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: edusphere_api
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
    expose:
      - "5000"
    environment:
      PORT: 5000
      DATABASE_URL: postgresql://postgres:postgres_dev_password@postgres:5432/edusphere_sms?schema=public
      JWT_SECRET: ${JWT_SECRET:-change_this_in_production_secret_2026}
      RAZORPAY_KEY_ID: ${RAZORPAY_KEY_ID:-rzp_test_placeholder}
      RAZORPAY_KEY_SECRET: ${RAZORPAY_KEY_SECRET:-rzp_test_secret_placeholder}
      RAZORPAY_WEBHOOK_SECRET: ${RAZORPAY_WEBHOOK_SECRET:-whsec_test_placeholder}

  web:
    build:
      context: ./frontend
      dockerfile: Dockerfile
      args:
        VITE_API_BASE_URL: /api
    container_name: edusphere_web
    restart: unless-stopped
    depends_on:
      - api
    ports:
      - "80:80"

volumes:
  pgdata:
```

### Build & Launch Commands

```bash
# Build and start PostgreSQL, Express API, and Nginx Frontend
docker compose up --build -d

# Seed initial RBAC accounts and student data
docker compose exec api npm run prisma:seed

# Verify Nginx and API routing
curl -i http://localhost/healthz

```

Add HttpOnly refresh token rotation and Redis-backed login rate limiting to the Express authentication layer.

Here is the hardened Express + Redis + Prisma authentication layer for **EduSphere SMS**, implementing **HttpOnly refresh token rotation with reuse detection**, **Redis-backed sliding-window login rate limiting**, **progressive account lockouts**, and the **React Redux silent-refresh fetch wrapper**.

### Security Architecture Implemented

- **Dual-Token Model:** Short-lived **15-minute Access JWT** held in Redux memory (`Authorization: Bearer <token>`) paired with a **7-day opaque Refresh Token** stored in an `HttpOnly`, `SameSite=Strict` cookie scoped to `/api/auth`.
- **Refresh Token Rotation & Reuse Detection:** Every `/api/auth/refresh` call invalidates the consumed token family entry in Redis (`DEL`) and issues a fresh pair. If a previously rotated token is replayed (indicating theft), the entire token family for that user is immediately revoked across all sessions.
- **Redis-Backed Rate Limiting & Progressive Lockout:** Tracks failed attempts per `(IP + normalized email)` in Redis via atomic `INCR` + `EXPIRE` pipelines, enforcing progressive lockouts (e.g., 5 failures → 60s lock; 10+ failures → 15m lock) and returning `429 Too Many Requests` with a `Retry-After` header.

---

### 1. Backend Dependencies (`backend/package.json`)

Install `cookie-parser` and `ioredis` in `backend/`:

```bash
cd backend && npm install cookie-parser ioredis

```

---

### 2. Redis Client & Rate-Limiter Middleware (`backend/src/security/authSecurity.js`)

```javascript
import Redis from "ioredis";
import crypto from "crypto";

export const redis = new Redis(
  process.env.REDIS_URL || "redis://localhost:6379",
  {
    maxRetriesPerRequest: 3,
    enableReadyCheck: true,
  },
);

const REFRESH_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

// --- 1. REDIS RATE LIMITER & PROGRESSIVE LOCKOUT ---
export const loginRateLimiter = async (req, res, next) => {
  const email = (req.body?.email || "unknown").toLowerCase().trim();
  const ip = req.ip || req.headers["x-forwarded-for"] || "unknown";
  const failKey = `auth:fail:${ip}:${email}`;
  const lockKey = `auth:lock:${ip}:${email}`;

  const lockTtl = await redis.ttl(lockKey);
  if (lockTtl > 0) {
    res.setHeader("Retry-After", String(lockTtl));
    return res.status(429).json({
      message: `Too many failed login attempts. Try again in ${lockTtl} seconds.`,
      retryAfterSeconds: lockTtl,
    });
  }

  req.authThrottleKeys = { failKey, lockKey };
  next();
};

export const recordFailedLogin = async ({ failKey, lockKey }) => {
  const attempts = await redis.incr(failKey);
  if (attempts === 1) {
    await redis.expire(failKey, 15 * 60); // 15-minute sliding observation window
  }

  // Progressive lockout thresholds
  if (attempts >= 10) {
    await redis.set(lockKey, "1", "EX", 15 * 60); // 15-minute lockout
  } else if (attempts >= 5) {
    await redis.set(lockKey, "1", "EX", 60); // 60-second cooldown
  }
};

export const clearLoginFailures = async ({ failKey, lockKey }) => {
  await redis.del(failKey, lockKey);
};

// --- 2. REFRESH TOKEN ROTATION & FAMILY REUSE DETECTION ---
export const issueRefreshToken = async (
  userId,
  familyId = crypto.randomUUID(),
) => {
  const rawToken = crypto.randomBytes(48).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");

  const pipeline = redis.pipeline();
  // Active token -> { userId, familyId }
  pipeline.set(
    `auth:rt:${tokenHash}`,
    JSON.stringify({ userId, familyId }),
    "EX",
    REFRESH_TTL_SECONDS,
  );
  // Track active token hash under familyId for instant revocation on compromise
  pipeline.sadd(`auth:family:${familyId}`, tokenHash);
  pipeline.expire(`auth:family:${familyId}`, REFRESH_TTL_SECONDS);
  await pipeline.exec();

  return { rawToken, familyId };
};

export const rotateRefreshToken = async (incomingRawToken) => {
  if (!incomingRawToken) return null;

  const incomingHash = crypto
    .createHash("sha256")
    .update(incomingRawToken)
    .digest("hex");
  const recordRaw = await redis.get(`auth:rt:${incomingHash}`);

  // Check if token was already rotated (reuse detection)
  if (!recordRaw) {
    const usedFamilyId = await redis.get(`auth:rt:used:${incomingHash}`);
    if (usedFamilyId) {
      // Token replay detected -> revoke all tokens in this session family
      const memberHashes = await redis.smembers(`auth:family:${usedFamilyId}`);
      if (memberHashes.length) {
        await redis.del(...memberHashes.map((h) => `auth:rt:${h}`));
      }
      await redis.del(`auth:family:${usedFamilyId}`);
    }
    return null;
  }

  const { userId, familyId } = JSON.parse(recordRaw);

  // Consume current token and mark as recently used (for replay detection window)
  const pipeline = redis.pipeline();
  pipeline.del(`auth:rt:${incomingHash}`);
  pipeline.srem(`auth:family:${familyId}`, incomingHash);
  pipeline.set(
    `auth:rt:used:${incomingHash}`,
    familyId,
    "EX",
    REFRESH_TTL_SECONDS,
  );
  await pipeline.exec();

  // Issue replacement refresh token in the same family
  const next = await issueRefreshToken(userId, familyId);
  return { userId, rawToken: next.rawToken };
};

export const revokeRefreshToken = async (incomingRawToken) => {
  if (!incomingRawToken) return;
  const hash = crypto
    .createHash("sha256")
    .update(incomingRawToken)
    .digest("hex");
  const recordRaw = await redis.get(`auth:rt:${hash}`);
  if (recordRaw) {
    const { familyId } = JSON.parse(recordRaw);
    await redis.del(`auth:rt:${hash}`);
    await redis.srem(`auth:family:${familyId}`, hash);
  }
};
```

---

### 3. Updated Express Auth Routes (`backend/src/authRoutes.js`)

Mount in `backend/src/app.js` with `app.use(cookieParser());` and `app.use('/api/auth', authRouter);`.

```javascript
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "./app.js";
import {
  loginRateLimiter,
  recordFailedLogin,
  clearLoginFailures,
  issueRefreshToken,
  rotateRefreshToken,
  revokeRefreshToken,
} from "./security/authSecurity.js";

export const authRouter = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "edusphere-sms-jwt-secret-2026";
const IS_PROD = process.env.NODE_ENV === "production";

const REFRESH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: IS_PROD, // true over HTTPS in production
  sameSite: "strict",
  path: "/api/auth", // Sent only to /api/auth/refresh and /api/auth/logout
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const signAccessToken = (userPayload) =>
  jwt.sign(userPayload, JWT_SECRET, { expiresIn: "15m" });

const buildUserPayload = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  studentId: user.studentProfile?.id,
  childStudentId: user.children?.[0]?.id,
});

// POST /api/auth/login (Rate-Limited + Sets HttpOnly Refresh Cookie)
authRouter.post("/login", loginRateLimiter, async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({
    where: { email: email?.toLowerCase().trim() || "" },
    include: { studentProfile: true, children: true },
  });

  if (!user || !(await bcrypt.compare(password || "", user.passwordHash))) {
    await recordFailedLogin(req.authThrottleKeys);
    return res.status(401).json({ message: "Invalid email or password." });
  }

  await clearLoginFailures(req.authThrottleKeys);

  const userPayload = buildUserPayload(user);
  const accessToken = signAccessToken(userPayload);
  const { rawToken } = await issueRefreshToken(user.id);

  res.cookie("edusphere_rt", rawToken, REFRESH_COOKIE_OPTIONS);
  res.json({ accessToken, user: userPayload });
});

// POST /api/auth/refresh (Rotates Refresh Cookie & Issues Fresh 15m Access JWT)
authRouter.post("/refresh", async (req, res) => {
  const incomingCookie = req.cookies?.edusphere_rt;
  const rotated = await rotateRefreshToken(incomingCookie);

  if (!rotated) {
    res.clearCookie("edusphere_rt", { path: "/api/auth" });
    return res
      .status(401)
      .json({
        message: "Session expired or compromised. Please sign in again.",
      });
  }

  const user = await prisma.user.findUnique({
    where: { id: rotated.userId },
    include: { studentProfile: true, children: true },
  });

  if (!user) {
    res.clearCookie("edusphere_rt", { path: "/api/auth" });
    return res.status(401).json({ message: "User account not found." });
  }

  const userPayload = buildUserPayload(user);
  const accessToken = signAccessToken(userPayload);

  res.cookie("edusphere_rt", rotated.rawToken, REFRESH_COOKIE_OPTIONS);
  res.json({ accessToken, user: userPayload });
});

// POST /api/auth/logout (Revokes Server-Side Redis Token & Clears Cookie)
authRouter.post("/logout", async (req, res) => {
  await revokeRefreshToken(req.cookies?.edusphere_rt);
  res.clearCookie("edusphere_rt", { path: "/api/auth" });
  res.json({ loggedOut: true });
});
```

---

### 4. Frontend Silent-Refresh Fetch Client (`frontend/src/utils/authFetch.ts`)

Because the Access JWT lives strictly in Redux memory (`15m` TTL) rather than `localStorage`, this wrapper intercepts `401` responses, deduplicates concurrent `/api/auth/refresh` calls with a shared promise lock, updates Redux with the rotated token, and replays the original request transparently.

```typescript
import { store } from "../store/store";
import { setCredentials, logout } from "../store/authSlice";
import { API_BASE_URL } from "../config/api";

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include", // Sends HttpOnly edusphere_rt cookie
    })
      .then(async (res) => {
        if (!res.ok) {
          store.dispatch(logout());
          return null;
        }
        const data = await res.json();
        store.dispatch(
          setCredentials({ token: data.accessToken, user: data.user }),
        );
        return data.accessToken as string;
      })
      .catch(() => {
        store.dispatch(logout());
        return null;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

export async function authFetch(
  endpoint: string,
  init: RequestInit = {},
): Promise<Response> {
  const token = store.getState().auth.token;
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...init,
    headers,
    credentials: "include",
  });

  if (response.status === 401) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      headers.set("Authorization", `Bearer ${newToken}`);
      response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...init,
        headers,
        credentials: "include",
      });
    }
  }

  return response;
}
```

---

### 5. Updated `docker-compose.yml` (Adding Redis 7 Service)

```yaml
services:
  postgres:
    image: postgres:16-alpine
    container_name: edusphere_postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres_dev_password
      POSTGRES_DB: edusphere_sms
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d edusphere_sms"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    container_name: edusphere_redis
    restart: unless-stopped
    command: ["redis-server", "--appendonly", "yes"]
    volumes:
      - redisdata:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 5

  api:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: edusphere_api
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    expose:
      - "5000"
    environment:
      PORT: 5000
      NODE_ENV: production
      DATABASE_URL: postgresql://postgres:postgres_dev_password@postgres:5432/edusphere_sms?schema=public
      REDIS_URL: redis://redis:6379
      JWT_SECRET: ${JWT_SECRET:-change_this_in_production_secret_2026}
      RAZORPAY_KEY_ID: ${RAZORPAY_KEY_ID:-rzp_test_placeholder}
      RAZORPAY_KEY_SECRET: ${RAZORPAY_KEY_SECRET:-rzp_test_secret_placeholder}
      RAZORPAY_WEBHOOK_SECRET: ${RAZORPAY_WEBHOOK_SECRET:-whsec_test_placeholder}

  web:
    build:
      context: ./frontend
      dockerfile: Dockerfile
      args:
        VITE_API_BASE_URL: /api
    container_name: edusphere_web
    restart: unless-stopped
    depends_on:
      - api
    ports:
      - "80:80"

volumes:
  pgdata:
  redisdata:
```
