"use client";
import { useState } from "react";

export default function AnimalRegisterPage() {
  const [species, setSpecies] = useState("Cattle");
  const [gender, setGender] = useState("Female");
  const [breed, setBreed] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("species", species);
      fd.append("gender", gender);
      fd.append("breed", breed);
      fd.append("phone", ownerPhone); // owner must be registered user (phone)
      fd.append("name", name);
      fd.append("dob", dob);
      if (photo) fd.append("photo", photo);

      const res = await fetch("/api/animals/register", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setResult(data.animal);
      } else {
        alert("Error: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Register Animal</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Species</label>
          <select value={species} onChange={(e) => setSpecies(e.target.value)} className="w-full border p-2 rounded">
            <option value="Cattle">Cattle</option>
            <option value="Buffalo">Buffalo</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-1">Gender</label>
            <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full border p-2 rounded">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Breed</label>
            <input value={breed} onChange={(e) => setBreed(e.target.value)} className="w-full border p-2 rounded" placeholder="e.g. Murrah" required />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1">Owner phone (registered)</label>
          <input value={ownerPhone} onChange={(e) => setOwnerPhone(e.target.value)} className="w-full border p-2 rounded" placeholder="+91xxxxxxxxxx" required />
        </div>

        <div>
          <label className="block text-sm mb-1">Name (optional)</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border p-2 rounded" placeholder="Cow name" />
        </div>

        <div>
          <label className="block text-sm mb-1">DOB (optional)</label>
          <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block text-sm mb-1">Photo (optional)</label>
          <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
        </div>

        <button type="submit" disabled={loading} className="bg-green-700 text-white px-4 py-2 rounded w-full">
          {loading ? "Registering..." : "Register Animal"}
        </button>
      </form>

      {result && (
        <div className="mt-4 p-3 border rounded bg-green-50">
          <div className="text-sm font-medium">Registered successfully!</div>
          <div className="mt-2">Tag ID: <strong>{result.tag_id}</strong></div>
          <div>Species: {result.species} • Breed: {result.breed}</div>
          {result.photo_path && <img src={result.photo_path} alt="photo" className="mt-2 w-48 object-cover rounded" />}
        </div>
      )}
    </div>
  );
}
