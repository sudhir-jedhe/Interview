# Config-driven React form engine

A Vite + React example of a reusable, JSON-configured form engine.

## Features

- API-driven form configuration (demo adapter returns local JSON)
- Component registry for text, email, number, date, select and checkbox fields
- Conditional fields (`visibleWhen`)
- Dependent dropdowns (`dependsOn` + `optionsSource`)
- Dynamic Zod validation
- Nested sections
- Permission-based field visibility
- AbortController cleanup for config and option requests
- Form submission adapter and success/error states

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal.

## Build

```bash
npm run build
```

## Configuration format

See `src/config/customerOnboarding.json`.

### Conditional field

```json
{
  "name": "employerName",
  "type": "text",
  "label": "Employer name",
  "visibleWhen": {
    "field": "employmentType",
    "operator": "equals",
    "value": "salaried"
  }
}
```

Supported operators in this demo: `equals`, `notEquals`, `in`, `isTruthy`, `isEmpty`.

### Dependent select

```json
{
  "name": "state",
  "type": "select",
  "label": "State",
  "dependsOn": "country",
  "optionsSource": "states"
}
```

`fetchOptions` in `src/services/formApi.js` is the demo data source. Replace it with a real API call.

## Connect a real backend

Replace the demo methods in `src/services/formApi.js`:

- `fetchFormConfig(formId, signal)` → `GET /api/forms/:formId/config`
- `fetchOptions(source, parentValue, signal)` → endpoint appropriate to the field dependency
- `submitApplication(values)` → `POST /api/applications`

Use authenticated requests, validate server responses, and map server-side validation errors back to field names.

## Production hardening checklist

1. Validate configuration against a formal JSON Schema or Zod schema before rendering.
2. Enforce authorization on the server. Hiding a field or button in React is not security.
3. Define whether hidden values are preserved, cleared, or omitted. This demo omits hidden fields from the submit payload but retains their values in form state.
4. Add cross-field and asynchronous validation as business requirements demand.
5. Add request caching/deduplication for option endpoints if needed.
6. Use stable field IDs for repeating groups and arrays.
7. Add unit, integration, accessibility, and configuration compatibility tests.
8. Review regex patterns and other config data from trusted sources. Never execute code received in configuration.
9. Align client-side and server-side validation rules.
10. For very large forms, consider field-level subscriptions and profiling before adding memoization.

## Notes

This is a runnable teaching starter, not a production banking system. The API service is mocked locally and the sample permissions are hardcoded for demonstration.
