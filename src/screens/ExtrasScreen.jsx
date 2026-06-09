import { useState } from "react";
import Stepper from "../components/shared/Stepper";

export default function ExtrasScreen({ go }) {
  const [added, setAdded] = useState(false);
  const [amount, setAmount] = useState("2000");
  const [months, setMonths] = useState("6");
  const premium = added ? Math.round(parseInt(amount) * 0.03 * parseInt(months)) : 0;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <div className="max-w-2xl mx-auto px-4 pt-8">
        <Stepper current={3} />
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md uppercase tracking-wide">Krok 3 z 4</span>
          <h1 className="text-xl font-bold text-slate-800 mt-2 mb-1">Ubezpieczenia opcjonalne</h1>
          <p className="text-slate-500 text-sm mb-6">Dodatkowa ochrona dostępna w ramach konkursu Izby. Możesz pominąć.</p>

          <div className={`border-2 rounded-xl overflow-hidden transition-all ${added ? "border-emerald-400" : "border-slate-200"}`}>
            <div className="p-5">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">💰</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-slate-800">Ubezpieczenie od utraty dochodu</h3>
                      <p className="text-slate-500 text-sm mt-0.5">Miesięczne świadczenie gdy nie możesz pracować z powodu choroby lub wypadku.</p>
                    </div>
                    <button onClick={() => setAdded(!added)}
                      className={`ml-4 px-4 py-2 rounded-lg text-xs font-bold transition-all flex-shrink-0 ${added ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                      {added ? "✓ Dodano" : "+ Dodaj"}
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-4">
                    {[["🏥", "Choroba", "od 15. dnia"], ["🦺", "Wypadek", "od 1. dnia"], ["📋", "Hospitalizacja", "świadczenie dzienne"]].map(([icon, t, d]) => (
                      <div key={t} className="text-center p-2.5 bg-slate-50 rounded-lg">
                        <div className="text-base mb-0.5">{icon}</div>
                        <div className="text-xs font-semibold text-slate-700">{t}</div>
                        <div className="text-xs text-slate-500">{d}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {added && (
              <div className="border-t border-slate-100 p-5 bg-emerald-50/60">
                <h4 className="text-sm font-semibold text-slate-700 mb-3">Skonfiguruj ochronę</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-500 mb-2">Świadczenie miesięczne</label>
                    <div className="flex gap-1.5">
                      {["1000", "2000", "3000"].map(v => (
                        <button key={v} onClick={() => setAmount(v)}
                          className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${amount === v ? "bg-emerald-500 border-emerald-500 text-white" : "bg-white border-slate-200 text-slate-600 hover:border-emerald-400"}`}>
                          {v} zł
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-2">Maks. okres wypłaty</label>
                    <div className="flex gap-1.5">
                      {["3", "6", "12"].map(v => (
                        <button key={v} onClick={() => setMonths(v)}
                          className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${months === v ? "bg-emerald-500 border-emerald-500 text-white" : "bg-white border-slate-200 text-slate-600 hover:border-emerald-400"}`}>
                          {v} mies.
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-3 p-3 bg-white rounded-lg flex justify-between items-center">
                  <span className="text-sm text-slate-600">Składka za ubezpieczenie:</span>
                  <span className="font-bold text-emerald-600">{premium} zł/rok</span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-5 p-4 bg-slate-50 rounded-xl space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">OC Zawodowe — Rozszerzony</span>
              <span className="font-medium text-slate-800">149 zł/rok</span>
            </div>
            {added && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Utrata dochodu ({amount} zł × {months} mies.)</span>
                <span className="font-medium text-slate-800">{premium} zł/rok</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold pt-2 border-t border-slate-200">
              <span className="text-slate-800">Łączna składka:</span>
              <span className="text-emerald-600">{149 + premium} zł/rok</span>
            </div>
          </div>

          <div className="mt-7 flex justify-between">
            <button onClick={() => go("form")} className="px-5 py-2.5 text-slate-500 text-sm font-medium hover:text-slate-700">← Wstecz</button>
            <button onClick={() => go("rodo")} className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-sm">
              Dalej: RODO →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
