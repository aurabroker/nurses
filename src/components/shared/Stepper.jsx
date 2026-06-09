export default function Stepper({ current }) {
  const steps = ["APK", "Wniosek", "Opcjonalne", "RODO", "Gotowe"];
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center">
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${i + 1 < current ? "bg-emerald-500 border-emerald-500 text-white" : i + 1 === current ? "border-emerald-500 text-emerald-600 bg-white" : "border-slate-200 text-slate-400 bg-white"}`}>
              {i + 1 < current ? "✓" : i + 1}
            </div>
            <div className={`text-xs mt-1 font-medium ${i + 1 === current ? "text-emerald-600" : "text-slate-400"}`}>{s}</div>
          </div>
          {i < steps.length - 1 && <div className={`w-10 h-px mb-5 mx-1 ${i + 1 < current ? "bg-emerald-400" : "bg-slate-200"}`} />}
        </div>
      ))}
    </div>
  );
}
