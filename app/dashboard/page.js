"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("pashumitra_user");
      if (!stored) {
        router.push("/login");
      } else {
        setUser(JSON.parse(stored));
      }
    } catch {
      router.push("/login");
    }
  }, [router]);

  if (!user) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <main className="min-h-screen bg-green-50 p-6">
      <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-bold text-green-800">Welcome, {user.name} 👋</h1>
        <p className="text-gray-600">Phone: {user.phone}</p>

        <div className="mt-6 grid gap-4">
          <a href="/animals" className="p-4 border rounded-lg hover:bg-green-50">
            🐄 Manage Animals
          </a>
          <a href="/health" className="p-4 border rounded-lg hover:bg-green-50">
            ❤️ Health Records
          </a>
          <a href="/breed" className="p-4 border rounded-lg hover:bg-green-50">
            📷 Breed Recognition
          </a>
        </div>
      </div>
    </main>
  );
}
