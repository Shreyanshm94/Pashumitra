// app/animals/page.jsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AnimalsListPage() {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/animals")
      .then((r) => r.json())
      .then((data) => setAnimals(data || []))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Registered Animals</h2>
        <Link href="/animals/register" className="bg-green-700 text-white px-3 py-1.5 rounded">Register New</Link>
      </div>

      {loading ? (
        <div className="text-sm text-gray-500">Loading…</div>
      ) : animals.length === 0 ? (
        <div className="text-sm text-gray-500">No animals registered yet.</div>
      ) : (
        <ul className="space-y-3">
          {animals.map((a) => (
            <li key={a.id} className="p-3 border rounded flex gap-4 items-center">
              <div className="w-20 h-20 bg-gray-100 rounded overflow-hidden flex items-center justify-center">
                {a.photo_path ? (
                  <img src={a.photo_path} alt="" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs text-gray-500">No photo</span>
                )}
              </div>

              <div className="flex-1">
                <div className="text-sm text-gray-600">ID: <span className="font-medium">{a.tag_id}</span></div>
                <div className="font-medium">{a.species} — {a.breed}</div>
                <div className="text-sm">Owner: {a.owner_name || a.owner_phone || "—"}</div>
                <div className="text-xs text-gray-400">Registered: {new Date(a.created_at).toLocaleString()}</div>
              </div>

              <div className="flex flex-col gap-2">
                <Link href={`/animals/${a.id}`} className="px-3 py-1 rounded border text-sm">View</Link>
                <Link href={`/animals/${a.id}/health`} className="px-3 py-1 rounded bg-green-700 text-white text-sm">Health</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
