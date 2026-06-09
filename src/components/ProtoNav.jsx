import { useState } from "react";

export default function ProtoNav({ screen, go }) {
  const [open, setOpen] = useState(true);

  const sections = [
    {
      role: "👩‍⚕️ Pielęgniarka",
      screens: [
        ["landing",         "Landing — Izba"],
        ["login",           "Logowanie"],
        ["register",        "Rejestracja + weryfikacja PWZ"],
        ["apk",             "↳ Krok 1: APK"],
        ["form",            "↳ Krok 2: Wniosek"],
        ["extras",          "↳ Krok 3: Utrata dochodu"],
        ["rodo",            "↳ Krok 4: RODO"],
        ["confirmation",    "↳ Potwierdzenie"],
        ["nurse-dashboard", "Status wniosku"],
      ],
    },
    { role: "🏥 Panel Izby",    screens: [["chamber", "Dashboard + lista wniosków"]] },
    { role: "🏢 Panel Agencji", screens: [["agency",  "Dashboard agencji"]] },
  ];

  return (
    <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 9999, maxWidth: 260 }}>
      {open && (
        <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-4 mb-2">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Nawigacja Prototypu</div>
          {sections.map(s => (
            <div key={s.role} className="mb-3 last:mb-0">
              <div className="text-xs font-semibold text-slate-400 mb-1.5">{s.role}</div>
              {s.screens.map(([id, label]) => (
                <button key={id} onClick={() => go(id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all mb-0.5 block ${screen === id ? "bg-emerald-500 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}>
                  {label}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
      <button onClick={() => setOpen(!open)}
        className="w-full bg-slate-900 border border-slate-700 hover:bg-slate-800 text-white rounded-xl px-4 py-2.5 text-xs font-bold shadow-lg transition-all">
        {open ? "✕ Zamknij nawigację" : "⚡ Prototype Nav"}
      </button>
    </div>
  );
}
