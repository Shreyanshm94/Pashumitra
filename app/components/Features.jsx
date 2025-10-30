export default function Features() {
  const items = [
    { title: "Register & Track", desc: "Quickly register animals with ID and maintain health logs." },
    { title: "Health Monitor", desc: "Record vitals and get alerts for anomalies." },
    { title: "Breed Recognition", desc: "Identify breed using camera + ML (coming soon)." },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-center text-gray-900">Features</h2>
        <p className="text-center text-gray-600 mt-2">Tools farm managers actually use.</p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((it) => (
            <div key={it.title} className="bg-green-50 rounded-lg p-6 shadow-sm">
              <h3 className="font-semibold text-green-900">{it.title}</h3>
              <p className="mt-2 text-gray-600">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
