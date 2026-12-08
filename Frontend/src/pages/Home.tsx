import axios from "axios";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  Check,
  Clock3,
  MapPin,
  ShieldCheck,
  Sprout,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";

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
};

function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get<ItemsResponse>(`${API_URL}/api/getItems`);
        if (!Array.isArray(response.data.allItems)) {
          throw new Error("The server returned an invalid items response.");
        }
        setItems(response.data.allItems);
      } catch (requestError: unknown) {
        setError(
          axios.isAxiosError<{ message?: string }>(requestError)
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
  }, []);

  return (
    <div className="home-page home-landing -mx-4 -my-5 min-h-screen bg-[#f7f6f1] px-4 pb-16 pt-8 text-[#24352d] sm:px-8 lg:-mx-8 lg:-my-8 lg:px-12 lg:pt-12">
      <div className="mx-auto max-w-[1240px]">
        <section
          aria-labelledby="home-title"
          className="home-hero grid items-center gap-10 pb-16 pt-4 md:grid-cols-[1.05fr_0.95fr] md:gap-8 lg:pb-24"
        >
          <div className="home-hero-copy max-w-[620px]">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#627d62]">
              Neighbourhood lending
            </p>
            <h1
              id="home-title"
              className="font-serif text-[2.9rem] font-medium leading-[1.04] tracking-[-0.045em] text-[#254331] sm:text-6xl lg:text-[4.5rem]"
            >
              <span className="block">Don’t buy it for one</span>
              <span className="block">weekend. Borrow it from</span>
              <span className="block">a neighbour.</span>
            </h1>
            <p className="mt-6 max-w-[490px] text-base leading-7 text-[#657168] sm:text-lg sm:leading-8">
              Have tools or other useful items in good condition that you’re
              not using? List them for rent on BorrowItems, help your neighbors,
              and earn extra income.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#available-items"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0f624d] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0b513f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28523a] focus-visible:ring-offset-2"
              >
                Explore items <ArrowDown className="h-4 w-4" />
              </a>
              <Link
                to="/additem"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#cbd2c8] px-6 text-sm font-semibold text-[#31513b] transition-colors hover:border-[#31513b] hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28523a] focus-visible:ring-offset-2"
              >
                List your item
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-[#68776b]">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#527451]" /> Local community
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-[#527451]" /> Simple to arrange
              </span>
            </div>
          </div>

          <div className="home-hero-art relative mx-auto grid min-h-[330px] w-full max-w-[520px] grid-cols-2 items-center gap-4 sm:min-h-[390px] sm:gap-5">
            <article className="relative z-10 mt-10 rotate-[-3deg] rounded-[1.6rem] bg-[#e8d9c6] p-5 shadow-[0_20px_50px_-25px_rgba(47,64,45,0.28)] sm:mt-14 sm:p-7">
              <span className="inline-flex rounded-full bg-white/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6a604d]">
                Ready when you are
              </span>
              <div className="flex h-36 items-center justify-center text-[#8b6749] sm:h-44" aria-hidden="true">
                <Wrench className="h-20 w-20 stroke-[1.25] sm:h-24 sm:w-24" />
              </div>
              <p className="font-serif text-xl text-[#3d493b] sm:text-2xl">Tools for your next project</p>
              <p className="mt-2 text-xs text-[#706e61]">Borrow from someone just around the corner</p>
            </article>
            <article className="relative -mt-2 rotate-[3deg] rounded-[1.6rem] bg-[#d7e2d0] p-5 shadow-[0_20px_50px_-25px_rgba(47,64,45,0.28)] sm:-mt-8 sm:p-7">
              <span className="inline-flex rounded-full bg-white/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#536b52]">
                Share what you own
              </span>
              <div className="flex h-36 items-center justify-center text-[#62785c] sm:h-44" aria-hidden="true">
                <Sprout className="h-20 w-20 stroke-[1.25] sm:h-24 sm:w-24" />
              </div>
              <p className="font-serif text-xl text-[#3d493b] sm:text-2xl">Give good things a new life</p>
              <p className="mt-2 text-xs text-[#627263]">Earn a little while helping your neighbors</p>
            </article>
            <div className="absolute -bottom-2 left-1/2 -z-0 h-24 w-24 -translate-x-1/2 rounded-full bg-[#ead4b5] blur-2xl sm:h-36 sm:w-36" />
          </div>
        </section>

        <section id="available-items" aria-labelledby="available-title" className="home-listings scroll-mt-8 border-t border-[#e4e4dc] py-14 lg:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#71816f]">
                From your community
              </p>
              <h2 id="available-title" className="font-serif text-3xl text-[#254331] sm:text-4xl">
                Available near you
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 pb-1 text-sm text-[#69766b]">
              <MapPin className="h-4 w-4" /> Shared locally
            </span>
          </div>

          {loading && <p role="status" className="text-sm text-[#69766b]">Loading available items…</p>}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {!loading && !error && items.length === 0 && (
            <p className="text-sm text-[#69766b]">No items are available yet. Be the first to list one!</p>
          )}
          {!error && items.length > 0 && (
            <div className="home-items-grid grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {items.map((item) => (
                <article
                  key={item._id}
                  className="home-item-card overflow-hidden rounded-2xl border border-[#e7e5dc] bg-white transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="h-48 bg-[#e8e9df]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-xl text-[#2c4033]">{item.name}</h3>
                        <p className="mt-1 text-xs text-[#838a80]">{item.condition}</p>
                      </div>
                      <p className="shrink-0 text-sm font-semibold text-[#31513b]">
                        ${item.price}<span className="font-normal text-[#8a9088]">/{item.unit}</span>
                      </p>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm text-[#69766b]">{item.Description}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#efeee9] pt-3 text-xs text-[#7b847a]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" /> {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="h-3.5 w-3.5" /> {item.availability}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}

export default Home;
