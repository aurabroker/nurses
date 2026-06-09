import { useState } from "react";
import Stepper from "../components/shared/Stepper";

export default function APKScreen({ go }) {
  const [answers, setAnswers] = useState({});

  const questions = [
    { id: 1, type: "radio",    q: "Czy wykonuje Pani/Pan zawód pielęgniarki/pielęgniarza?",                      opts: ["Tak", "Nie"] },
    { id: 2, type: "radio",    q: "W jakiej formie prawnej wykonuje Pani/Pan zawód?",                             opts: ["Umowa o pracę (etat)", "Kontrakt / umowa zlecenie", "Własna działalność gospodarcza", "Kilka form jednocześnie"] },
    { id: 3, type: "radio",    q: "Czy posiada Pani/Pan aktualne ubezpieczenie OC zawodowe?",                     opts: ["Tak, aktualne", "Tak, ale wygasło", "Nie, nigdy nie posiadałam/em"] },
    { id: 4, type: "checkbox", q: "Jakiej ochrony Pani/Pan oczekuje? (możliwy wybór kilku odpowiedzi)",           opts: ["Ochrona przy standardowych czynnościach pielęgniarskich", "Ochrona przy zabiegach specjalistycznych", "Ochrona w miejscu zamieszkania pacjenta", "Pokrycie kosztów obrony prawnej"] },
    { id: 5, type: "radio",    q: "Czy w ciągu ostatnich 5 lat złożono wobec Pani/Pana roszczenie z tytułu błędu medycznego?", opts: ["Nie", "Tak — zostało rozstrzygnięte", "Tak — jest w toku"] },
  ];

  const toggle = (id, opt, type) => {
    if (type === "radio") {
      setAnswers(p => ({ ...p, [id]: opt }));
    } else {
      setAnswers(p => {
        const cur = p[id] || [];
        return { ...p, [id]: cur.includes(opt) ? cur.filter(o => o !== opt) : [...cur, opt] };
      });
    }
  };

  const isSelected = (id, opt, type) =>
    type === "radio" ? answers[id] === opt : (answers[id] || []).includes(opt);

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <div className="max-w-2xl mx-auto px-4 pt-8">
        <Stepper current={1} />
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md uppercase tracking-wide">Krok 1 z 4</span>
          <h1 className="text-xl font-bold text-slate-800 mt-2 mb-1">Analiza Potrzeb Klienta (APK)</h1>
          <p className="text-slate-500 text-sm mb-6">Wymagana przez ustawę o dystrybucji ubezpieczeń. Zajmuje ok. 3 minuty.</p>

          <div className="space-y-4">
            {questions.map((q, qi) => (
              <div key={q.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-sm font-semibold text-slate-700 mb-3">{qi + 1}. {q.q}</p>
                <div className="space-y-2">
                  {q.opts.map(opt => {
                    const sel = isSelected(q.id, opt, q.type);
                    return (
                      <label key={opt} onClick={() => toggle(q.id, opt, q.type)} className="flex items-center gap-3 cursor-pointer group">
                        <div className={`w-4 h-4 flex-shrink-0 ${q.type === "radio" ? "rounded-full" : "rounded"} border-2 flex items-center justify-center transition-all ${sel ? "bg-emerald-500 border-emerald-500" : "border-slate-300 group-hover:border-emerald-400"}`}>
                          {sel && (q.type === "radio"
                            ? <div className="w-1.5 h-1.5 rounded-full bg-white" />
                            : <span className="text-white text-xs font-bold leading-none">✓</span>
                          )}
                        </div>
                        <span className="text-sm text-slate-600 group-hover:text-slate-800">{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex justify-between items-center">
            <p className="text-xs text-slate-400">Odpowiedzi zapisywane automatycznie</p>
            <button onClick={() => go("form")} className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-sm">
              Dalej: Wniosek →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
