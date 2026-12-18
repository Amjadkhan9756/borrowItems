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
import "./Home.css";
import { SaveButton } from "../component/SaveButton";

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
    <div className="home-page home-landing -mx-4 -my-5 min-h-screen bg-[#050608] px-4 pb-16 pt-8 text-[#f1f5fb] sm:px-8 lg:-mx-8 lg:-my-8 lg:px-12 lg:pt-12">
      <div className="mx-auto max-w-[1240px]">
        <section
          aria-labelledby="home-title"
          className="home-hero grid items-center gap-10 pb-16 pt-4 md:grid-cols-[1.05fr_0.95fr] md:gap-8 lg:pb-24"
        >
          <div className="home-hero-copy max-w-[620px]">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#70baff]">
              Neighbourhood lending
            </p>
            <h1
              id="home-title"
              className="font-sans text-[2.9rem] font-bold leading-[1.04] tracking-[-0.045em] text-[#f5f7fb] sm:text-6xl lg:text-[4.5rem]"
            >
              <span className="block">Don’t buy it for one</span>
              <span className="block">weekend. Borrow it from</span>
              <span className="block">a neighbour.</span>
            </h1>
            <p className="mt-6 max-w-[490px] text-base leading-7 text-[#aeb8c7] sm:text-lg sm:leading-8">
              Have tools or other useful items in good condition that you’re
              not using? List them for rent on BorrowItems, help your neighbors,
              and earn extra income.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#available-items"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#3d8cff] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#67a6ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#67a6ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b12]"
              >
                Explore items <ArrowDown className="h-4 w-4" />
              </a>
              <Link
                to="/additem"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 text-sm font-semibold text-[#e9edf5] transition-colors hover:border-[#ff8c4a] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c4a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b12]"
              >
                List your item
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-[#aeb8c7]">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#70baff]" /> Local community
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-[#ff985c]" /> Simple to arrange
              </span>
            </div>
          </div>

          <div className="home-hero-art relative mx-auto grid min-h-[330px] w-full max-w-[520px] grid-cols-2 items-center gap-4 sm:min-h-[390px] sm:gap-5">
            <article className="relative z-10 mt-10 rotate-[-3deg] rounded-[1.6rem] bg-[#0d1728] p-4 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.8)] sm:mt-14 sm:p-5">
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#b8c5d8]">
                Ready when you are
              </span>
              <div className="flex h-36 items-center justify-center text-[#72b5ff] sm:h-44" aria-hidden="true">
                <Wrench className="h-20 w-20 stroke-[1.25] sm:h-24 sm:w-24" />
              </div>
              <p className="font-sans text-xl font-semibold text-[#f0f4fb] sm:text-2xl">
                <span className="block">Tools for your</span>
                <span className="block">next project</span>
              </p>
              <p className="mt-2 text-xs text-[#a5b0c0]">Borrow from someone just around the corner</p>
            </article>
            <article className="relative -mt-2 rotate-[3deg] rounded-[1.6rem] bg-[#1a1515] p-4 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.8)] sm:-mt-8 sm:p-5">
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#d3b6a7]">
                Share what you own
              </span>
              <div className="flex h-36 items-center justify-center text-[#ff9658] sm:h-44" aria-hidden="true">
                <Sprout className="h-20 w-20 stroke-[1.25] sm:h-24 sm:w-24" />
              </div>
              <p className="font-sans text-xl font-semibold text-[#f5eee9] sm:text-2xl">
                <span className="block">Give good</span>
                <span className="block">things a new life</span>
              </p>
              <p className="mt-2 text-xs text-[#b9a9a0]">Earn a little while helping your neighbors</p>
            </article>
            <div className="absolute -bottom-2 left-1/2 -z-0 h-24 w-24 -translate-x-1/2 rounded-full bg-[#ff713d]/40 blur-2xl sm:h-36 sm:w-36" />
          </div>
        </section>

        <section id="available-items" aria-labelledby="available-title" className="home-listings scroll-mt-8 border-t border-white/10 py-14 lg:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#70baff]">
                From your community
              </p>
              <h2 id="available-title" className="font-sans text-3xl font-semibold text-[#f2f5fa] sm:text-4xl">
                Available near you
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 pb-1 text-sm text-[#aeb8c7]">
              <MapPin className="h-4 w-4" /> Shared locally
            </span>
          </div>

          {loading && <p role="status" className="home-items-message">Loading available items…</p>}
          {error && <p role="alert" className="home-items-message home-items-error">{error}</p>}
          {!loading && !error && items.length === 0 && (
            <p className="home-items-message">No items are available yet. Be the first to list one!</p>
          )}
          {!error && items.length > 0 && (
            <div className="home-items-grid grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {items.map((item) => (
                <article
                  key={item._id}
                  className="home-item-card overflow-hidden rounded-2xl border border-white/10 bg-[#10141d] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="home-item-media relative h-48 bg-[#0b1019]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="home-item-image h-full w-full object-cover"
                    />
                    <SaveButton
                      itemId={item._id}
                      itemName={item.name}
                      className="home-item-save absolute right-3 top-3"
                    />
                  </div>
                  <div className="home-item-content p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="home-item-title font-sans text-xl font-semibold text-[#f0f3f8]">{item.name}</h3>
                        <p className="home-item-condition mt-1 text-xs text-[#a5b0bf]">{item.condition}</p>
                      </div>
                      <p className="home-item-price shrink-0 text-sm font-semibold text-[#69b2ff]">
                        ₹{item.price}<span className="home-item-price-unit font-normal text-[#a5b0bf]">/{item.unit}</span>
                      </p>
                    </div>
                    <p className="home-item-description mt-3 line-clamp-2 text-sm text-[#aeb8c7]">{item.Description}</p>
                    <div className="home-item-meta mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-[#a5b0bf]">
                      <span className="home-item-location inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#70baff]" /> {item.location}
                      </span>
                      <span className="home-item-availability inline-flex items-center gap-1.5">
                        <Clock3 className="h-3.5 w-3.5 text-[#ff985c]" /> {item.availability}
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
