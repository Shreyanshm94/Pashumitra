// app/components/Header.jsx
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    function readUser() {
      try {
        const raw = localStorage.getItem("pashumitra_user");
        setUser(raw ? JSON.parse(raw) : null);
      } catch {
        setUser(null);
      }
    }

    readUser();

    function onAuth() {
      readUser();
    }
    window.addEventListener("pashumitra:auth", onAuth);

    function onStorage(e) {
      if (e.key === "pashumitra_user") readUser();
    }
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("pashumitra:auth", onAuth);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function handleLogout() {
    try { localStorage.removeItem("pashumitra_user"); } catch {}
    // notify same-tab listeners
    window.dispatchEvent(new Event("pashumitra:auth"));
    // redirect home
    router.push("/");
  }

  return (
    <header className="bg-white border-b">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-700/10 flex items-center justify-center text-green-700 font-bold">
              P
            </div>
            <div className="hidden sm:block">
              <div className="font-semibold text-green-800">Pashumitra</div>
              <div className="text-xs text-gray-500">Smart livestock for farmers</div>
            </div>
          </Link>
        </div>

        <nav className="hidden sm:flex items-center gap-6 text-sm">
          <Link href="#features" className="text-gray-600 hover:text-gray-900">Features</Link>
          <Link href="/register" className="text-gray-600 hover:text-gray-900">Register</Link>
          <Link href="/health-monitoring" className="text-gray-600 hover:text-gray-900">Health</Link>
          <Link href="/breed-recognition" className="text-gray-600 hover:text-gray-900">Breed</Link>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-700">Hi, <span className="font-medium">{user.name}</span></div>
              <button
                onClick={handleLogout}
                className="ml-2 bg-white border border-green-700 text-green-700 px-3 py-1.5 rounded-md text-sm hover:bg-green-50"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login" className="inline-flex items-center rounded-md bg-green-700 px-3 py-1.5 text-white text-sm shadow-sm hover:bg-green-800">
              Login
            </Link>
          )}
        </nav>

        {/* mobile menu button */}
        <div className="sm:hidden">
          <button aria-label="open menu" className="p-2 text-green-700">☰</button>
        </div>
      </div>
    </header>
  );
}
