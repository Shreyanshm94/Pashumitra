// app/page.js
import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="flex flex-col items-center px-4">
      {/* ===== HERO ===== */}
      <header className="w-full max-w-xl text-center py-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
          Smart Livestock Management
        </h1>
        <p className="mt-3 text-sm sm:text-base text-gray-600">
          Track animals, register livestock, and monitor health from your phone — simple,
          offline-friendly, and built for rural workflows.
        </p>

        <div className="mt-4 w-full flex flex-col sm:flex-row gap-3">
          <Link
            href="/register"
            className="order-2 sm:order-1 flex-1 inline-flex justify-center rounded-md bg-green-700 px-4 py-2 text-white text-sm font-medium shadow-sm hover:bg-green-800"
          >
            Get Started
          </Link>

          <Link
            href="/breed-recognition"
            className="order-1 sm:order-2 flex-1 inline-flex items-center justify-center rounded-md border border-gray-200 px-4 py-2 text-sm text-gray-700"
          >
            Breed Recognition
          </Link>
        </div>
      </header>

      {/* ===== FEATURES ===== */}
      <section id="features" className="w-full max-w-xl py-6">
        <h2 className="text-lg font-semibold text-gray-900 text-center">Features</h2>
        <p className="text-center text-sm text-gray-500 mt-1">Tools farm managers actually use.</p>

        <div className="mt-6 grid grid-cols-1 gap-4">
          <article className="p-4 rounded-lg border border-gray-100 shadow-sm flex gap-3 items-start">
            <div className="flex-shrink-0 text-2xl" aria-hidden>
              🐄
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Register &amp; Track</h3>
              <p className="text-sm text-gray-600 mt-1">
                Quickly register animals with ID and maintain health logs even offline.
              </p>
            </div>
          </article>

          <article className="p-4 rounded-lg border border-gray-100 shadow-sm flex gap-3 items-start">
            <div className="flex-shrink-0 text-2xl" aria-hidden>
              ❤️
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Health Monitor</h3>
              <p className="text-sm text-gray-600 mt-1">
                Record vitals and get alerts for anomalies to act fast.
              </p>
            </div>
          </article>

          <article className="p-4 rounded-lg border border-gray-100 shadow-sm flex gap-3 items-start">
            <div className="flex-shrink-0 text-2xl" aria-hidden>
              📷
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Breed Recognition</h3>
              <p className="text-sm text-gray-600 mt-1">Identify breed using camera + ML — coming soon.</p>
            </div>
          </article>

          <article className="p-4 rounded-lg border border-gray-100 shadow-sm flex gap-3 items-start">
            <div className="flex-shrink-0 text-2xl" aria-hidden>
              📶
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Offline-first</h3>
              <p className="text-sm text-gray-600 mt-1">Work in the field: data syncs when network returns.</p>
            </div>
          </article>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="w-full max-w-xl mt-6 mb-8">
        <div className="rounded-lg bg-green-50 p-4 text-center">
          <h3 className="font-semibold text-gray-900">Ready to start managing your herd?</h3>
          <p className="text-sm text-gray-600 mt-1">Create an account and register your first animal in minutes.</p>
          <div className="mt-3">
            <Link
              href="/register"
              className="inline-block rounded-md bg-green-700 px-5 py-2 text-sm font-medium text-white hover:bg-green-800"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FOOTER NOTE ===== */}
      <footer className="w-full max-w-xl text-center text-xs text-gray-400 mb-6">
        <p>Built for low-connectivity environments · Mobile-first · Privacy conscious</p>
      </footer>
    </main>
  )
}
