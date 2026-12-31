# Architect-Level Question (Most Asked)

### Q27. Why did your team choose Micro Frontends, and what challenges did you face?

**Expected discussion**

- Team autonomy
- Faster deployment
- Independent releases
- State sharing
- Routing
- Shared React versions
- Performance
- Communication between MFEs

These are recurring themes in internal MFE migration and integration discussions. [[AI_Intevie...a_00003253 | PDF]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Ankita%20Malviya_00003253.pdf?web=1), [[AI_Intevie...003242 (1) | PDF]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Girija%20Ghatge%2000003242%20%281%29.pdf?web=1), [[12 MM Micr...ds 26 July | Word]](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7B098E59EE-13D7-4387-AA2A-692D3B65D100%7D&file=12%20MM%20MicroFrontEnds%2026%20July.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

---

## Top 5 Questions Frequently Asked in Senior React Interviews

1. **Explain Module Federation and how it works internally.**
2. **How would you share state across Micro Frontends?**
3. **How do you handle React version conflicts?**
4. **Design a Micro Frontend architecture for an e-commerce platform.**
5. **How would you migrate a monolithic React application to Micro Frontends without downtime?**

These are excellent questions for your **10+ years React Project Lead / Architect interview preparation**.

## 1\. Challenges in Micro Frontend State Management

State management is one of the hardest problems in Micro Frontends because each application is designed to be **independently developed and deployed**, yet parts of the UI still need to share information. Internal MFE discussions highlight the need for routing and state coordination while maintaining loose coupling between modules.

### Challenge 1: Shared Global State

Example:

Cart MFE

↓

Checkout MFE

↓

Profile MFE

`

All need access to:

User

Cart

Permissions

Problems:

- Duplicate state across MFEs
- State synchronization issues
- Multiple sources of truth
- Race conditions

---

### Challenge 2: Framework Differences

Example:

React MFE

Angular MFE

Vue MFE

Each framework has its own state solution:

Redux

NgRx

Pinia

Sharing these directly creates tight coupling.

---

### Challenge 3: Versioning

One MFE may expect:

user.role

``

while another expects:

user.permissions

Schema drift can break applications at runtime.

---

### Challenge 4: Event Synchronization

Many teams use:

Custom Events

Event Bus

for communication.

Problems:

Missed Events

Event Ordering

Timing Issues

Duplicate Events

Internal examples describe React and Angular MFEs communicating through custom events and the challenges of coordinating them correctly.

---

### Common State Management Strategies

#### Event-Driven

window.dispatchEvent(

  new CustomEvent(

    "cart:updated"

  )

);

Best for:

Loose Coupling

Cross Framework Communication

---

#### Shared Global Store

Redux

RxJS

Zustand

Best for:

Frequently Shared Data

---

#### Backend as Source of Truth

Cart

User

Permissions

stored on server and refreshed by each MFE.

Best for:

Large Enterprise Systems

---

