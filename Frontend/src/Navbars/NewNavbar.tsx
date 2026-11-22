import { Link, useSearchParams } from "react-router-dom";

const categories = [
  { name: "All", count: 8 },
  { name: "Tools", count: 3 },
  { name: "Outdoor", count: 2 },
  { name: "Games", count: 1 },
  { name: "Updates", count: 0 },
  { name: "Music", count: 2 },
];

export default function NewNavbar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "All";

  const setParam = (name: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "All") next.delete(name);
    else next.set(name, value);
    setSearchParams(next);
  };

  return (
    <nav className="relative z-40 border-b border-slate-200 bg-white px-8">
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

        <div className="flex h-[44px] items-end gap-1 overflow-x-auto">
          {categories.map((category) => {
            const isActive = activeCategory === category.name;
            return (
              <Link
                key={category.name}
                to={category.name === "All" ? "/" : `/?category=${encodeURIComponent(category.name)}`}
                onClick={() => setParam("category", category.name)}
                className={`relative shrink-0 px-3 pb-3 pt-2 text-[12px] font-medium transition-colors ${
                  isActive
                    ? "border-b-2 border-[#007F73] text-[#1d2433]"
                    : "text-slate-500 hover:text-[#172033]"
                }`}
              >
                {category.name} <span className={isActive ? "text-slate-400" : "text-slate-400"}>{category.count}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}