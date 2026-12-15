import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
// Records the visit as the page loads.
import './analytics';
import { router } from './routes';
import { title } from './format';

document.title = title('Reports');
createRoot(document.getElementById('root') as HTMLElement).render(<RouterProvider router={router} />);
