import Stepper from "../components/shared/Stepper";
import Field from "../components/shared/Field";
import Section from "../components/shared/Section";

export default function FormScreen({ go }) {
  const plans = [
    { name: "Podstawowy",  sum: "50 000 zł",  price: "95 zł/rok",  popular: false },
    { name: "Rozszerzony", sum: "100 000 zł", price: "149 zł/rok", popular: true  },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <div className="max-w-2xl mx-auto px-4 pt-8">
        <Stepper current={2} />
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md uppercase tracking-wide">Krok 2 z 4</span>
          <h1 className="text-xl font-bold text-slate-800 mt-2 mb-1">Wniosek ubezpieczeniowy</h1>
          <p className="text-slate-500 text-sm mb-6">Dane z profilu zostały wstępnie uzupełnione.</p>

          <div className="space-y-7">
            <Section num={1} title="Dane osobowe">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Imię" value="Anna" />
                <Field label="Nazwisko" value="Kowalska" />
                <Field label="Data urodzenia" type="date" value="1980-01-15" />
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Nr PWZ</label>
                  <input readOnly defaultValue="1234567" className="w-full px-3 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-sm font-mono text-slate-700 focus:outline-none" />
                </div>
              </div>
            </Section>

            <Section num={2} title="Adres zamieszkania">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2"><Field label="Ulica i numer" placeholder="np. ul. Kwiatowa 12/3" /></div>
                <Field label="Kod pocztowy" placeholder="00-000" />
                <div className="col-span-2"><Field label="Miasto" placeholder="np. Warszawa" /></div>
              </div>
            </Section>

            <Section num={3} title="Zakres ubezpieczenia OC">
              <div className="grid grid-cols-2 gap-3">
                {plans.map(p => (
                  <div key={p.name} className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${p.popular ? "border-emerald-500 bg-emerald-50" : "border-slate-200 hover:border-emerald-300"}`}>
                    {p.popular && <div className="absolute -top-2.5 left-3 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">Polecany</div>}
                    <div className="font-bold text-slate-800 text-sm">{p.name}</div>
                    <div className="text-slate-500 text-xs mt-0.5">Suma gwarancyjna: {p.sum}</div>
                    <div className="text-emerald-600 font-bold mt-2 text-sm">{p.price}</div>
                  </div>
                ))}
              </div>
            </Section>

            <Section num={4} title="Forma zatrudnienia">
              <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-400">
                <option>Umowa o pracę (etat)</option>
                <option>Kontrakt / umowa zlecenie</option>
                <option>Własna działalność gospodarcza</option>
                <option>Kilka form jednocześnie</option>
              </select>
            </Section>
          </div>

          <div className="mt-8 flex justify-between">
            <button onClick={() => go("apk")} className="px-5 py-2.5 text-slate-500 text-sm font-medium hover:text-slate-700">← Wstecz</button>
            <button onClick={() => go("extras")} className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-sm">
              Dalej: Opcjonalne →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
