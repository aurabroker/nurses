import { useState } from "react";
import Badge from "../components/shared/Badge";

const apps = [
  { id: "WN/2024/001", name: "Anna Kowalska",         pwz: "1234567", date: "15.03.2024", status: "submitted", extras: true  },
  { id: "WN/2024/002", name: "Maria Nowak",            pwz: "2345678", date: "14.03.2024", status: "review",    extras: false },
  { id: "WN/2024/003", name: "Katarzyna Wiśniewska",   pwz: "3456789", date: "13.03.2024", status: "approved",  extras: true  },
  { id: "WN/2024/004", name: "Joanna Wójcik",          pwz: "4567890", date: "—",          status: "draft",     extras: false },
  { id: "WN/2024/005", name: "Małgorzata Kamińska",    pwz: "5678901", date: "11.03.2024", status: "rejected",  extras: false },
  { id: "WN/2024/006", name: "Beata Zielińska",        pwz: "6789012", date: "10.03.2024", status: "approved",  extras: true  },
  { id: "WN/2024/007", name: "Agnieszka Lewandowska",  pwz: "7890123", date: "09.03.2024", status: "submitted", extras: false },
];

const filterLabels = { all: "Wszystkie", submitted: "Złożone", review: "Weryfikacja", approved: "Zatwierdzone", rejected: "Odrzucone" };

export default function ChamberAdmin() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const counts = {
    all:       apps.length,
    submitted: apps.filter(a => a.status === "submitted").length,
    review:    apps.filter(a => a.status === "review").length,
    approved:  apps.filter(a => a.status === "approved").length,
    rejected:  apps.filter(a => a.status === "rejected").length,
  };

  const filtered = apps
    .filter(a => filter === "all" || a.status === filter)
    .filter(a => !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.pwz.includes(search));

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
