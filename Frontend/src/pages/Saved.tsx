
import axios from "axios";
import { useEffect, useState } from "react";
import { Clock3, Heart, MapPin, PackageOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { SaveButton } from "../component/SaveButton";
import { getSavedItemIds, SAVED_ITEMS_KEY } from "../utils/savedItems";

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

function Saved() {
  const [items, setItems] = useState<Item[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>(getSavedItemIds);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const syncSavedIds = () => setSavedIds(getSavedItemIds());
    window.addEventListener(SAVED_ITEMS_KEY, syncSavedIds);
    window.addEventListener("storage", syncSavedIds);

    return () => {
      window.removeEventListener(SAVED_ITEMS_KEY, syncSavedIds);
      window.removeEventListener("storage", syncSavedIds);
    };
  }, []);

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
          axios.isAxiosError<{ message?: string }>(requestError)
            ? requestError.response?.data?.message ?? "Unable to load saved items."
            : requestError instanceof Error
              ? requestError.message
              : "Unable to load saved items.",
        );
      } finally {
        setLoading(false);
      }
    };

    void fetchItems();
  }, []);

  const savedItems = items.filter((item) => savedIds.includes(item._id));

  return (
    <section className="min-h-[60vh] px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-[1240px]">
        <header className="mb-8 border-b border-slate-200 pb-7 sm:mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#007f73]">
            Your shortlist
          </p>
          <h1 className="font-serif text-3xl text-slate-900 sm:text-4xl">Saved Items</h1>
          <p className="mt-2 text-sm text-slate-600">
            Items you save will appear here.
          </p>
        </header>

        {loading && (
          <p role="status" className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-600">
            Loading saved items…
          </p>
        )}

        {!loading && error && (
          <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {!loading && !error && savedItems.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
            <PackageOpen className="mx-auto h-10 w-10 text-[#007f73]" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-2xl text-slate-900">No saved items yet</h2>
            <p className="mt-2 text-sm text-slate-600">
              Browse available items and tap the heart to save them here.
            </p>
            <Link
              to="/items"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#007f73] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#00675e]"
            >
              <Heart className="h-4 w-4" aria-hidden="true" /> Browse items
            </Link>
          </div>
        )}

        {!loading && !error && savedItems.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {savedItems.map((item) => (
              <article
                key={item._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <SaveButton itemId={item._id} itemName={item.name} className="absolute right-3 top-3" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="break-words font-serif text-xl text-slate-900">{item.name}</h2>
                      <p className="mt-2 text-xs capitalize text-slate-500">{item.condition}</p>
                    </div>
                    <p className="shrink-0 font-semibold text-[#007f73]">
                      ₹{item.price}<span className="font-normal text-slate-500">/{item.unit}</span>
                    </p>
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-5 text-slate-600">{item.Description}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> {item.availability}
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

export default Saved;