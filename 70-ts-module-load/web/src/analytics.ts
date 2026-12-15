// Runs when the module loads: one visit per page load.
void fetch('/api/visits', { method: 'POST', body: JSON.stringify({ at: Date.now() }) });

export {};
