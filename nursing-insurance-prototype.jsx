import { useState, useEffect } from "react";

// ===== SHARED COMPONENTS =====

function Stepper({ current }) {
  const steps = ["APK", "Wniosek", "Opcjonalne", "RODO", "Gotowe"];
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center">
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${i + 1 < current ? "bg-emerald-500 border-emerald-500 text-white" : i + 1 === current ? "border-emerald-500 text-emerald-600 bg-white" : "border-slate-200 text-slate-400 bg-white"}`}>
              {i + 1 < current ? "✓" : i + 1}
            </div>
            <div className={`text-xs mt-1 font-medium ${i + 1 === current ? "text-emerald-600" : "text-slate-400"}`}>{s}</div>
          </div>
          {i < steps.length - 1 && <div className={`w-10 h-px mb-5 mx-1 ${i + 1 < current ? "bg-emerald-400" : "bg-slate-200"}`} />}
        </div>
      ))}
    </div>
  );
}

function Badge({ status }) {
  const map = {
    draft: ["Szkic", "bg-slate-100 text-slate-600"],
    submitted: ["Złożony", "bg-blue-100 text-blue-700"],
    review: ["Weryfikacja", "bg-amber-100 text-amber-700"],
    approved: ["Zatwierdzony", "bg-emerald-100 text-emerald-700"],
    rejected: ["Odrzucony", "bg-red-100 text-red-600"],
  };
  const [label, cls] = map[status] || map.draft;
  return <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${cls}`}>{label}</span>;
}

function Field({ label, value, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-500 mb-1">{label}</label>
      <input type={type} defaultValue={value} placeholder={placeholder}
        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
    </div>
  );
}

function Section({ num, title, children }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center text-xs text-slate-500 font-bold flex-shrink-0">{num}</div>
        <h3 className="text-sm font-semibold text-slate-700">{title}</h3>
      </div>
      {children}
    </div>
  );
}

// ===== LANDING =====

