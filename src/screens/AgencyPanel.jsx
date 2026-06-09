const chambers = [
  { name: "OIPiP Warszawa", members: 4200, submitted: 847, approved: 342, pct: 78, active: true  },
  { name: "OIPiP Kraków",   members: 3100, submitted: 612, approved: 280, pct: 65, active: true  },
  { name: "OIPiP Wrocław",  members: 2800, submitted: 420, approved: 380, pct: 45, active: false },
  { name: "OIPiP Poznań",   members: 2200, submitted: 0,   approved: 0,   pct: 0,  active: false },
];

const stats = [
  { icon: "🏥", val: "4",         label: "Aktywne izby",        bg: "bg-slate-50",  color: "text-slate-800"  },
  { icon: "📋", val: "1 879",     label: "Złożonych wniosków",  bg: "bg-blue-50",   color: "text-blue-600"   },
  { icon: "✅", val: "1 002",     label: "Zatwierdzonych",      bg: "bg-emerald-50",color: "text-emerald-600" },
  { icon: "💵", val: "~312k zł",  label: "Łączna składka",      bg: "bg-amber-50",  color: "text-amber-600"  },
];

const auditLog = [
  ["14:32", "Nowy wniosek WN/2024/847 · Anna Kowalska · OIPiP Warszawa",           "📋"],
  ["14:18", "Status zmieniony na 'Zatwierdzony' · WN/2024/003 · admin@oipip.pl",   "✅"],
  ["13:55", "Eksport CSV · 47 wniosków · OIPiP Kraków",                             "📥"],
  ["12:40", "Nowe konto pielęgniarki · PWZ 7890123 · OIPiP Warszawa",              "👤"],
];

export default function AgencyPanel() {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-52 min-h-screen bg-slate-900 flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-slate-700">
          <div className="text-white font-bold text-sm">AgencjaXYZ</div>
          <div className="text-slate-500 text-xs">Panel Agencji</div>
        </div>
        <nav className="p-3 flex-1">
          {[["🏢", "Przegląd", true], ["🏥", "Izby", false], ["📋", "Wnioski", false], ["📦", "Produkty", false], ["📊", "Raporty", false], ["🛡️", "Audit Log", false]].map(([icon, label, active]) => (
            <div key={label} className={`flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer mb-1 text-sm ${active ? "bg-blue-600 text-white font-medium" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}>
              <span>{icon}</span><span>{label}</span>
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-700 text-xs text-slate-500">
          Super Admin · AgencjaXYZ
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <header className="bg-white border-b border-slate-100 px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="font-bold text-slate-800">Panel Agencji — Przegląd</h1>
            <p className="text-xs text-slate-500">Program ubezpieczeniowy 2024 · Sezon wiosna</p>
          </div>
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">SA</div>
        </header>

        <div className="p-6 space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            {stats.map(s => (
              <div key={s.label} className={`${s.bg} border border-slate-100 rounded-xl p-5`}>
                <div className="text-2xl mb-2">{s.icon}</div>
                <div style={{ fontFamily: "Georgia, serif" }} className={`text-2xl font-bold ${s.color}`}>{s.val}</div>
                <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Chambers */}
          <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
              <h2 className="font-semibold text-slate-800 text-sm">Izby — postęp konkursów</h2>
              <button className="text-xs text-blue-600 font-medium hover:underline">+ Dodaj Izbę</button>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  {["Izba", "Członkowie", "Złożone", "Zatwierdzone", "Postęp", "Status", ""].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chambers.map(ch => (
                  <tr key={ch.name} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-sm">🏥</div>
                        <span className="font-medium text-slate-800 text-sm">{ch.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{ch.members.toLocaleString("pl-PL")}</td>
                    <td className="px-5 py-4 text-sm font-medium text-blue-600">{ch.submitted.toLocaleString("pl-PL")}</td>
                    <td className="px-5 py-4 text-sm font-medium text-emerald-600">{ch.approved.toLocaleString("pl-PL")}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-slate-200 rounded-full h-1.5">
                          <div className="bg-emerald-400 h-1.5 rounded-full" style={{ width: `${ch.pct}%` }} />
                        </div>
                        <span className="text-xs text-slate-500 w-8">{ch.pct}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${ch.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                        {ch.active ? "Aktywny" : "Nadchodzący"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button className="text-xs text-blue-600 hover:underline font-medium">Panel →</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Products */}
          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-slate-800 text-sm">Produkty — konfiguracja globalna</h2>
              <button className="text-xs text-blue-600 font-medium hover:underline">+ Dodaj produkt</button>
            </div>
            <div className="space-y-2.5">
              {[
                { name: "OC Zawodowe — Podstawowy",          price: "95 zł/rok",    chambers: "4 izby", on: true },
                { name: "OC Zawodowe — Rozszerzony",         price: "149 zł/rok",   chambers: "4 izby", on: true },
                { name: "Ubezpieczenie od utraty dochodu",   price: "od 36 zł/rok", chambers: "4 izby", on: true },
              ].map(p => (
                <div key={p.name} className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-5 rounded-full cursor-pointer relative transition-all ${p.on ? "bg-emerald-500" : "bg-slate-300"}`}>
                      <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${p.on ? "left-4" : "left-0.5"}`} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-700">{p.name}</div>
                      <div className="text-xs text-slate-400">{p.price} · {p.chambers}</div>
                    </div>
                  </div>
                  <button className="text-xs text-blue-600 hover:underline font-medium">Edytuj</button>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Log */}
          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <h2 className="font-semibold text-slate-800 text-sm mb-4">Ostatnie zdarzenia (Audit Log)</h2>
            <div className="space-y-2">
              {auditLog.map(([time, event, icon]) => (
                <div key={event} className="flex items-start gap-3 py-2 border-b border-slate-50 last:border-0">
                  <span className="text-base flex-shrink-0">{icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-600 leading-snug">{event}</p>
                  </div>
                  <span className="text-xs text-slate-400 flex-shrink-0">{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
