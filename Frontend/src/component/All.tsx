import axios from "axios";
import { useEffect, useState } from "react";
import { ArrowRight, Clock3, MapPin, PackageOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { SaveButton } from "./SaveButton";

const API_URL = "http://localhost:3000";

type Item = {
  _id: string;
  name: string;
  Description: string;
  image: string;
  condition: string;
  availability: string;
  location: string;
  price: string;
  unit: string;
};

type ItemsResponse = {
  allItems: Item[];
  message?: string;
};

type ApiErrorResponse = {
  message?: string;
};

export function All() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get<ItemsResponse>(`${API_URL}/api/getItems`);
        if (!Array.isArray(response.data.allItems)) {
          throw new Error("The server returned an invalid items response.");
        }
        setItems(response.data.allItems);
      } catch (requestError: unknown) {
        setError(
          axios.isAxiosError<ApiErrorResponse>(requestError)
            ? requestError.response?.data?.message ?? "Unable to load items. Please try again."
            : requestError instanceof Error
              ? requestError.message
              : "Unable to load items. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    void fetchItems();
  }, [retryCount]);

  return (
    <section
      aria-labelledby="all-items-title"
      className="metallic-page min-h-[60vh] px-4 py-8 text-[#e7f2ef] sm:px-8 sm:py-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-[#1c302c] pb-7 sm:mb-10 sm:pb-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#55ddc1]">
              From your community
            </p>
            <h1 id="all-items-title" className="font-serif text-3xl tracking-tight text-[#f0f7f5] sm:text-4xl">
              All available items
            </h1>
            <p className="mt-2 text-sm text-[#9aa8a3]">
              Find something useful to borrow from a neighbour.
            </p>
          </div>
          {!loading && !error && (
            <span className="rounded-full border border-[#1c3e36] bg-[#0e1a17] px-3.5 py-2 text-sm font-medium text-[#75e7cb]">
              {items.length} {items.length === 1 ? "item" : "items"}
            </span>
          )}
        </header>

        {loading && (
          <p
            role="status"
            className="rounded-2xl border border-[#20332e] bg-[#0e1715] px-5 py-4 text-sm text-[#aab9b4]"
          >
            Loading available items…
          </p>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#60382f] bg-[#1d1412] px-5 py-4 text-sm text-[#ffc1af]"
          >
            <p>{error}</p>
            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="rounded-lg border border-[#704339] px-4 py-2 font-semibold transition-colors hover:bg-[#35211c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f08d73] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d1412]"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="rounded-2xl border border-[#20332e] bg-[#0e1715] px-6 py-12 text-center">
            <PackageOpen className="mx-auto h-10 w-10 text-[#55ddc1]" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-2xl text-[#edf7f4]">No items listed yet</h2>
            <p className="mt-2 text-sm text-[#9aa8a3]">
              Be the first to share something useful with your community.
            </p>
            <Link
              to="/additem"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#55ddc1] px-5 text-sm font-semibold text-[#08231d] transition-colors hover:bg-[#7aecd2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55ddc1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e1715]"
            >
              List an item <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        {!loading && !error && items.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <article
                key={item._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#20332e] bg-[#101a18] shadow-[0_12px_30px_-20px_rgba(0,0,0,0.8)] transition duration-200 hover:-translate-y-1 hover:border-[#397968] hover:shadow-[0_20px_38px_-22px_rgba(38,203,166,0.2)]"
              >
                <div className="relative h-48 overflow-hidden bg-[#0b1513]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#31554b] bg-[#10231f]/95 px-3 py-1 text-xs font-medium capitalize text-[#79e5cb] shadow-sm backdrop-blur">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.availability}
                  </span>
                  <SaveButton
                    itemId={item._id}
                    itemName={item.name}
                    className="absolute right-3 top-3"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="break-words font-serif text-xl leading-tight text-[#edf5f2]">
                        {item.name}
                      </h2>
                      <p className="mt-2 inline-flex rounded-full bg-[#172622] px-2.5 py-1 text-xs capitalize text-[#a8c9bc]">
                        {item.condition}
                      </p>
                    </div>
                    <p className="shrink-0 rounded-lg bg-[#13241f] px-3 py-2 text-sm font-semibold text-[#65dfc0]">
                      ₹{item.price}
                      <span className="font-normal text-[#91aaa1]">/{item.unit}</span>
                    </p>
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-5 text-[#a1afaa]">
                    {item.Description}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#243630] pt-4 text-xs text-[#9aaaa4]">
                    <span className="inline-flex min-w-0 items-center gap-1.5 break-words">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#64d9bb]" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
