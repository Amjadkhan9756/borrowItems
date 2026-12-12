
import axios from "axios";
import {
  useEffect,
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";

const API_URL = "http://localhost:3000";

type UserItem = {
  _id: string;
  name: string;
  Description: string;
  image: string;
};

type UserItemsResponse = {
  youItems: UserItem[];
  message?: string;
};

type ApiErrorResponse = {
  message?: string;
};

function ItemCard({ item }: { item: UserItem }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#20332e] bg-[#101a18] shadow-[0_12px_30px_-20px_rgba(0,0,0,0.8)] transition duration-200 hover:-translate-y-1 hover:border-[#397968] hover:shadow-[0_20px_38px_-22px_rgba(38,203,166,0.2)]">
      <div className="relative h-48 overflow-hidden bg-[#0b1513]">
        {imageFailed || !item.image ? (
          <div
            aria-hidden="true"
            className="grid h-full w-full place-items-center text-5xl font-bold text-[#55ddc1]"
          >
            {item.name.charAt(0).toUpperCase()}
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="break-words font-serif text-xl leading-tight text-[#edf5f2]">
          {item.name}
        </h2>
        <p className="mt-3 line-clamp-3 text-sm leading-5 text-[#a1afaa]">
          {item.Description}
        </p>
      </div>
    </article>
  );
}

function ItemSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse overflow-hidden rounded-2xl border border-[#20332e] bg-[#101a18] motion-reduce:animate-none"
    >
      <div className="h-48 bg-[#0b1513]" />
      <div className="p-5">
        <div className="h-5 w-3/4 rounded bg-[#20332e]" />
        <div className="mt-4 h-4 w-full rounded bg-[#20332e]" />
        <div className="mt-2 h-4 w-3/5 rounded bg-[#20332e]" />
      </div>
    </div>
  );
}

export default function YourItems() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [yourItems, setYourItems] = useState<UserItem[]>([]);

  const [image, setImage] = useState<File | null>(null);
  const [itemsName, setItemsName] = useState("");
  const [price, setPrice] = useState("");
  const [availability, setAvailability] = useState("");
  const [location, setLocation] = useState("");
  const [updatedItems, setUpdatedItems] = useState<unknown>(null);

  useEffect(() => {
    const fetchYourItems = async () => {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please sign in to view your items.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get<UserItemsResponse>(
          `${API_URL}/api/getUserItems`,
          { headers: { Authorization: `Bearer ${token}` } },
        );

        if (!Array.isArray(response.data.youItems)) {
          throw new Error("The server returned an invalid items response.");
        }

        setYourItems(response.data.youItems);
      } catch (requestError: unknown) {
        setError(
          axios.isAxiosError<ApiErrorResponse>(requestError)
            ? requestError.response?.data?.message ?? "Failed to fetch your items."
            : requestError instanceof Error
              ? requestError.message
              : "Failed to fetch your items.",
        );
      } finally {
        setLoading(false);
      }
    };

    void fetchYourItems();
  }, []);

  const showEmpty = !loading && !error && yourItems.length === 0;
  const showGrid = !loading && !error && yourItems.length > 0;

  const handleUpdateSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const formData = new FormData();

    if (image) {
      formData.append("image", image);
    }

    formData.append("name", itemsName);
    formData.append("price", price);
    formData.append("availability", availability);
    formData.append("location", location);

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await axios.put(
        `${API_URL}/api/updateItems`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUpdatedItems(res.data);

    } catch (error) {
      console.log(error);

    } finally {
      setLoading(false);
    }
  };

  // Image change handler
  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>
  ): void => {
    setImage(event.target.files?.[0] ?? null);
  };

  return (
    <section
      aria-labelledby="your-items-title"
      className="metallic-page min-h-[60vh] px-4 py-8 text-[#e7f2ef] sm:px-8 sm:py-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-[#1c302c] pb-7 sm:mb-10 sm:pb-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#55ddc1]">
              Your community
            </p>

            <h1
              id="your-items-title"
              className="font-serif text-3xl tracking-tight text-[#f0f7f5] sm:text-4xl"
            >
              Your items
            </h1>

            <p className="mt-2 text-sm text-[#9aa8a3]">
              Manage the items you&apos;ve shared with your neighbours.
            </p>
          </div>

          {showGrid && (
            <span className="rounded-full border border-[#1c3e36] bg-[#0e1a17] px-3.5 py-2 text-sm font-medium text-[#75e7cb]">
              {yourItems.length} {yourItems.length === 1 ? "item" : "items"}
            </span>
          )}
        </header>

        {loading && (
          <div
            role="status"
            aria-label="Loading your items"
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {Array.from({ length: 6 }, (_, i) => (
              <ItemSkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-2xl border border-[#60382f] bg-[#1d1412] px-5 py-4 text-sm text-[#ffc1af]"
          >
            {error}
          </div>
        )}

        {showEmpty && (
          <div className="rounded-2xl border border-[#20332e] bg-[#0e1715] px-6 py-12 text-center">
            <p className="font-serif text-2xl text-[#edf7f4]">
              You haven&apos;t listed any items yet
            </p>

            <p className="mt-2 text-sm text-[#9aa8a3]">
              Items you add will show up here.
            </p>
          </div>
        )}

        {showGrid && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {yourItems.map((item) => (
              <ItemCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </div>

     
    </section>
  );
}
