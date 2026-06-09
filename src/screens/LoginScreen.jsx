export default function LoginScreen({ go }) {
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
