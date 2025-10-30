"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function AnimalHealthPage({ params }) {
  const { id } = params; // animal id
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ record_date: new Date().toISOString().slice(0,10), temperature: "", weight: "", notes: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/health?animal_id=${id}`)
      .then(r => r.json())
      .then(data => setRecords(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/health", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ animal_id: id, ...form })
      });
      const data = await res.json();
      if (data.success) {
        setRecords(prev => [data.record, ...prev]);
        setForm({ ...form, temperature: "", weight: "", notes: "" });
      } else {
        alert("Error: " + (data.error || "unknown"));
      }
    } catch (err) { console.error(err); alert("Network error"); }
    finally { setSaving(false); }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <h2 className="text-xl font-semibold">Animal Health</h2>

      <form onSubmit={handleSubmit} className="p-4 border rounded space-y-3 bg-white">
        <div>
          <label className="block text-sm">Date</label>
          <input type="date" value={form.record_date} onChange={e => setForm({...form, record_date: e.target.value})} className="w-full border p-2" required />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm">Temperature (°C)</label>
            <input value={form.temperature} onChange={e => setForm({...form, temperature: e.target.value})} className="w-full border p-2" inputMode="decimal" />
          </div>
          <div>
            <label className="block text-sm">Weight (kg)</label>
            <input value={form.weight} onChange={e => setForm({...form, weight: e.target.value})} className="w-full border p-2" inputMode="decimal" />
          </div>
        </div>

        <div>
          <label className="block text-sm">Notes</label>
          <textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} className="w-full border p-2" rows={3} />
        </div>

        <button type="submit" disabled={saving} className="bg-green-700 text-white px-4 py-2 rounded">
          {saving ? "Saving…" : "Add Record"}
        </button>
      </form>

      <div>
        <h3 className="text-lg font-medium mb-2">Recent Records</h3>
        {loading ? <div>Loading…</div> : records.length === 0 ? <div>No records yet.</div> : (
          <div className="space-y-2">
            {records.map(r => (
              <div key={r.id} className="p-3 border rounded bg-white">
                <div className="flex justify-between">
                  <div className="font-medium">{new Date(r.record_date).toLocaleDateString()}</div>
                  <div className="text-xs text-gray-500">{new Date(r.created_at).toLocaleString()}</div>
                </div>
                <div>Temp: {r.temperature ?? "—"} °C</div>
                <div>Weight: {r.weight ?? "—"} kg</div>
                {r.notes && <div className="mt-1 text-sm">Notes: {r.notes}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
