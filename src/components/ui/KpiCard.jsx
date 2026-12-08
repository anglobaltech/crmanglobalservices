export default function KpiCard({ icon: Icon, label, value, colorClass = "bg-gray-100 text-gray-600", compact = false }) {
  if (compact) {
    return (
      <div className="bg-white rounded-xl border border-gray-200/80 shadow-xs px-3.5 py-2.5 flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
          <Icon size={17} />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider truncate">{label}</p>
          <p className="text-lg font-bold text-gray-900 leading-tight">{value ?? "—"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-gray-900 mt-0.5">{value ?? "—"}</p>
      </div>
    </div>
  );
}
