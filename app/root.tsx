import { useEffect, useRef, useState } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "./app.css";

export function links() {
  return [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@400..900&display=swap" },
  ];
}

/* Общая панель под шапкой */
function MegaPanel({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div
      className={[
        "fixed z-50 left-0 right-0 top-16",
        "px-[clamp(8px,3vw,28px)]",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        "transition-opacity duration-150",
      ].join(" ")}
      aria-hidden={!open}
    >
      <div className="bg-[#FAF5EB] border border-black/30 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-8 py-8">
          {children}
        </div>
      </div>
    </div>
  );
}

function Col({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-semibold uppercase tracking-wide mb-3">{title}</h3>
      <ul className="space-y-2 text-[#2e3850]">
        {items.map((t) => (
          <li key={t}><a className="hover:text-black" href="#">{t}</a></li>
        ))}
      </ul>
    </div>
  );
}

function Header() {
  const [openMees, setOpenMees] = useState(false);
  const [openNaiste, setOpenNaiste] = useState(false);
  const meesRef = useRef<HTMLDivElement>(null);
  const naisteRef = useRef<HTMLDivElement>(null);

  // Esc закрывает оба
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenMees(false); setOpenNaiste(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openOnly = (which: "mees" | "naiste") => {
    setOpenMees(which === "mees");
    setOpenNaiste(which === "naiste");
  };

  return (
    <header className="relative bg-[#FAF5EB] border-b border-black/20">
      <div className="h-16 w-full pr-4 grid grid-cols-3 items-center">
        {/* логотип слева 20px */}
        <a className="justify-self-start pl-5 font-serif text-2xl tracking-[0.18em]">FashionHub</a>

        {/* центр навигация (Cinzel, 24px, 40px межд.) */}
        <nav className="justify-self-center flex items-center gap-10 text-2xl uppercase tracking-[0.2em] font-serif">
          {/* MEES */}
          <div
            ref={meesRef}
            className="relative"
            onMouseEnter={() => openOnly("mees")}
            onMouseLeave={() => setOpenMees(false)}
            onFocus={() => openOnly("mees")}
            onBlur={(e) => { if (!meesRef.current?.contains(e.relatedTarget as Node)) setOpenMees(false); }}
          >
            <button className="outline-none" aria-haspopup="true" aria-expanded={openMees}>Mees</button>
          </div>

          {/* NAISTE */}
          <div
            ref={naisteRef}
            className="relative"
            onMouseEnter={() => openOnly("naiste")}
            onMouseLeave={() => setOpenNaiste(false)}
            onFocus={() => openOnly("naiste")}
            onBlur={(e) => { if (!naisteRef.current?.contains(e.relatedTarget as Node)) setOpenNaiste(false); }}
          >
            <button className="outline-none" aria-haspopup="true" aria-expanded={openNaiste}>Naiste</button>
          </div>
        </nav>

        {/* справа: иконки + LOGIN (как было) */}
        <div className="justify-self-end flex items-center gap-2">
          <button className="ml-1 px-3 py-1 rounded-full border text-sm border-[#27190C] text-[#27190C]">LOGIN</button>
        </div>
      </div>

      {/* ПАНЕЛЬ: MEES */}
      <MegaPanel open={openMees}>
        <Col title="Riided" items={[
          "HITT","HOT DROP","POPULAARNE","Warm n Soft","Ülerõivad, mantlid",
          "Dressipluusid","Teksapüksid","T-särgid, topid","Püksid","Kleidid",
          "Sviitrid","Särgid, pluusid","Seelikud","Sörtssid, bermudad","Basic",
          "Komplektid","Müügile tulemas",
        ]}/>
        <Col title="Jalatsid" items={[
          "Vaata kõiki","Tennised","Jalatsid, Espadrillid","Snow boots","Sussid","Spordijalatsid",
        ]}/>
        <Col title="Aksessuaarid" items={[
          "Vaata kõiki","Kotid, seljakotid","Homewear","Sokid, sukad",
          "Pidžaamad, sussid","Talvised aksessuaarid","Pesu","Mütsid",
          "Sallid","Kindad","Vööd","Rahakotid","Suvised aksessuaarid","Ehted","Muu","Basic","Ujumisriided",
        ]}/>
        <Col title="Litsents" items={[
          "Vaata kõiki","League of Legends","Music","Gamer","Cartoons","Disney","Hello Kitty",
        ]}/>
      </MegaPanel>

      {/* ПАНЕЛЬ: NAISTE (женское) — можно настроить под себя */}
      <MegaPanel open={openNaiste}>
        <Col title="Riided" items={[
          "Uued","Kleitid","Pluusid","Sviitrid","Püksid","T-särgid, topid",
          "Jakid & Mantlid","Komplektid","Seelikud","Sport","Basic",
        ]}/>
        <Col title="Jalatsid" items={[
          "Kõik jalatsid","Ketsid","Kontsakingad","Saapad","Ballerinad","Sandaalid",
        ]}/>
        <Col title="Aksessuaarid" items={[
          "Kõik aksessuaarid","Kotid","Ehted","Peakatteid","Vööd","Sokid & Sukad","Ujumisriided",
        ]}/>
        <Col title="Brändid/Litsents" items={[
          "Disney","Barbie","Hello Kitty","Anime","TV & Movies","Music",
        ]}/>
      </MegaPanel>
    </header>
  );
}

export function Layout() {
  return (
    <html lang="en">
      <head><Meta /><Links /></head>
      <body>
        <Header />
        <Outlet />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() { return <Outlet />; }
