# React Forms & Validation — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Controlled vs Uncontrolled
| Aspect | Controlled (`value` + `onChange`) | Uncontrolled (`ref` / React Hook Form) |
| :--- | :--- | :--- |
| Source of truth | React state | DOM `<input>` |
| Re-renders per keystroke | Every keystroke | **Minimal / zero** (best for big forms!) |
| Instant validation / masking | Easy | Easy via RHF + Zod schema |

## 2. Production Form Checklist
- Validate with **one shared schema** (e.g., `zod`) on both client & server.
- Pair every input with `<label htmlFor>`, `aria-invalid`, and `aria-describedby` pointing to the error message.
- Disable/guard submit button while submitting to prevent duplicate requests.
