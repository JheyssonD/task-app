import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { addTask, removeTask } from './tasksSlice';
import { useNavigate } from 'react-router-dom';

export default function TasksPage() {
  const navigate = useNavigate();
  const tasks = useAppSelector((s) => s.tasks.items);
  const dispatch = useAppDispatch();

  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [error, setError] = useState(false);

  const onSave = () => {
    if (!text.trim()) {
      setError(true);
      return;
    }
    dispatch(addTask(text));
    setText('');
    setError(false);
    setOpen(false);
  };

  return (
    <section className="min-h-screen min-w-screen bg-white">
      <div className="mx-auto max-w-md px-6 py-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Tasks</h2>

          {/* Botones agrupados a la derecha */}
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/')}
              className="rounded-lg bg-slate-100 px-4 py-2 font-medium text-slate-700 hover:bg-slate-200"
            >
              ← Back
            </button>

            <button
              onClick={() => setOpen(true)}
              className="rounded-lg bg-sky-600 px-4 py-2 text-white font-semibold hover:bg-sky-700 focus:outline-none focus:ring focus:ring-sky-400"
            >
              New
            </button>
          </div>
        </div>

        {/* Lista de tareas */}
        <ul className="mt-6 space-y-2">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2"
            >
              <span className="text-slate-800">{t.description}</span>
              <button
                onClick={() => dispatch(removeTask(t.id))}
                className="text-sm rounded-md px-2 py-1 font-medium text-rose-700 hover:bg-rose-50"
              >
                Remove
              </button>
            </li>
          ))}
          {tasks.length === 0 && (
            <li className="text-slate-500">No tasks yet</li>
          )}
        </ul>
      </div>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          role="dialog"
          aria-modal="true"
          onClick={() => {
            setOpen(false);
            setText('');
            setError(false);
          }}
        >
          <div
            className="w-80 rounded-2xl bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()} // evita cerrar si haces click dentro
          >
            <input
              aria-label="New Task Name"
              placeholder="New Task Name"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 mb-2 focus:outline-none focus:ring focus:ring-sky-400"
            />

            {error && (
              <p className="mb-3 text-sm text-rose-600">
                The task name is required.
              </p>
            )}

            <button
              onClick={onSave}
              className="w-full rounded-lg bg-sky-200 px-4 py-2 font-semibold text-slate-800"
            >
              Add
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
