import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from '../App';
import TasksPage from '../features/tasks/TasksPage';
import ListadoPage from '../features/listado/ListadoPage';

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/tasks', element: <TasksPage /> },
  { path: '/list', element: <ListadoPage /> },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
