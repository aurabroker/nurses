export default function ConfirmationScreen({ go }) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-10 text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl">✅</div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Wniosek złożony!</h1>
          <p className="text-slate-500 text-sm mb-7">Wniosek trafił do systemu i zostanie zweryfikowany przez pracowników Izby. Powiadomimy Cię e-mailem.</p>

          <div className="bg-slate-50 rounded-xl p-4 mb-7 text-left space-y-2.5">
            {[["Numer wniosku", "WN/2024/847"], ["Data złożenia", "15.03.2024, 14:32"], ["Produkt", "OC Rozszerzony + Utrata dochodu"]].map(([l, v]) => (
              <div key={l} className="flex justify-between text-sm">
                <span className="text-slate-500">{l}:</span>
                <span className="font-medium text-slate-700">{v}</span>
              </div>
            ))}
            <div className="flex justify-between text-sm items-center">
              <span className="text-slate-500">Status:</span>
              <span className="bg-blue-100 text-blue-700 text-xs px-2.5 py-0.5 rounded-full font-medium">Złożony — oczekuje weryfikacji</span>
            </div>
          </div>

          <div className="space-y-3">
            <button className="w-full py-3 border-2 border-emerald-500 text-emerald-600 font-bold rounded-xl text-sm hover:bg-emerald-50 transition-all">
              📄 Pobierz potwierdzenie PDF
            </button>
            <button onClick={() => go("nurse-dashboard")} className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-sm transition-all">
              Przejdź do panelu →
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-5">Potwierdzenie wysłano na: anna.kowalska@example.com</p>
        </div>
      </div>
    </div>
  );
}
