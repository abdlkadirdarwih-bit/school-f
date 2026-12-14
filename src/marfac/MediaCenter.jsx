import { useEffect, useMemo, useRef, useState } from "react";

/* ---------------- Data (replace with your API) ---------------- */
const ITEMS = [
  { id: 1, type: "News", title: "Marafiq completes maintenance of key water pipeline in Muscat", date: "2026-03-05", img: "https://picsum.photos/seed/m1/800/500" },
  { id: 2, type: "Gallery", title: "Marafiq Successfully Concludes Duqm Economic Forum 2025", date: "2026-03-05", img: "https://picsum.photos/seed/m2/800/500" },
  { id: 3, type: "Announcements", title: "Marafiq Supports National Forum on Child Development and Inclusion", date: "2026-03-05", img: "https://picsum.photos/seed/m3/800/500" },
  { id: 4, type: "Videos", title: "Inside the control room: how Marafiq monitors utilities 24/7", date: "2026-03-03", img: "https://picsum.photos/seed/m4/800/500" },
  { id: 5, type: "News", title: "New desalination capacity added to support industrial growth", date: "2026-03-02", img: "https://picsum.photos/seed/m5/800/500" },
  { id: 6, type: "Gallery", title: "Highlights from the annual health and safety day", date: "2026-02-28", img: "https://picsum.photos/seed/m6/800/500" },
  { id: 7, type: "Announcements", title: "Scheduled maintenance notice for district cooling services", date: "2026-02-27", img: "https://picsum.photos/seed/m7/800/500" },
  { id: 8, type: "Videos", title: "Marafiq sustainability journey: reducing our footprint", date: "2026-02-25", img: "https://picsum.photos/seed/m8/800/500" },
  { id: 9, type: "News", title: "Marafiq signs agreement to expand wastewater treatment", date: "2026-02-24", img: "https://picsum.photos/seed/m9/800/500" },
  { id: 10, type: "Gallery", title: "Site visit by partners to the Sohar utilities complex", date: "2026-02-20", img: "https://picsum.photos/seed/m10/800/500" },
  { id: 11, type: "Announcements", title: "Customer portal upgrade now live", date: "2026-02-18", img: "https://picsum.photos/seed/m11/800/500" },
  { id: 12, type: "Videos", title: "Meet the engineers behind our power generation", date: "2026-02-15", img: "https://picsum.photos/seed/m12/800/500" },
];

const PAGE_SIZE = 9;
const CATEGORIES = ["All", "News", "Videos", "Announcements", "Gallery"];

const BADGE = {
  News: "bg-teal-800 text-white",
  Gallery: "bg-amber-400 text-white",
  Announcements: "bg-blue-600 text-white",
  Videos: "bg-purple-600 text-white",
};

