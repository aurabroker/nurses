import { useState } from "react";
import Stepper from "../components/shared/Stepper";

const items = [
  {
    key: "main", required: true,
    title: "Zgoda na przetwarzanie danych osobowych",
    short: "Wymagana do zawarcia umowy ubezpieczenia",
    full: "Wyrażam zgodę na przetwarzanie moich danych osobowych, w tym danych dotyczących stanu zdrowia, przez AgencjaXYZ Sp. z o.o. z siedzibą w Warszawie jako administratora danych, w celu zawarcia i wykonania umowy ubezpieczenia, oceny ryzyka ubezpieczeniowego oraz realizacji obowiązków prawnych. Dane będą przechowywane przez okres trwania umowy oraz 5 lat po jej wygaśnięciu, zgodnie z wymogami prawa ubezpieczeniowego.",
  },
  {
    key: "marketing", required: false,
    title: "Zgoda na komunikację marketingową (e-mail)",
    short: "Opcjonalna — informacje o nowych produktach Izby",
    full: "Wyrażam zgodę na otrzymywanie informacji handlowych dotyczących produktów ubezpieczeniowych drogą elektroniczną (e-mail) od AgencjaXYZ Sp. z o.o. Zgoda jest dobrowolna i może być w każdym czasie wycofana bez wpływu na realizację umowy ubezpieczenia.",
  },
  {
    key: "phone", required: false,
    title: "Zgoda na kontakt telefoniczny",
    short: "Opcjonalna — obsługa wniosku i oferty dodatkowe",
    full: "Wyrażam zgodę na kontakt telefoniczny przez przedstawicieli AgencjaXYZ Sp. z o.o. w celu obsługi wniosku ubezpieczeniowego oraz przedstawienia oferty produktów dodatkowych. Zgoda jest dobrowolna i może być wycofana w dowolnym momencie.",
  },
];

export default function RODOScreen({ go }) {
  const [consents, setConsents] = useState({});
  const [expanded, setExpanded] = useState(null);

  const toggle = key => setConsents(p => ({ ...p, [key]: !p[key] }));

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <div className="max-w-2xl mx-auto px-4 pt-8">
        <Stepper current={4} />
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md uppercase tracking-wide">Krok 4 z 4</span>
          <h1 className="text-xl font-bold text-slate-800 mt-2 mb-1">Oświadczenia i zgody RODO</h1>
          <p className="text-slate-500 text-sm mb-6">Przeczytaj i zaznacz wymagane zgody przed złożeniem wniosku.</p>

          <div className="space-y-3">
            {items.map(item => {
              const checked = consents[item.key];
              return (
                <div key={item.key} className={`border-2 rounded-xl overflow-hidden transition-all ${checked ? "border-emerald-400 bg-emerald-50/30" : "border-slate-100"}`}>
                  <div className="p-4">
                    <div className="flex gap-3">
                      <button onClick={() => toggle(item.key)}
                        className={`mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all ${checked ? "bg-emerald-500 border-emerald-500" : "border-slate-300 hover:border-emerald-400"}`}>
                        {checked && <span className="text-white text-xs font-bold">✓</span>}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap mb-0.5">
                          <span className="text-sm font-semibold text-slate-700">{item.title}</span>
                          <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${item.required ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-500"}`}>
                            {item.required ? "Wymagana" : "Opcjonalna"}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">{item.short}</p>
                        {expanded === item.key && (
                          <p className="mt-2 text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-lg border border-slate-100">{item.full}</p>
                        )}
                        <button onClick={() => setExpanded(expanded === item.key ? null : item.key)}
                          className="text-xs text-emerald-600 hover:underline mt-1.5">
                          {expanded === item.key ? "▲ Zwiń" : "▼ Pokaż pełną treść"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
            <p className="text-xs text-blue-700 leading-relaxed">
              🔒 <strong>Administrator danych:</strong> AgencjaXYZ Sp. z o.o., ul. Przykładowa 1, 00-001 Warszawa.
              Przysługuje Ci prawo dostępu, sprostowania, usunięcia i przenoszenia danych.
              Kontakt z IOD: <span className="underline">iod@agencjaxyz.pl</span>
            </p>
          </div>

          <div className="mt-7 flex justify-between items-center">
            <button onClick={() => go("extras")} className="px-5 py-2.5 text-slate-500 text-sm font-medium hover:text-slate-700">← Wstecz</button>
            <button onClick={() => go("confirmation")} disabled={!consents.main}
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl text-sm transition-all">
              Złóż wniosek →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
