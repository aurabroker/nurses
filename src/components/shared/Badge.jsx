export default function Badge({ status }) {
  const map = {
    draft:     ["Szkic",       "bg-slate-100 text-slate-600"],
    submitted: ["Złożony",     "bg-blue-100 text-blue-700"],
    review:    ["Weryfikacja", "bg-amber-100 text-amber-700"],
    approved:  ["Zatwierdzony","bg-emerald-100 text-emerald-700"],
    rejected:  ["Odrzucony",   "bg-red-100 text-red-600"],
  };
  const [label, cls] = map[status] || map.draft;
  return <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${cls}`}>{label}</span>;
}
