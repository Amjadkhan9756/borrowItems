import { Link, useSearchParams } from "react-router-dom";

const categories = [
  { name: "All",  },
  { name: "Tools",  },
  { name: "Outdoor",  },
  { name: "Games",  },
  { name: "Updates",  },
  { name: "Music",  },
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
    <nav className="border-b border-[#e7e5dc] bg-[#f7f6f1] px-4 sm:px-8">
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
                    ? "border-b-2 border-[#527451] text-[#31513b]"
                    : "text-[#7a8378] hover:text-[#31513b]"
                  }`}
              >
                {category.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}