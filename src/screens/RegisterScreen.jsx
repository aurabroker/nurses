import { useState } from "react";
import Field from "../components/shared/Field";

export default function RegisterScreen({ go }) {
  const [step, setStep] = useState(1);
  const [pwz, setPwz] = useState("");
  const [pesel, setPesel] = useState("");
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  const verify = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setVerified(true);
      setTimeout(() => setStep(2), 600);
    }, 1600);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-7">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-emerald-400 rounded-lg flex items-center justify-center font-bold text-white text-sm">+</div>
            <span className="font-bold text-slate-800 text-sm">OIPiP Warszawa</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">Rejestracja</h1>
          <p className="text-slate-500 text-sm">Masz konto?{" "}
            <button onClick={() => go("login")} className="text-emerald-600 font-medium hover:underline">Zaloguj się</button>
          </p>
        </div>

        <div className="flex gap-1 mb-6">
          {["Weryfikacja PWZ", "Dane konta", "Dane kontaktowe"].map((l, i) => (
            <div key={l} className="flex-1">
              <div className={`h-1 rounded-full mb-1.5 ${step > i + 1 ? "bg-emerald-500" : step === i + 1 ? "bg-emerald-400" : "bg-slate-200"}`} />
              <div className={`text-xs font-medium ${step === i + 1 ? "text-emerald-600" : "text-slate-400"}`}>{l}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          {step === 1 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xl">🔍</span>
                <div>
                  <div className="text-sm font-semibold text-slate-700">Weryfikacja tożsamości</div>
                  <div className="text-xs text-slate-500">Numer PWZ zostanie sprawdzony w bazie Izby</div>
                </div>
              </div>

              {verified && (
                <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <span className="text-emerald-500 font-bold text-lg">✓</span>
                  <div>
                    <div className="text-sm font-medium text-emerald-800">Zweryfikowano pomyślnie</div>
                    <div className="text-xs text-emerald-600">Anna Kowalska · OIPiP Warszawa · PWZ {pwz || "1234567"}</div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Numer PWZ (7 cyfr)</label>
                <input value={pwz} onChange={e => setPwz(e.target.value)} placeholder="np. 1234567"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Numer PESEL</label>
                <input value={pesel} onChange={e => setPesel(e.target.value)} placeholder="np. 80010112345"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                <p className="text-xs text-slate-400 mt-1">Przechowywany wyłącznie jako zaszyfrowany hash</p>
              </div>
              <div className="text-xs text-blue-700 bg-blue-50 border border-blue-100 p-3 rounded-xl leading-relaxed">
                🔒 PESEL używany jednorazowo do weryfikacji. Nie jest przechowywany w formie jawnej.
              </div>
              <button onClick={verify} disabled={loading || pwz.length < 7 || pesel.length < 11}
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl text-sm transition-all">
                {loading ? "⏳ Weryfikuję w bazie Izby..." : "Zweryfikuj →"}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-xs font-medium text-emerald-600 mb-2 p-2.5 bg-emerald-50 rounded-lg">
                ✓ Zweryfikowano: Anna Kowalska · PWZ {pwz || "1234567"}
              </div>
              <h2 className="font-bold text-slate-800">Dane konta</h2>
              {[["E-mail", "email", "anna@example.com"], ["Hasło", "password", "Minimum 8 znaków"], ["Powtórz hasło", "password", "Powtórz hasło"]].map(([l, t, ph]) => (
                <div key={l}>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">{l}</label>
                  <input type={t} placeholder={ph} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                </div>
              ))}
              <button onClick={() => setStep(3)} className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-sm">Dalej →</button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-bold text-slate-800">Dane kontaktowe</h2>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Imię" value="Anna" />
                <Field label="Nazwisko" value="Kowalska" />
              </div>
              <Field label="Telefon kontaktowy" placeholder="+48 501 234 567" />
              <button onClick={() => go("apk")} className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-sm">
                Utwórz konto i zacznij wniosek →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
