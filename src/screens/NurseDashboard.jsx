export default function NurseDashboard() {
  const docs = [
    ["Potwierdzenie złożenia wniosku", "15.03.2024", true],
    ["Analiza Potrzeb Klienta (APK)",   "15.03.2024", true],
    ["Polisa ubezpieczeniowa",          "oczekuje na zatwierdzenie", false],
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 px-6 py-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-400 rounded-lg flex items-center justify-center text-white font-bold text-sm">+</div>
            <div>
              <div className="font-bold text-slate-800 text-sm">OIPiP Warszawa</div>
              <div className="text-slate-400 text-xs">Panel pielęgniarki</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-medium text-slate-700">Anna Kowalska</div>
              <div className="text-xs text-slate-400">PWZ: 1234567</div>
            </div>
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-sm font-bold text-emerald-600">AK</div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-7 space-y-5">
        {/* Status hero */}
        <div style={{ background: "linear-gradient(135deg, #0D2137 0%, #1B3A6B 100%)" }} className="rounded-2xl p-6 text-white">
          <div className="flex justify-between mb-6">
            <div>
              <p className="text-slate-400 text-xs mb-1">Numer wniosku</p>
              <h2 style={{ fontFamily: "Georgia, serif" }} className="text-2xl font-bold">WN/2024/847</h2>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                <span className="text-amber-300 text-sm">Weryfikacja przez Izbę</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-xs">Złożono</p>
              <p className="text-sm font-medium">15.03.2024</p>
            </div>
          </div>

          <div className="flex items-start gap-0 mb-3">
            {["Złożony", "Weryfikacja", "Zatwierdzony", "Polisa"].map((s, i) => (
              <div key={s} className="flex-1 flex flex-col items-center">
                <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold mb-1 ${i < 2 ? "bg-emerald-400 border-emerald-400 text-slate-900" : i === 2 ? "border-amber-400 text-amber-400" : "border-slate-600 text-slate-500"}`}>
                  {i < 2 ? "✓" : i + 1}
                </div>
                <div className={`text-xs text-center ${i < 2 ? "text-emerald-400" : i === 2 ? "text-amber-400" : "text-slate-500"}`}>{s}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-0.5">
            {[true, true, false, false].map((d, i) => (
              <div key={i} className={`flex-1 h-1 rounded-full ${d ? "bg-emerald-400" : "bg-slate-600"}`} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="font-semibold text-slate-700 text-sm mb-4">Szczegóły wniosku</h3>
            <div className="space-y-2.5">
              {[["Produkt", "OC Zawodowe — Rozszerzony"], ["Suma gwarancyjna", "100 000 zł"], ["Forma zatrudnienia", "Umowa o pracę"], ["Składka roczna", "185 zł"]].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-slate-500">{k}</span>
                  <span className="font-medium text-slate-700">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="font-semibold text-slate-700 text-sm mb-4">Ubezpieczenia opcjonalne</h3>
            <div className="p-3 bg-emerald-50 rounded-xl flex items-center gap-3">
              <span className="text-2xl">💰</span>
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-800">Utrata dochodu</div>
                <div className="text-xs text-slate-500">2 000 zł/mies. · maks. 6 mies.</div>
                <div className="text-xs text-emerald-600 font-bold mt-0.5">+36 zł/rok</div>
              </div>
              <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full">Aktywne</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-700 text-sm mb-3">Dokumenty</h3>
          <div className="space-y-0">
            {docs.map(([name, date, avail]) => (
              <div key={name} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="text-lg">📄</span>
                  <div>
                    <div className="text-sm font-medium text-slate-700">{name}</div>
                    <div className="text-xs text-slate-400">{date}</div>
                  </div>
                </div>
                {avail
                  ? <button className="text-xs text-emerald-600 font-medium hover:underline">Pobierz</button>
                  : <span className="text-xs text-slate-400">Oczekuje</span>
                }
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
