import { Link } from 'react-router-dom';

export default function App() {
  return (
    <main className="min-h-screen min-w-screen grid place-items-center bg-white">
      <div className="w-full max-w-xs">
        <div className="flex flex-col gap-1">
          <Link to="/tasks">
            <button className="w-full rounded-xl bg-blue-300 px-6 py-4 text-slate-800 font-medium shadow hover:bg-sky-300 focus:outline-none focus:ring focus:ring-sky-400">
              Tasks
            </button>
          </Link>

          <Link to="/list">
            <button className="w-full rounded-xl bg-blue-300 px-6 py-4 text-slate-800 font-medium shadow hover:bg-sky-300 focus:outline-none focus:ring focus:ring-sky-400">
              List
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
