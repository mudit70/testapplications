// Prepares the export service when the module loads.
await fetch('/api/export/prepare', { method: 'POST' });

export async function startExport() {
  return fetch('/api/export', { method: 'POST' });
}
