import { lazy } from 'react';
import { createBrowserRouter, useNavigate } from 'react-router-dom';

// The reports page is split out: its module loads the first time the route is shown.
const Reports = lazy(() => import('./Reports'));

function Home() {
  const navigate = useNavigate();

  async function exportAll() {
    // The exporter is loaded on demand, when the button is pressed.
    const { startExport } = await import('./exporter');
    await startExport();
  }

  return (
    <main>
      <button onClick={() => navigate('/reports')}>Reports</button>
      <button onClick={exportAll}>Export</button>
    </main>
  );
}

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/reports', element: <Reports /> },
]);
