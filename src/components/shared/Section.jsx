export default function Section({ num, title, children }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center text-xs text-slate-500 font-bold flex-shrink-0">{num}</div>
        <h3 className="text-sm font-semibold text-slate-700">{title}</h3>
      </div>
      {children}
    </div>
  );
}