function LandingScreen({ go }) {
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
          <button onClick={() => go("login")} className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">
            Zaloguj się
          </button>
          <button onClick={() => go("register")} className="px-4 py-2 text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-400 rounded-lg transition-all">
            Przystąp →
          </button>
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

        {/* Negotiated offer cards */}
        <div>
          <div className="text-center mb-6">
            <h2 style={{ fontFamily: "Georgia, serif" }} className="text-2xl font-bold text-slate-800 mb-1">Wynegocjowane warunki</h2>
            <p className="text-slate-500 text-sm">Wybierz wariant odpowiedni dla Twojej praktyki</p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {[
              {
                name: "OC Podstawowe",
                sum: "50 000 zł",
                price: "95 zł",
                period: "rok",
                tag: null,
                color: "border-slate-200",
                features: ["Czynności pielęgniarskie standardowe", "Ochrona w placówkach medycznych", "Koszty sądowe do 5 000 zł", "Karencja: brak"],
              },
              {
                name: "OC Rozszerzone",
                sum: "100 000 zł",
                price: "149 zł",
                period: "rok",
                tag: "Polecane przez Izbę",
                color: "border-emerald-400",
                features: ["Wszystko z wariantu Podstawowego", "Zabiegi specjalistyczne", "Wizyty w domu pacjenta", "Koszty sądowe do 15 000 zł"],
              },
            ].map(plan => (
              <div key={plan.name} className={`bg-white rounded-2xl border-2 ${plan.color} p-6 relative`}>
                {plan.tag && (
                  <div className="absolute -top-3 left-5 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {plan.tag}
                  </div>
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
                      <span className="text-emerald-500 font-bold flex-shrink-0">✓</span>
                      {f}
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

        {/* Ubezpieczyciel info */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h3 className="font-semibold text-slate-800 mb-4 text-sm">Szczegóły oferty wynegocjowanej przez OIPiP Warszawa</h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: "🏢", label: "Ubezpieczyciel", value: "TU Przykładowe S.A." },
              { icon: "📅", label: "Okres ubezpieczenia", value: "01.07.2024 — 30.06.2025" },
              { icon: "👥", label: "Forma ubezpieczenia", value: "Grupowa — wynegocjowana przez Izbę" },
              { icon: "⚡", label: "Wejście w życie", value: "Następny dzień roboczy po złożeniu wniosku" },
              { icon: "📋", label: "Wymagane dokumenty", value: "Tylko wniosek online + zgody RODO" },
              { icon: "💳", label: "Płatność składki", value: "Przelewem po otrzymaniu polisy" },
            ].map(item => (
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

        {/* Optional insurance teaser */}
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

        {/* CTA + deadline */}
        <div style={{ background: "linear-gradient(135deg, #0D2137 0%, #1B3A6B 100%)" }} className="rounded-2xl p-8 text-center">
          <div className="inline-flex items-center gap-2 bg-red-400/20 border border-red-400/30 rounded-full px-3 py-1 text-red-300 text-xs font-semibold mb-4">
            ⏰ Termin składania wniosków: 31 maja 2024
          </div>
          <h3 style={{ fontFamily: "Georgia, serif" }} className="text-2xl font-bold text-white mb-2">
            Nie przegap wynegocjowanych warunków
          </h3>
          <p className="text-slate-400 text-sm mb-6">
            Po terminie przystąpienie będzie możliwe dopiero w kolejnym roku ubezpieczeniowym.
          </p>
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

// ===== LOGIN =====

function LoginScreen({ go }) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <div style={{ background: "linear-gradient(135deg, #0D2137 0%, #1B3A6B 100%)" }} className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-400 rounded-xl flex items-center justify-center font-bold text-white">+</div>
          <div className="text-white font-bold">OIPiP Warszawa</div>
        </div>
        <div>
          <h2 style={{ fontFamily: "Georgia, serif" }} className="text-4xl text-white font-bold mb-4 leading-snug">
            Witaj ponownie,<br /><span className="text-emerald-400">pielęgniarko</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">Zaloguj się, aby sprawdzić status wniosku lub kontynuować jego wypełnianie.</p>
        </div>
        <div className="text-slate-600 text-xs">Program ubezpieczeniowy 2024 · OIPiP Warszawa</div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-slate-800 mb-1">Zaloguj się</h1>
          <p className="text-slate-500 text-sm mb-7">Nie masz konta?{" "}
            <button onClick={() => go("register")} className="text-emerald-600 font-medium hover:underline">Zarejestruj się</button>
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Adres e-mail</label>
              <input type="email" placeholder="anna.kowalska@example.com" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Hasło</label>
              <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
            </div>
            <div className="flex justify-end">
              <button className="text-xs text-emerald-600 hover:underline">Zapomniałam hasła?</button>
            </div>
            <button onClick={() => go("nurse-dashboard")} className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-emerald-500/20">
              Zaloguj się
            </button>
          </div>
          <div className="mt-6 p-3 bg-slate-100 rounded-xl text-center">
            <p className="text-xs text-slate-500">Demo: kliknij "Zaloguj się" → panel pielęgniarki</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== REJESTRACJA =====

function RegisterScreen({ go }) {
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

// ===== APK =====

function APKScreen({ go }) {
  const [answers, setAnswers] = useState({});

  const questions = [
    { id: 1, type: "radio", q: "Czy wykonuje Pani/Pan zawód pielęgniarki/pielęgniarza?", opts: ["Tak", "Nie"] },
    { id: 2, type: "radio", q: "W jakiej formie prawnej wykonuje Pani/Pan zawód?", opts: ["Umowa o pracę (etat)", "Kontrakt / umowa zlecenie", "Własna działalność gospodarcza", "Kilka form jednocześnie"] },
    { id: 3, type: "radio", q: "Czy posiada Pani/Pan aktualne ubezpieczenie OC zawodowe?", opts: ["Tak, aktualne", "Tak, ale wygasło", "Nie, nigdy nie posiadałam/em"] },
    { id: 4, type: "checkbox", q: "Jakiej ochrony Pani/Pan oczekuje? (możliwy wybór kilku odpowiedzi)", opts: ["Ochrona przy standardowych czynnościach pielęgniarskich", "Ochrona przy zabiegach specjalistycznych", "Ochrona w miejscu zamieszkania pacjenta", "Pokrycie kosztów obrony prawnej"] },
    { id: 5, type: "radio", q: "Czy w ciągu ostatnich 5 lat złożono wobec Pani/Pana roszczenie z tytułu błędu medycznego?", opts: ["Nie", "Tak — zostało rozstrzygnięte", "Tak — jest w toku"] },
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

// ===== WNIOSEK GŁÓWNY =====

function FormScreen({ go }) {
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
                {[
                  { name: "Podstawowy", sum: "50 000 zł", price: "95 zł/rok", popular: false },
                  { name: "Rozszerzony", sum: "100 000 zł", price: "149 zł/rok", popular: true },
                ].map(p => (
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

// ===== OPCJONALNE =====

function ExtrasScreen({ go }) {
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

// ===== RODO =====

function RODOScreen({ go }) {
  const [consents, setConsents] = useState({});
  const [expanded, setExpanded] = useState(null);

  const items = [
    { key: "main", required: true, title: "Zgoda na przetwarzanie danych osobowych", short: "Wymagana do zawarcia umowy ubezpieczenia", full: "Wyrażam zgodę na przetwarzanie moich danych osobowych, w tym danych dotyczących stanu zdrowia, przez AgencjaXYZ Sp. z o.o. z siedzibą w Warszawie jako administratora danych, w celu zawarcia i wykonania umowy ubezpieczenia, oceny ryzyka ubezpieczeniowego oraz realizacji obowiązków prawnych. Dane będą przechowywane przez okres trwania umowy oraz 5 lat po jej wygaśnięciu, zgodnie z wymogami prawa ubezpieczeniowego." },
    { key: "marketing", required: false, title: "Zgoda na komunikację marketingową (e-mail)", short: "Opcjonalna — informacje o nowych produktach Izby", full: "Wyrażam zgodę na otrzymywanie informacji handlowych dotyczących produktów ubezpieczeniowych drogą elektroniczną (e-mail) od AgencjaXYZ Sp. z o.o. Zgoda jest dobrowolna i może być w każdym czasie wycofana bez wpływu na realizację umowy ubezpieczenia." },
    { key: "phone", required: false, title: "Zgoda na kontakt telefoniczny", short: "Opcjonalna — obsługa wniosku i oferty dodatkowe", full: "Wyrażam zgodę na kontakt telefoniczny przez przedstawicieli AgencjaXYZ Sp. z o.o. w celu obsługi wniosku ubezpieczeniowego oraz przedstawienia oferty produktów dodatkowych. Zgoda jest dobrowolna i może być wycofana w dowolnym momencie." },
  ];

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

// ===== POTWIERDZENIE =====

function ConfirmationScreen({ go }) {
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

// ===== PANEL PIELĘGNIARKI =====

function NurseDashboard() {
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
            {[["Potwierdzenie złożenia wniosku", "15.03.2024", true], ["Analiza Potrzeb Klienta (APK)", "15.03.2024", true], ["Polisa ubezpieczeniowa", "oczekuje na zatwierdzenie", false]].map(([name, date, avail]) => (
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

// ===== PANEL IZBY =====

function ChamberAdmin() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const apps = [
    { id: "WN/2024/001", name: "Anna Kowalska", pwz: "1234567", date: "15.03.2024", status: "submitted", extras: true },
    { id: "WN/2024/002", name: "Maria Nowak", pwz: "2345678", date: "14.03.2024", status: "review", extras: false },
    { id: "WN/2024/003", name: "Katarzyna Wiśniewska", pwz: "3456789", date: "13.03.2024", status: "approved", extras: true },
    { id: "WN/2024/004", name: "Joanna Wójcik", pwz: "4567890", date: "—", status: "draft", extras: false },
    { id: "WN/2024/005", name: "Małgorzata Kamińska", pwz: "5678901", date: "11.03.2024", status: "rejected", extras: false },
    { id: "WN/2024/006", name: "Beata Zielińska", pwz: "6789012", date: "10.03.2024", status: "approved", extras: true },
    { id: "WN/2024/007", name: "Agnieszka Lewandowska", pwz: "7890123", date: "09.03.2024", status: "submitted", extras: false },
  ];

  const counts = {
    all: apps.length,
    submitted: apps.filter(a => a.status === "submitted").length,
    review: apps.filter(a => a.status === "review").length,
    approved: apps.filter(a => a.status === "approved").length,
    rejected: apps.filter(a => a.status === "rejected").length,
  };

  const filtered = apps
    .filter(a => filter === "all" || a.status === filter)
    .filter(a => !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.pwz.includes(search));

  const filterLabels = { all: "Wszystkie", submitted: "Złożone", review: "Weryfikacja", approved: "Zatwierdzone", rejected: "Odrzucone" };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-52 min-h-screen bg-slate-900 flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-emerald-400 rounded-md flex items-center justify-center text-white font-bold text-xs">+</div>
            <div>
              <div className="text-white font-bold text-xs">OIPiP Warszawa</div>
              <div className="text-slate-500 text-xs">Panel Izby</div>
            </div>
          </div>
        </div>
        <nav className="p-3 flex-1">
          {[["📊", "Dashboard", true], ["📋", "Wnioski", false], ["👥", "Członkowie", false], ["⚙️", "Ustawienia", false]].map(([icon, label, active]) => (
            <div key={label} className={`flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer mb-1 text-sm ${active ? "bg-emerald-500 text-white font-medium" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}>
              <span>{icon}</span><span>{label}</span>
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-700 text-xs">
          <div className="text-slate-400">Konkurs aktywny</div>
          <div className="text-emerald-400 font-medium">do 31.05.2024</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <header className="bg-white border-b border-slate-100 px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="font-bold text-slate-800">Panel Izby</h1>
            <p className="text-xs text-slate-500">OIPiP Warszawa · Konkurs ubezpieczeniowy 2024</p>
          </div>
          <button className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">
            📥 Eksport CSV
          </button>
        </header>

        <div className="p-6 space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-5 gap-3">
            {[["847", "Wszystkich", "text-slate-800"], ["312", "Złożonych", "text-blue-600"], ["148", "Weryfikacja", "text-amber-600"], ["342", "Zatwierdzone", "text-emerald-600"], ["45", "Odrzucone", "text-red-500"]].map(([v, l, c]) => (
              <div key={l} className="bg-white rounded-xl border border-slate-100 p-4 text-center">
                <div style={{ fontFamily: "Georgia, serif" }} className={`text-2xl font-bold ${c}`}>{v}</div>
                <div className="text-xs text-slate-500 mt-0.5">{l}</div>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center gap-3 flex-wrap">
              <input
                placeholder="Szukaj po nazwisku lub PWZ..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="flex-1 min-w-48 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <div className="flex gap-1 flex-wrap">
                {Object.entries(filterLabels).map(([f, label]) => (
                  <button key={f} onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === f ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
                    {label} <span className="opacity-60 ml-1">{counts[f]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    {["Nr wniosku", "Pielęgniarka", "Nr PWZ", "Data złożenia", "Opcjonalne", "Status", ""].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(app => (
                    <tr key={app.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 text-xs font-mono text-slate-500">{app.id}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center text-xs font-bold text-emerald-600 flex-shrink-0">
                            {app.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <span className="text-sm font-medium text-slate-700 whitespace-nowrap">{app.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-mono text-slate-500">{app.pwz}</td>
                      <td className="px-4 py-3 text-sm text-slate-500 whitespace-nowrap">{app.date}</td>
                      <td className="px-4 py-3">
                        {app.extras
                          ? <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">Tak</span>
                          : <span className="text-xs text-slate-400">—</span>
                        }
                      </td>
                      <td className="px-4 py-3"><Badge status={app.status} /></td>
                      <td className="px-4 py-3">
                        <button className="text-xs text-emerald-600 hover:underline font-medium whitespace-nowrap">Podgląd →</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-10 text-slate-400 text-sm">Brak wniosków spełniających kryteria</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== PANEL AGENCJI =====

function AgencyPanel() {
  const chambers = [
    { name: "OIPiP Warszawa", members: 4200, submitted: 847, approved: 342, pct: 78, active: true },
    { name: "OIPiP Kraków", members: 3100, submitted: 612, approved: 280, pct: 65, active: true },
    { name: "OIPiP Wrocław", members: 2800, submitted: 420, approved: 380, pct: 45, active: false },
    { name: "OIPiP Poznań", members: 2200, submitted: 0, approved: 0, pct: 0, active: false },
  ];

  const stats = [
    { icon: "🏥", val: "4", label: "Aktywne izby", bg: "bg-slate-50", color: "text-slate-800" },
    { icon: "📋", val: "1 879", label: "Złożonych wniosków", bg: "bg-blue-50", color: "text-blue-600" },
    { icon: "✅", val: "1 002", label: "Zatwierdzonych", bg: "bg-emerald-50", color: "text-emerald-600" },
    { icon: "💵", val: "~312k zł", label: "Łączna składka", bg: "bg-amber-50", color: "text-amber-600" },
  ];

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
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">SA</div>
          </div>
        </header>

        <div className="p-6 space-y-5">
          {/* Agency stats */}
          <div className="grid grid-cols-4 gap-4">
            {stats.map(s => (
              <div key={s.label} className={`${s.bg} border border-slate-100 rounded-xl p-5`}>
                <div className="text-2xl mb-2">{s.icon}</div>
                <div style={{ fontFamily: "Georgia, serif" }} className={`text-2xl font-bold ${s.color}`}>{s.val}</div>
                <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Chambers table */}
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
                          <div className="bg-emerald-400 h-1.5 rounded-full transition-all" style={{ width: `${ch.pct}%` }} />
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
                { name: "OC Zawodowe — Podstawowy", price: "95 zł/rok", chambers: "4 izby", on: true },
                { name: "OC Zawodowe — Rozszerzony", price: "149 zł/rok", chambers: "4 izby", on: true },
                { name: "Ubezpieczenie od utraty dochodu", price: "od 36 zł/rok", chambers: "4 izby", on: true },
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

          {/* Recent audit log */}
          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <h2 className="font-semibold text-slate-800 text-sm mb-4">Ostatnie zdarzenia (Audit Log)</h2>
            <div className="space-y-2">
              {[
                ["14:32", "Nowy wniosek WN/2024/847 · Anna Kowalska · OIPiP Warszawa", "📋"],
                ["14:18", "Status zmieniony na 'Zatwierdzony' · WN/2024/003 · admin@oipip-warszawa.pl", "✅"],
                ["13:55", "Eksport CSV · 47 wniosków · OIPiP Kraków", "📥"],
                ["12:40", "Nowe konto pielęgniarki · PWZ 7890123 · OIPiP Warszawa", "👤"],
              ].map(([time, event, icon]) => (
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

// ===== PROTOTYPE NAVIGATOR =====

function ProtoNav({ screen, go }) {
  const [open, setOpen] = useState(true);

  const sections = [
    {
      role: "👩‍⚕️ Pielęgniarka",
      screens: [
        ["landing", "Landing — Izba"],
        ["login", "Logowanie"],
        ["register", "Rejestracja + weryfikacja PWZ"],
        ["apk", "↳ Krok 1: APK"],
        ["form", "↳ Krok 2: Wniosek"],
        ["extras", "↳ Krok 3: Utrata dochodu"],
        ["rodo", "↳ Krok 4: RODO"],
        ["confirmation", "↳ Potwierdzenie"],
        ["nurse-dashboard", "Status wniosku"],
      ],
    },
    { role: "🏥 Panel Izby", screens: [["chamber", "Dashboard + lista wniosków"]] },
    { role: "🏢 Panel Agencji", screens: [["agency", "Dashboard agencji"]] },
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

// ===== MAIN APP =====

export default function App() {
  const [screen, setScreen] = useState("landing");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch(e) {} };
  }, []);

  const go = s => setScreen(s);

  const render = () => {
    switch (screen) {
      case "landing":        return <LandingScreen go={go} />;
      case "login":          return <LoginScreen go={go} />;
      case "register":       return <RegisterScreen go={go} />;
      case "apk":            return <APKScreen go={go} />;
      case "form":           return <FormScreen go={go} />;
      case "extras":         return <ExtrasScreen go={go} />;
      case "rodo":           return <RODOScreen go={go} />;
      case "confirmation":   return <ConfirmationScreen go={go} />;
      case "nurse-dashboard":return <NurseDashboard go={go} />;
      case "chamber":        return <ChamberAdmin />;
      case "agency":         return <AgencyPanel />;
      default:               return <LandingScreen go={go} />;
    }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {render()}
      <ProtoNav screen={screen} go={go} />
    </div>
  );
}
