export default function Badge({ icon: Icon, number, label, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {Icon && (
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <div>
        {number && (
          <div className="text-xl font-bold font-[family-name:var(--font-display)]">{number}</div>
        )}
        <div className="text-sm opacity-80">{label}</div>
      </div>
    </div>
  );
}