/* ---------------- Icons (inline SVG, no dependency) ---------------- */
const Svg = ({ children, className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    {children}
  </svg>
);
const IconAll = (p) => (
  <Svg {...p}><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></Svg>
);
const IconNews = (p) => (
  <Svg {...p}><path d="M4 4h13a1 1 0 0 1 1 1v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2V4z" /><path d="M18 8h2v11a2 2 0 0 1-2 2" /><path d="M8 8h6M8 12h6M8 16h6" /></Svg>
);
const IconVideo = (p) => (
  <Svg {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M10 9l5 3-5 3V9z" /></Svg>
);
const IconAnnounce = (p) => (
  <Svg {...p}><path d="M3 11v2a1 1 0 0 0 1 1h3l8 4V6L7 10H4a1 1 0 0 0-1 1z" /><path d="M18 9a4 4 0 0 1 0 6" /><path d="M7 14l1 5h3l-1-4.5" /></Svg>
);
const IconGallery = (p) => (
  <Svg {...p}><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="1.8" /><path d="M21 15l-5-5L5 21" /></Svg>
);
const IconChevronDown = (p) => (
  <Svg {...p}><path d="M6 9l6 6 6-6" /></Svg>
);
const IconChevronRight = (p) => (
  <Svg {...p}><path d="M9 6l6 6-6 6" /></Svg>
);
const IconCalendar = (p) => (
  <Svg {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></Svg>
);
const IconGrid = (p) => (
  <Svg {...p}><rect x="3" y="3" width="8" height="8" rx="1.5" fill="currentColor" /><rect x="13" y="3" width="8" height="8" rx="1.5" fill="currentColor" /><rect x="3" y="13" width="8" height="8" rx="1.5" fill="currentColor" /><rect x="13" y="13" width="8" height="8" rx="1.5" fill="currentColor" /></Svg>
);
const IconList = (p) => (
  <Svg {...p}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></Svg>
);

const TAB_ICON = {
  All: IconAll, News: IconNews, Videos: IconVideo,
  Announcements: IconAnnounce, Gallery: IconGallery,
};

const formatDate = (iso) =>
  new Date(iso + "T00:00:00")
    .toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
    .replace(",", "");

/* ---------------- Reusable dropdown ---------------- */
function Dropdown({ value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-5 py-3 text-[15px] font-medium text-gray-800 shadow-sm hover:border-amber-400 transition"
      >
        {value}
        <IconChevronDown className="w-5 h-5 text-amber-500" />
      </button>

      {open && (
        <ul className="absolute right-0 z-20 mt-2 min-w-full rounded-xl border border-gray-100 bg-white py-1 shadow-lg">
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                onClick={() => { onChange(opt); setOpen(false); }}
                className={`block w-full whitespace-nowrap px-5 py-2 text-left text-[15px] hover:bg-amber-50 ${
                  opt === value ? "font-semibold text-amber-600" : "text-gray-700"
                }`}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------------- Card ---------------- */
function Card({ item, list }) {
  return (
    <article
      className={`overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)] ${
        list ? "flex" : ""
      }`}
    >
      <div className={`relative ${list ? "w-72 shrink-0" : ""}`}>
        <img
          src={item.img}
          alt={item.title}
          className={`w-full object-cover ${list ? "h-full" : "aspect-[16/10]"}`}
        />
        <span className={`absolute left-4 top-4 rounded-full px-4 py-1 text-sm font-bold ${BADGE[item.type]}`}>
          {item.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <h3 className="text-xl font-bold leading-snug text-gray-900">{item.title}</h3>
        <div className="mt-6 flex items-center justify-between text-gray-500">
          <span className="flex items-center gap-2 text-[15px]">
            <IconCalendar className="w-5 h-5" />
            {formatDate(item.date)}
          </span>
          <button
            type="button"
            aria-label="Open"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-500 hover:bg-amber-400 hover:text-white transition"
          >
            <IconChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Page ---------------- */
export default function MediaCenter() {
  const [category, setCategory] = useState("All"); // shared by tabs + dropdown
  const [sort, setSort] = useState("Latest");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const list = ITEMS.filter((i) => category === "All" || i.type === category);
    return [...list].sort((a, b) =>
      sort === "Latest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
    );
  }, [category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const changeCategory = (c) => { setCategory(c); setPage(1); };

  return (
    <section className="min-h-screen bg-white">
      <div className="mx-auto max-w-[1500px] px-6 py-10 lg:px-[120px]">
        <p className="text-xl text-gray-600">
          Stay updated with the latest news, stories, videos and highlights from Marafiq.
        </p>

        {/* Tabs */}
        <nav className="mt-14 flex flex-wrap gap-x-12 border-b border-gray-200">
          {CATEGORIES.map((c) => {
            const Icon = TAB_ICON[c];
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => changeCategory(c)}
                className={`-mb-px flex items-center gap-2.5 border-b-2 pb-4 text-lg font-semibold transition ${
                  active
                    ? c === "All"
                      ? "border-amber-500 text-amber-500"
                      : "border-sky-900 text-sky-900"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                <Icon className={`w-6 h-6 ${active || c !== "All" ? "" : ""}`} />
                {c}
              </button>
            );
          })}
        </nav>

        {/* Toolbar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <p className="text-lg text-gray-500">
            Showing {filtered.length === 0 ? 0 : start + 1} - {start + visible.length} of{" "}
            {filtered.length} results
          </p>

          <div className="flex items-center gap-4">
            <Dropdown
              value={category === "All" ? "All Categories" : category}
              options={["All Categories", "News", "Videos", "Announcements", "Gallery"]}
              onChange={(v) => changeCategory(v === "All Categories" ? "All" : v)}
            />
            <Dropdown value={sort} options={["Latest", "Oldest"]} onChange={(v) => { setSort(v); setPage(1); }} />

            <div className="flex rounded-xl border border-gray-200 bg-white p-1.5 shadow-sm">
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setView("grid")}
                className={`rounded-lg p-2 ${view === "grid" ? "text-amber-500" : "text-gray-300"}`}
              >
                <IconGrid className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="List view"
                onClick={() => setView("list")}
                className={`rounded-lg p-2 ${view === "list" ? "text-amber-500" : "text-gray-300"}`}
              >
                <IconList className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div
          className={`mt-10 ${
            view === "grid" ? "grid gap-8 md:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-6"
          }`}
        >
          {visible.map((item) => (
            <Card key={item.id} item={item} list={view === "list"} />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-16 text-center text-gray-500">No results found.</p>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={`h-10 w-10 rounded-lg border text-sm font-semibold transition ${
                  n === page
                    ? "border-amber-500 bg-amber-500 text-white"
                    : "border-gray-200 text-gray-600 hover:border-amber-400"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}