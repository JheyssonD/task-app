import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
type Item = { id: string; name: string; avatar?: string };

function Avatar({ name, src }: { name: string; src?: string }) {
  const [ok, setOk] = useState(true);
  const initials = name
    .split(' ')
    .map(p => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  if (ok && src) {
    return (
      <img
        src={src}
        alt=""
        className="h-9 w-9 rounded-full object-cover ring-1 ring-slate-200"
        onError={() => setOk(false)}
      />
    );
  }

  return (
    <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200">
      {initials}
    </div>
  );
}

export default function ListadoPage() {  
  const navigate = useNavigate();
  const [data, setData] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch('https://6172cfe5110a740017222e2b.mockapi.io/elements');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (mounted) setData(json);
      } catch (e: any) {
        if (mounted) setErr(e?.message ?? 'Error');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (loading) {
    return (
       <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-slate-500 text-lg">Loading…</p>
      </div>
    );
  }

  if (err) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-rose-700 text-lg">Failed to load: {err}</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-white">
      <div className="mx-auto max-w-md px-6 py-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">List</h2>
          <button
            onClick={() => navigate('/')}
            className="rounded-md border border-slate-300 px-3 py-1 text-sm text-slate-700 hover:bg-slate-200"
          >
            ← Back
          </button>
        </div>

        <ul className="mt-6 space-y-3">
          {data.map(item => (
            <li key={item.id} className="flex items-center gap-3">
              <Avatar name={item.name} src={item.avatar} />
              <span className="text-slate-800">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
