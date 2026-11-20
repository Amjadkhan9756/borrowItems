import { Link, useSearchParams } from "react-router-dom";

const categories = ["All", "Tools", "Outdoor", "Games", "Updates", "Music"];

export default function NewNavbar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "All";
  const search = searchParams.get("search") ?? "";

  const setParam = (name: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "All") next.delete(name);
    else next.set(name, value);
    setSearchParams(next);
  };

  return (
    <nav className="relative z-40 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3 sm:px-6">
      <div className="mx-auto max-w-[1440px]">
        {/* <div className="relative">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(event) => setParam("search", event.target.value)}
            placeholder="Search items in your circle"
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-[#172033] shadow-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-700/10"
          />
        </div> */}

        <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-0.5">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <Link
                key={category}
                to={category === "All" ? "/" : `/?category=${encodeURIComponent(category)}`}
                onClick={() => setParam("category", category)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#172033] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#172033]"
                }`}
              >
                {category}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}