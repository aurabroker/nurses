# Stack i założenia projektu

Dokument opisuje stack technologiczny, architekturę, konwencje i założenia
projektu `nurses` w taki sposób, by można je było **przenieść i wykorzystać
jako bazę (blueprint) w innym projekcie**. Czytaj go jak „przepis" na nowy
prototyp tego samego typu — nie jak dokumentację konkretnej domeny ubezpieczeń.

> **Czym jest ten projekt w jednym zdaniu:** klikalny prototyp UI (front-end
> only, bez backendu) wielorolowej aplikacji webowej — tu: grupowe
> ubezpieczenie OC pielęgniarek negocjowane przez izbę, ale wzorzec jest
> domenowo neutralny.

---

## 1. Stack technologiczny

| Warstwa | Technologia | Wersja | Uwagi |
|---|---|---|---|
| Język | JavaScript (ESM) + JSX | — | `"type": "module"`, **brak TypeScript** |
| Biblioteka UI | React | `^19.2` | Tylko `useState`/`useEffect`, brak routera i bibliotek stanu |
| Bundler / dev server | Vite | `^8.0` | HMR, `@vitejs/plugin-react` (Oxc) |
| Style | Tailwind CSS | przez **CDN** | `<script src="https://cdn.tailwindcss.com">` w `index.html` |
| Typografia | DM Sans (Google Fonts) + Georgia (serif) | — | DM Sans jako font UI, Georgia do nagłówków/liczb |
| Lint | ESLint (flat config) | `^10` | `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |
| Ikony / emoji | Emoji inline + `public/*.svg` | — | brak biblioteki ikon |
| Backend / DB / API | **brak** | — | wszystkie dane są zamockowane w komponentach |

### Skrypty (`package.json`)
```bash
npm run dev      # serwer deweloperski (Vite + HMR)
npm run build    # build produkcyjny do dist/
npm run preview  # podgląd buildu
npm run lint     # ESLint
```

### Świadome decyzje („czego tu NIE ma")
- **Brak TypeScript** — szybkość prototypowania ponad bezpieczeństwo typów.
- **Brak react-router** — nawigacja to `useState` z nazwą ekranu + `switch`.
- **Brak Redux / Zustand / Context** — stan lokalny w komponentach.
- **Brak fetch/API/bazy** — dane to stałe tablice/obiekty w plikach ekranów.
- **Brak testów** — to prototyp wizualny.
- **Tailwind z CDN, nie z buildu** — zero konfiguracji PostCSS/`tailwind.config`.
  Wygodne w prototypie, ale **do produkcji wymaga migracji** (patrz §7).

---

## 2. Architektura i struktura katalogów

```
.
├── index.html                       # punkt wejścia HTML, ładuje Tailwind CDN i fonty
├── vite.config.js                   # minimalna konfiguracja Vite + plugin React
├── eslint.config.js                 # flat config ESLint
├── nursing-insurance-prototype.jsx  # ORYGINAŁ: monolit (1 plik) — przed refaktorem
└── src/
    ├── main.jsx                     # bootstrap: createRoot + <StrictMode>
    ├── App.jsx                      # router-przez-switch, trzyma aktywny ekran
    ├── index.css / App.css          # globalne style (minimalne, reszta = Tailwind)
    ├── assets/                      # obrazy importowane przez bundler (hero.png itd.)
    ├── components/
    │   ├── ProtoNav.jsx             # pływający panel nawigacji prototypu (dev-only)
    │   └── shared/                  # atomowe, bezstanowe komponenty UI
    │       ├── Badge.jsx            # status pill (mapa status → etykieta+klasy)
    │       ├── Field.jsx            # pole formularza (label + input)
    │       ├── Section.jsx          # numerowana sekcja formularza
    │       └── Stepper.jsx          # wskaźnik kroków kreatora
    └── screens/                     # pełnoekranowe widoki (jeden plik = jeden ekran)
        ├── LandingScreen.jsx
        ├── LoginScreen.jsx / RegisterScreen.jsx
        ├── APKScreen / FormScreen / ExtrasScreen / RODOScreen   # kreator 4-krokowy
        ├── ConfirmationScreen.jsx
        ├── NurseDashboard.jsx       # panel użytkownika (rola 1)
        ├── ChamberAdmin.jsx         # panel administratora (rola 2)
        └── AgencyPanel.jsx          # panel super-admina (rola 3)
```

### Kluczowy wzorzec nawigacji
`App.jsx` jest „routerem": trzyma `useState("landing")` i renderuje ekran przez
`switch`. Każdy ekran dostaje funkcję `go(screenId)` jako props i wywołuje ją
w `onClick`, np. `go("register")`. Brak URL-i, historii przeglądarki, deep
linków — celowo, bo to prototyp.

```jsx
const [screen, setScreen] = useState("landing");
const go = s => setScreen(s);
// ...
switch (screen) {
  case "landing": return <LandingScreen go={go} />;
  // ...
}
```

`ProtoNav` to **pływający panel deweloperski** (prawy dolny róg) pozwalający
skakać między ekranami i rolami bez przechodzenia całego flow. Pogrupowany po
rolach. **W produkcji do usunięcia.**

---

## 3. Model ról i ekranów (wzorzec wielorolowy)

Aplikacja zakłada **trzy role** o rosnących uprawnieniach — to przenośny wzorzec:

| Rola | Ekran(y) | Odpowiednik ogólny |
|---|---|---|
| Użytkownik końcowy | Landing → Rejestracja → Kreator → Dashboard | klient / member |
| Administrator lokalny | `ChamberAdmin` (lista + filtry + statystyki) | operator / org-admin |
| Super-admin | `AgencyPanel` (wiele organizacji + audit log + produkty) | platform-admin |

### Flow użytkownika (kreator 4-krokowy)
`Landing → Login/Register (weryfikacja tożsamości) → APK (krok 1) → Wniosek
(krok 2) → Opcje dodatkowe (krok 3) → Zgody/RODO (krok 4) → Potwierdzenie →
Dashboard statusu`.

Komponent `Stepper` definiuje kroki: `["APK", "Wniosek", "Opcjonalne", "RODO",
"Gotowe"]`. Przy reużyciu **to jest miejsce do zmiany etykiet kroków**.

### Maszyna statusów (przenośna)
`Badge.jsx` definiuje cykl życia wniosku — wzorzec do zaadaptowania:
`draft → submitted → review → approved | rejected`.

---

## 4. Konwencje kodu (trzymaj się ich przy rozbudowie)

- **Jeden ekran = jeden plik** w `src/screens/`, `export default function NazwaScreen({ go })`.
- **Komponenty współdzielone** trafiają do `src/components/shared/`, są
  **bezstanowe i sterowane propsami** (`Badge`, `Field`, `Section`, `Stepper`).
- **Dane mockowe** deklarowane jako stałe na górze pliku ekranu (tablice
  obiektów), poza komponentem jeśli statyczne (np. `chambers`, `apps`).
- **Stan lokalny** przez `useState`; symulacja asynchroniczności przez
  `setTimeout` (np. `RegisterScreen.verify()` udaje wywołanie API ~1,6 s).
- **Styl wyłącznie klasami Tailwind** w `className`; wyjątkowo `style={{}}` dla
  gradientów i fontów (`fontFamily: "Georgia, serif"`).
- **Język UI: polski** (`<html lang="pl">`), formatowanie liczb
  `toLocaleString("pl-PL")`.
- **Komentarze sekcyjne** w JSX: `{/* Header */}`, `{/* Hero */}` itd.

---

## 5. System projektowy (design system)

Spójny język wizualny — przenieś go jako pierwszy, daje natychmiastową spójność:

- **Kolor wiodący (akcja/sukces):** `emerald` (500/400/600). Przyciski CTA,
  zaznaczenia, statusy pozytywne.
- **Kolor super-admina:** `blue` (600) — odróżnia `AgencyPanel` od paneli emerald.
- **Tło / neutralne:** `slate` (50 tło, 100/200 obramowania, 500/700/800 tekst).
- **Granatowy gradient** dla sekcji „hero"/eksponowanych:
  `linear-gradient(135deg, #0D2137 0%, #1B3A6B 100%)`.
- **Statusy semantyczne:** blue=złożony, amber=weryfikacja, emerald=zatwierdzony,
  red=odrzucony, slate=szkic (patrz `Badge.jsx`).
- **Promienie:** `rounded-xl` / `rounded-2xl` (karty), `rounded-full` (pille/awatary).
- **Typografia:** DM Sans (UI), Georgia serif dla nagłówków i dużych liczb
  (ceny, statystyki) — celowy „papierowy/oficjalny" akcent.
- **Karty:** `bg-white rounded-2xl border border-slate-100` + delikatny `shadow-sm`.

---

## 6. Jak wykorzystać ten projekt jako bazę nowego projektu

Dwie ścieżki — wybierz zależnie od tego, jak bliski jest nowy projekt.

### Ścieżka A — szybki prototyp w tej samej konwencji
1. Skopiuj: `package.json`, `vite.config.js`, `eslint.config.js`, `index.html`,
   `src/main.jsx`, `src/index.css`, `src/App.css` oraz cały
   `src/components/shared/`.
2. W `index.html` zmień `<title>`, `<meta description>`, `lang` i ewentualnie font.
3. Wyczyść `src/App.jsx` do jednego ekranu startowego i dodawaj kolejne ekrany
   do `switch`-a oraz do `ProtoNav`.
4. Zachowaj komponenty `shared/` — są domenowo neutralne; dostosuj tylko mapę
   statusów w `Badge.jsx` i kroki w `Stepper.jsx`.
5. Trzymaj się konwencji z §4 (mocki na górze pliku, `go` jako props nawigacji).

### Ścieżka B — produkcyjny fundament
Zacznij od ścieżki A, potem zaadresuj punkty z §7 (TypeScript, react-router,
Tailwind z buildu, realny backend/API, auth, testy).

### Co jest **reużywalne 1:1** (domenowo neutralne)
- Cały toolchain (Vite + ESLint + React) i konwencje plików.
- `components/shared/*` (po drobnej parametryzacji).
- Wzorzec nawigacji `go`/`switch` + `ProtoNav`.
- Design system z §5.
- Wzorzec wielorolowy (user / admin / super-admin) i maszyna statusów.

### Co jest **specyficzne dla domeny** (do wymiany)
- Treści i dane mockowe (PWZ, składki, izby, OC, APK, RODO).
- Etykiety kroków kreatora i pytania `APKScreen`.
- Branding (OIPiP, kolory akcentów można zostawić lub zmienić).

---

## 7. Dług techniczny / przed wdrożeniem produkcyjnym

Lista rzeczy, które w prototypie są celowo uproszczone:

1. **Tailwind z CDN → build.** Zainstaluj `tailwindcss` + `postcss`
   + `autoprefixer`, dodaj `tailwind.config.js` i dyrektywy `@tailwind`
   w CSS; usuń `<script src="cdn.tailwindcss.com">`. CDN nie nadaje się na prod
   (rozmiar, brak purge, ostrzeżenie w konsoli).
2. **Nawigacja → react-router** (URL-e, historia, deep-linki, ochrona tras per
   rola) zamiast `switch`-a.
3. **Backend / API.** Mocki (`apps`, `chambers`, `docs`…) zastąpić realnymi
   zapytaniami; `setTimeout` zastąpić prawdziwym `fetch`/SDK.
4. **Uwierzytelnianie i autoryzacja.** Login/Register są fasadą — wymagają
   realnego auth, sesji i RBAC dla trzech ról.
5. **Dane wrażliwe.** Deklaracje typu „PESEL jako hash" to dziś tylko UI — musi
   powstać realna, zgodna z RODO obsługa po stronie serwera.
6. **TypeScript** — dla bezpieczeństwa typów przy rozroście (szablon Vite TS).
7. **Testy** (np. Vitest + Testing Library) — brak jakichkolwiek.
8. **`ProtoNav`** — usunąć lub schować za flagą deweloperską.
9. **Monolit `nursing-insurance-prototype.jsx`** — to historyczny artefakt
   sprzed refaktoru do `src/`. Źródłem prawdy jest `src/`; plik można usunąć
   przy adaptacji.

---

## 8. Szybki start

```bash
npm install
npm run dev      # http://localhost:5173
```

Po uruchomieniu użyj pływającego panelu **„⚡ Prototype Nav"** (prawy dolny róg),
aby przełączać się między ekranami i rolami.
