import { useEffect, useRef, useState } from "react";
import { Home, PhoneCall, Globe, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Complaints", href: "#complaints" },
  { label: "Inquiry", href: "#inquiry" },
  { label: "Media Center", href: "#media" },
  { label: "FAQ's", href: "#faqs" },
  { label: "My Dashboard", href: "#dashboard" },
];

/* ---------- Small building blocks ---------- */

function NavLink({ link, active, onSelect, block = false }) {
  return (
    <a
      href={link.href}
      onClick={() => onSelect(link.label)}
      aria-current={active ? "page" : undefined}
      className={[
        "rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-200",
        "hover:bg-sky-500/60 hover:text-white",
        active ? "bg-amber-400/20 text-amber-400" : "text-white",
        block ? "block" : "",
      ].join(" ")}
    >
      {link.label}
    </a>
  );
}

function HomeButton({ active, onSelect, className = "" }) {
  return (
    <a
      href="#home"
      aria-label="Home"
      onClick={() => onSelect("home")}
      className={`rounded-full p-2 text-amber-400 transition-colors hover:bg-sky-500/60 ${
        active ? "bg-amber-400/20" : ""
      } ${className}`}
    >
      <Home className="h-5 w-5" fill="currentColor" />
    </a>
  );
}

function Actions({ lang, onToggleLang }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <button type="button" aria-label="Call us" className="text-amber-400 transition-colors hover:text-amber-300">
        <PhoneCall className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      <span className="h-6 w-px bg-white/30" aria-hidden="true" />

      <button
        type="button"
        onClick={onToggleLang}
        className="flex items-center gap-1.5 text-white transition-colors hover:text-amber-300 sm:gap-2"
      >
        <Globe className="h-5 w-5 text-amber-400 sm:h-6 sm:w-6" />
        <span className="text-[15px] font-semibold">{lang}</span>
      </button>

      <a
        href="#login"
        className="rounded-full bg-amber-400 px-5 py-2 text-[15px] font-semibold text-white underline underline-offset-2 transition-colors hover:bg-amber-500 sm:px-6 sm:py-2.5"
      >
        Login
      </a>
    </div>
  );
}

/* ---------- Navbar ---------- */

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("Ar");
  const wrapRef = useRef(null);

  const toggleLang = () => setLang((l) => (l === "Ar" ? "En" : "Ar"));
  const select = (name) => {
    setActive(name);
    setOpen(false);
  };

  // close mobile menu on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => wrapRef.current && !wrapRef.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-[1800px] items-center justify-between px-5 py-6 sm:px-8 lg:px-[105px] lg:py-8">
        {/* Logo — swap src for your real logo file */}
        <a href="/" className="shrink-0">
          <img src="/logo.svg" alt="Marafiq" className="h-10 w-auto sm:h-12 lg:h-14" />
        </a>

        {/* ===== Desktop capsule ===== */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-3 rounded-full border border-white/25 bg-sky-950/40 py-1.5 pl-4 pr-1.5 backdrop-blur-md lg:flex"
        >
          <HomeButton active={active === "home"} onSelect={select} />

          <ul className="flex items-center">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <NavLink link={l} active={active === l.label} onSelect={select} />
              </li>
            ))}
          </ul>

          <div className="ml-16 xl:ml-24">
            <Actions lang={lang} onToggleLang={toggleLang} />
          </div>
        </nav>

        {/* ===== Mobile / tablet ===== */}
        <div ref={wrapRef} className="relative lg:hidden">
          <div className="flex items-center gap-3 rounded-full border border-white/25 bg-sky-950/40 py-1.5 pl-4 pr-3 backdrop-blur-md">
            <Actions lang={lang} onToggleLang={toggleLang} />
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="ml-1 text-white transition-colors hover:text-amber-300"
            >
              {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>

          {/* Dropdown panel */}
          <div
            className={`absolute right-0 top-full mt-3 w-[min(18rem,calc(100vw-2.5rem))] origin-top-right rounded-3xl bg-[#0a3552] p-4 shadow-2xl transition duration-200 ${
              open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
            }`}
          >
            <div className="flex justify-center pb-2">
              <HomeButton active={active === "home"} onSelect={select} />
            </div>
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <NavLink link={l} active={active === l.label} onSelect={select} block />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}