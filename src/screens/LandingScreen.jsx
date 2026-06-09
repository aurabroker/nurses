export default function LandingScreen({ go }) {
  const plans = [
    {
      name: "OC Podstawowe", sum: "50 000 zł", price: "95 zł", period: "rok", tag: null,
      color: "border-slate-200",
      features: ["Czynności pielęgniarskie standardowe", "Ochrona w placówkach medycznych", "Koszty sądowe do 5 000 zł", "Karencja: brak"],
    },
    {
      name: "OC Rozszerzone", sum: "100 000 zł", price: "149 zł", period: "rok", tag: "Polecane przez Izbę",
      color: "border-emerald-400",
      features: ["Wszystko z wariantu Podstawowego", "Zabiegi specjalistyczne", "Wizyty w domu pacjenta", "Koszty sądowe do 15 000 zł"],
    },
  ];

  const details = [
    { icon: "🏢", label: "Ubezpieczyciel",       value: "TU Przykładowe S.A." },
    { icon: "📅", label: "Okres ubezpieczenia",  value: "01.07.2024 — 30.06.2025" },
    { icon: "👥", label: "Forma ubezpieczenia",  value: "Grupowa — wynegocjowana przez Izbę" },
    { icon: "⚡", label: "Wejście w życie",       value: "Następny dzień roboczy po złożeniu wniosku" },
    { icon: "📋", label: "Wymagane dokumenty",    value: "Tylko wniosek online + zgody RODO" },
    { icon: "💳", label: "Płatność składki",      value: "Przelewem po otrzymaniu polisy" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC" }} className="flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center font-bold text-white text-lg">+</div>
          <div>
            <div className="font-bold text-slate-800 text-sm">OIPiP Warszawa</div>
            <div className="text-slate-400 text-xs">Okręgowa Izba Pielęgniarek i Położnych</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => go("login")} className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">Zaloguj się</button>
          <button onClick={() => go("register")} className="px-4 py-2 text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-400 rounded-lg transition-all">Przystąp →</button>
        </div>
      </header>

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #0D2137 0%, #1B3A6B 100%)" }} className="px-8 py-16 text-center">
        <div className="inline-flex items-center gap-2 bg-emerald-400/20 border border-emerald-400/30 rounded-full px-4 py-1.5 text-emerald-300 text-xs font-semibold mb-6 uppercase tracking-wide">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Przystąpienie otwarte do 31 maja 2024
        </div>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: 42, lineHeight: 1.2 }} className="text-white font-bold mb-4 max-w-2xl mx-auto">
          Twoja Izba wynegocjowała<br />
          <span className="text-emerald-400">ubezpieczenie OC dla Ciebie</span>
        </h1>
        <p className="text-slate-300 text-base max-w-xl mx-auto mb-8 leading-relaxed">
          OIPiP Warszawa negocjowała warunki z ubezpieczycielem w Twoim imieniu.
          Jako członkini Izby możesz przystąpić do grupowego ubezpieczenia OC zawodowego
          na warunkach niedostępnych w ofertach indywidualnych.
        </p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => go("register")} className="px-7 py-3.5 bg-emerald-400 hover:bg-emerald-300 text-slate-900 font-bold rounded-xl text-sm transition-all shadow-lg shadow-emerald-400/20">
            Przystąp do ubezpieczenia →
          </button>
          <button onClick={() => go("login")} className="px-7 py-3.5 border border-white/25 hover:bg-white/10 text-white font-medium rounded-xl text-sm transition-all">
            Mam już konto
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-6 py-12 w-full space-y-10">

        {/* Plans */}
        <div>
          <div className="text-center mb-6">
            <h2 style={{ fontFamily: "Georgia, serif" }} className="text-2xl font-bold text-slate-800 mb-1">Wynegocjowane warunki</h2>
            <p className="text-slate-500 text-sm">Wybierz wariant odpowiedni dla Twojej praktyki</p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {plans.map(plan => (
              <div key={plan.name} className={`bg-white rounded-2xl border-2 ${plan.color} p-6 relative`}>
                {plan.tag && (
                  <div className="absolute -top-3 left-5 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">{plan.tag}</div>
                )}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">{plan.name}</h3>
                    <p className="text-slate-500 text-sm mt-0.5">Suma gwarancyjna: <strong className="text-slate-700">{plan.sum}</strong></p>
                  </div>
                  <div className="text-right">
                    <div style={{ fontFamily: "Georgia, serif" }} className="text-3xl font-bold text-emerald-600">{plan.price}</div>
                    <div className="text-slate-400 text-xs">/ {plan.period}</div>
                  </div>
                </div>
                <ul className="space-y-2">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="text-emerald-500 font-bold flex-shrink-0">✓</span>{f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => go("register")} className={`mt-5 w-full py-2.5 rounded-xl text-sm font-bold transition-all ${plan.tag ? "bg-emerald-500 hover:bg-emerald-400 text-white" : "border-2 border-slate-200 hover:border-emerald-400 text-slate-700 hover:text-emerald-600"}`}>
                  Wybierz ten wariant
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h3 className="font-semibold text-slate-800 mb-4 text-sm">Szczegóły oferty wynegocjowanej przez OIPiP Warszawa</h3>
          <div className="grid grid-cols-3 gap-4">
            {details.map(item => (
              <div key={item.label} className="flex items-start gap-3">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <div className="text-xs font-medium text-slate-500">{item.label}</div>
                  <div className="text-sm font-semibold text-slate-700 mt-0.5">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Optional teaser */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-center gap-6">
          <span className="text-4xl flex-shrink-0">💰</span>
          <div className="flex-1">
            <h3 className="font-bold text-slate-800 mb-1">Opcjonalnie: Ubezpieczenie od utraty dochodu</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Izba wynegocjowała również możliwość dołączenia ubezpieczenia od utraty dochodu — miesięczne świadczenie
              gdy nie możesz pracować z powodu choroby lub wypadku. Dostępne przy składaniu wniosku OC.
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-xs text-slate-500">Od</div>
            <div style={{ fontFamily: "Georgia, serif" }} className="text-2xl font-bold text-amber-600">36 zł</div>
            <div className="text-xs text-slate-500">/ rok</div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ background: "linear-gradient(135deg, #0D2137 0%, #1B3A6B 100%)" }} className="rounded-2xl p-8 text-center">
          <div className="inline-flex items-center gap-2 bg-red-400/20 border border-red-400/30 rounded-full px-3 py-1 text-red-300 text-xs font-semibold mb-4">
            ⏰ Termin składania wniosków: 31 maja 2024
          </div>
          <h3 style={{ fontFamily: "Georgia, serif" }} className="text-2xl font-bold text-white mb-2">Nie przegap wynegocjowanych warunków</h3>
          <p className="text-slate-400 text-sm mb-6">Po terminie przystąpienie będzie możliwe dopiero w kolejnym roku ubezpieczeniowym.</p>
          <button onClick={() => go("register")} className="px-8 py-4 bg-emerald-400 hover:bg-emerald-300 text-slate-900 font-bold rounded-xl text-sm transition-all shadow-lg shadow-emerald-400/20">
            Złóż wniosek online →
          </button>
          <p className="text-slate-500 text-xs mt-4">Zajmuje ok. 10 minut · Potwierdzenie na e-mail</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 px-8 py-5 flex justify-between items-center text-xs text-slate-400 bg-white mt-auto">
        <span>© 2024 OIPiP Warszawa · Okręgowa Izba Pielęgniarek i Położnych</span>
        <div className="flex gap-4">
          <button className="hover:text-slate-600">Polityka prywatności</button>
          <button className="hover:text-slate-600">Kontakt z Izbą</button>
        </div>
      </footer>
    </div>
  );
}
