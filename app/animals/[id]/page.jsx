// app/animals/[id]/page.jsx
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AnimalDetailPage({ params }) {
  const { id } = params;
  const [animal, setAnimal] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // form state
  const [form, setForm] = useState({
    record_date: new Date().toISOString().slice(0, 10),
    temperature: "",
    weight: "",
    notes: ""
  });

  useEffect(() => {
    setLoading(true);
    // Fetch animals list then find one by id (quick approach)
    fetch("/api/animals")
      .then((r) => r.json())
      .then((data) => {
        const found = (data || []).find(a => String(a.id) === String(id));
        setAnimal(found || null);
      })
      .catch(console.error)
      .finally(() => setLoading(false));

    // fetch health records for this animal
    fetch(`/api/health?animal_id=${id}`)
      .then((r) => r.json())
      .then((data) => setRecords(data || []))
      .catch(console.error);
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!animal) { alert("Animal not loaded"); return; }

    // validation: require date
    if (!form.record_date) { alert("Select date"); return; }

    setSaving(true);
    try {
      const res = await fetch("/api/health", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          animal_id: Number(id),
          record_date: form.record_date,
          temperature: form.temperature ? Number(form.temperature) : null,
          weight: form.weight ? Number(form.weight) : null,
          notes: form.notes || null
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        // prepend new record
        setRecords(prev => [data.record, ...prev]);
        setForm({ ...form, temperature: "", weight: "", notes: "" });
      } else {
        alert("Error: " + (data.error || "unknown"));
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-start gap-6">
        {animal ? (
          <>
            <div className="w-40 h-40 bg-gray-100 rounded overflow-hidden">
              {animal.photo_path ? <img src={animal.photo_path} alt="photo" className="w-full h-full object-cover" /> : <div className="p-4 text-sm text-gray-500">No photo</div>}
            </div>
            <div>
              <h2 className="text-2xl font-semibold">{animal.name || animal.tag_id}</h2>
              <p className="text-sm text-gray-600">{animal.species} • {animal.breed} • {animal.gender}</p>
              <p className="text-sm text-gray-600 mt-2">Owner: {animal.owner_name || animal.owner_phone}</p>
              <p className="text-xs text-gray-400 mt-1">Registered: {new Date(animal.created_at).toLocaleString()}</p>
            </div>
          </>
        ) : loading ? (
          <div>Loading animal…</div>
        ) : (
          <div>Animal not found.</div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Add health record form */}
        <div className="p-4 border rounded bg-white">
          <h3 className="font-medium mb-3">Add Health Record</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-sm mb-1">Date</label>
              <input type="date" value={form.record_date} onChange={(e) => setForm({...form, record_date: e.target.value})} className="w-full border p-2 rounded" required />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm mb-1">Temperature (°C)</label>
                <input value={form.temperature} onChange={(e) => setForm({...form, temperature: e.target.value})} className="w-full border p-2 rounded" inputMode="decimal" />
              </div>

              <div>
                <label className="block text-sm mb-1">Weight (kg)</label>
                <input value={form.weight} onChange={(e) => setForm({...form, weight: e.target.value})} className="w-full border p-2 rounded" inputMode="decimal" />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-1">Notes</label>
              <textarea value={form.notes} onChange={(e) => setForm({...form, notes: e.target.value})} className="w-full border p-2 rounded" rows={3} />
            </div>

            <button type="submit" disabled={saving} className="bg-green-700 text-white px-4 py-2 rounded">
              {saving ? "Saving…" : "Add Record"}
            </button>
          </form>
        </div>

        {/* Recent records */}
        <div className="p-4 border rounded bg-white">
          <h3 className="font-medium mb-3">Recent Health Records</h3>
          {records.length === 0 ? (
            <div className="text-sm text-gray-500">No records yet for this animal.</div>
          ) : (
            <div className="space-y-2">
              {records.map(r => (
                <div key={r.id} className="p-2 border rounded">
                  <div className="flex justify-between">
                    <div className="text-sm font-medium">{new Date(r.record_date).toLocaleDateString()}</div>
                    <div className="text-xs text-gray-400">{new Date(r.created_at).toLocaleString()}</div>
                  </div>
                  <div className="text-sm">Temp: {r.temperature ?? "—"} °C</div>
                  <div className="text-sm">Weight: {r.weight ?? "—"} kg</div>
                  {r.notes && <div className="text-sm mt-1">Notes: {r.notes}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
