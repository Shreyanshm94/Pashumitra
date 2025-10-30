"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function HealthPage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/health?limit=50")
      .then(r => r.json())
      .then(data => setRecords(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Health Records</h2>
        <Link href="/animals" className="text-sm text-green-700">Back to Animals</Link>
      </div>

      {loading ? <div>Loading…</div> : records.length === 0 ? (
        <div>No records yet. Go to an animal and add a health record.</div>
      ) : (
        <div className="space-y-3">
          {records.map(r => (
            <div key={r.id} className="p-3 border rounded flex gap-4 items-start">
              <div>
                <div className="text-sm text-gray-600">Tag: <strong>{r.tag_id || "—"}</strong></div>
                <div className="text-sm">{r.species} • {r.breed}</div>
                <div className="text-xs text-gray-500">Owner: {r.owner_name || r.owner_phone || "—"}</div>
              </div>
              <div className="flex-1">
                <div className="font-medium">Date: {new Date(r.record_date).toLocaleDateString()}</div>
                <div>Temp: {r.temperature ?? '—'} °C</div>
                <div>Weight: {r.weight ?? '—'} kg</div>
                {r.notes && <div className="text-sm text-gray-700 mt-1">Notes: {r.notes}</div>}
              </div>
              <div className="text-xs text-gray-400">{new Date(r.created_at).toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
