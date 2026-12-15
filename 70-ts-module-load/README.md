# 70-ts-module-load

Code that runs when a module loads, for veoagents #480 (TypeScript part): a React app (web/)
and its Express API (api/).

- `analytics.ts` records a visit at load, imported for its side effect by `main.tsx`: the entry's
  load reaches the request through the import.
- `Reports.tsx`, a `React.lazy` route, warms a cache at load: navigating to `/reports` loads the
  module (and renders the page, whose effect fetches the reports).
- `exporter.ts` prepares the export service at load, and is loaded by `await import()` in the
  Export button's handler.
- `format.ts` has no load-time steps: no module function, no import edge.
