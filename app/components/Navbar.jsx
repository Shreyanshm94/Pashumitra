import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-transparent">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Pashumitra" className="h-9 w-9 rounded" />
          <span className="text-2xl font-extrabold text-green-900">Pashumitra</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm text-gray-700 hover:text-green-800">Home</Link>
          <Link href="/breed-recognition" className="text-sm text-gray-700 hover:text-green-800">Breed</Link>
          <Link href="/register-animal" className="text-sm text-gray-700 hover:text-green-800">Register</Link>
          <Link href="/login" className="px-4 py-2 rounded bg-green-600 text-white text-sm hover:bg-green-700">Login</Link>
        </div>
      </div>
    </nav>
  );
}
