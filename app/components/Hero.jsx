import Link from "next/link";

export default function Hero() {
  return (
    <header className="bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-green-900">Smart Livestock Management</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Track animals, register livestock, and monitor health from your phone — built for rural workflows.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/login" className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium">
            Get Started
          </Link>
          <Link href="/breed-recognition" className="inline-block border border-green-200 text-green-800 px-6 py-3 rounded-lg">
            Breed Recognition
          </Link>
        </div>
      </div>
    </header>
  );
}
