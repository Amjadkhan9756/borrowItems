
import { useSearchParams } from "react-router-dom";

type Item = {
  name: string;
  category: "Tools" | "Outdoor" | "Games";
  status: "Available" | "Borrowed";
};

const items: Item[] = [
  { name: "Cordless Drill", category: "Tools", status: "Available" },
  { name: "Camping Tent", category: "Outdoor", status: "Available" },
  { name: "Board Game Set", category: "Games", status: "Borrowed" },
];

function ItemIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
      <path d="m21 16-9-5-9 5 9 5 9-5Z" />
      <path d="m3 16 9 5 9-5M3 11l9-5 9 5" />
    </svg>
  );
}

function Home() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "All";
  const search = (searchParams.get("search") ?? "").trim().toLowerCase();

  const visibleItems = items.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesSearch =
      !search ||
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  return (
    <section>
      <h1 className="mb-4 text-lg font-bold text-[#172033]">Available near you</h1>

      {visibleItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.name}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(23,32,51,0.06)]"
            >
              <div className="flex h-24 items-center justify-center bg-[#F8FAFC] text-slate-700">
                <ItemIcon />
              </div>
              <div className="p-4">
                <h2 className="font-bold text-[#172033]">{item.name}</h2>
                <p className="mt-0.5 text-xs text-slate-500">{item.category}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      item.status === "Available"
                        ? "bg-teal-50 text-teal-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.status}
                  </span>
                  {item.status === "Available" ? (
                    <button
                      type="button"
                      className="rounded-lg border border-teal-600 px-4 py-1.5 text-xs font-bold text-teal-700 transition-colors hover:bg-teal-50"
                    >
                      Request
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="rounded-lg border border-teal-600 px-4 py-1.5 text-xs font-bold text-teal-700 transition-colors hover:bg-teal-50"
                    >
                      Notify me
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-500">
          No items found.
        </div>
      )}
    </section>
  );
}

export default Home;