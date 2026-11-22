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
    <nav className="border-b border-slate-200 bg-white px-4 sm:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex h-[44px] items-end gap-1 overflow-x-auto">
          {categories.map((category) => {
            const isActive = activeCategory === category.name;
            return (
              <Link
                key={category.name}
                to={category.name === "All" ? "/" : `/?category=${encodeURIComponent(category.name)}`}
                onClick={() => setParam("category", category.name)}
                className={`relative shrink-0 px-3 pb-3 pt-2 text-[12px] font-medium transition-colors ${isActive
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