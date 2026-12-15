import { useEffect, useState } from 'react';

// Warms the reports cache when the module loads (the route's first showing).
void fetch('/api/reports/warm');

export default function Reports() {
  const [reports, setReports] = useState<string[]>([]);

  useEffect(() => {
    fetch('/api/reports')
      .then((r) => r.json())
      .then((d) => setReports(d.reports));
  }, []);

  return (
    <ul>
      {reports.map((r) => (
        <li key={r}>{r}</li>
      ))}
    </ul>
  );
}
