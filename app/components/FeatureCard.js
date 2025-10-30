// components/FeatureCard.js
export default function FeatureCard({ title, desc, icon }) {
  return (
    <div className="card flex items-start gap-4">
      <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-700 text-xl">
        {icon}
      </div>
      <div>
        <h4 className="text-lg font-semibold">{title}</h4>
        <p className="text-sm text-gray-600 mt-1">{desc}</p>
      </div>
    </div>
  );
}
