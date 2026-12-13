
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
  price?: string;
  availability?: string;
  location?: string;
};

type UserItemsResponse = {
  youItems: UserItem[];
  message?: string;
};

type UpdatedItemsResponse = {
  item: UserItem;
  message?: string;
};

function YourItems() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [yourItems, setYourItems] = useState<UserItem[]>([]);

  const [image, setImage] = useState<File | null>(null);
  const [itemsName, setItemsName] = useState("");
  const [price, setPrice] = useState("");
  const [availability, setAvailability] = useState("");
  const [location, setLocation] = useState("");

  const [selectedItemId, setSelectedItemId] = useState("");

  const token = localStorage.getItem("token");

  const fetchYourItems = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get<UserItemsResponse>(
        `${API_URL}/api/getUserItems`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setYourItems(response.data.youItems);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message ?? "Failed to fetch items"
        );
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      setError("Please sign in first");
      setLoading(false);
      return;
    }

    void fetchYourItems();
  }, []);

  const handleEdit = (item: UserItem) => {
    setSelectedItemId(item._id);
    setItemsName(item.name);
    setPrice(item.price ?? "");
    setAvailability(item.availability ?? "");
    setLocation(item.location ?? "");
    setImage(null);
  };

  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setImage(event.target.files?.[0] ?? null);
  };

  const handleUpdateSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!selectedItemId) {
      setError("Please select an item");
      return;
    }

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
      setError("");

      const response = await axios.put<UpdatedItemsResponse>(
        `${API_URL}/api/updateItems/${selectedItemId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setYourItems((items) =>
        items.map((item) =>
          item._id === response.data.item._id ? response.data.item : item
        )
      );

      setSelectedItemId("");
      setImage(null);

    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message ?? "Failed to update item"
        );
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="metallic-page min-h-[60vh] px-4 py-8 text-[#e7f2ef] sm:px-8 sm:py-12">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-b border-[#20332e] pb-7">

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#55ddc1]">
              Your Community
            </p>

            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#f0f7f5] sm:text-4xl">
              Your Items
            </h1>

            <p className="mt-2 text-sm text-[#9aa8a3]">
              Manage the items you have shared with your neighbours.
            </p>
          </div>

          <div className="rounded-full border border-[#1c3e36] bg-[#101a18] px-4 py-2 text-sm font-medium text-[#75e7cb]">
            {yourItems.length} Items
          </div>

        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-900 bg-red-950/40 px-5 py-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="py-10 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#20332e] border-t-[#55ddc1]" />
            <p className="mt-4 text-sm text-[#9aa8a3]">
              Loading your items...
            </p>
          </div>
        )}

        {/* Empty */}
        {!loading && yourItems.length === 0 && !error && (
          <div className="rounded-2xl border border-[#20332e] bg-[#101a18] px-6 py-16 text-center">

            <h2 className="font-serif text-2xl text-[#edf7f4]">
              No Items Found
            </h2>

            <p className="mt-3 text-sm text-[#9aa8a3]">
              You haven't added any items yet.
            </p>

          </div>
        )}

        {/* Items Grid */}
        {!loading && yourItems.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {yourItems.map((item) => (
              <div
                key={item._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#20332e] bg-[#101a18] shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#397968] hover:shadow-[0_15px_35px_-15px_rgba(38,203,166,0.2)]"
              >

                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-[#0b1513]">

                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="grid h-full place-items-center text-5xl font-bold text-[#55ddc1]">
                      {item.name.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <span className="absolute right-3 top-3 rounded-full border border-[#397968] bg-[#091310]/90 px-3 py-1 text-xs text-[#75e7cb]">
                    {item.availability || "Item"}
                  </span>

                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-5">

                  <h2 className="break-words font-serif text-xl font-semibold text-[#edf5f2]">
                    {item.name}
                  </h2>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#a1afaa]">
                    {item.Description}
                  </p>

                  <div className="mt-4 space-y-2 text-sm text-[#9aa8a3]">

                    {item.price && (
                      <p>
                        Price: <span className="text-[#75e7cb]">{item.price}</span>
                      </p>
                    )}

                    {item.location && (
                      <p className="truncate">
                        Location: <span className="text-[#d1ded9]">{item.location}</span>
                      </p>
                    )}

                  </div>

                  {/* Edit Button */}
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    className="mt-auto w-full rounded-xl border border-[#28604f] bg-[#174b3f] px-4 py-3 mt-6 text-sm font-semibold text-[#a8f5df] transition hover:border-[#55ddc1] hover:bg-[#216b58] active:scale-[0.98]"
                  >
                    Edit Item
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

        {/* Update Form */}
        {selectedItemId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 px-4 py-8 backdrop-blur-sm">

            <div className="my-auto w-full max-w-2xl rounded-2xl border border-[#285448] bg-[#101a18] p-6 shadow-2xl sm:p-8">

              {/* Form Header */}
              <div className="mb-7 flex items-center justify-between border-b border-[#20332e] pb-5">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#55ddc1]">
                    Manage Listing
                  </p>

                  <h2 className="mt-2 font-serif text-2xl font-bold text-white">
                    Update Item
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItemId("")}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#38544c] text-xl text-[#a1afaa] transition hover:bg-[#20332e] hover:text-white"
                >
                  &times;
                </button>

              </div>

              <form
                onSubmit={handleUpdateSubmit}
                className="grid gap-5 sm:grid-cols-2"
              >

                {/* Item Name */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#a1afaa]">
                    Item Name
                  </label>

                  <input
                    type="text"
                    value={itemsName}
                    onChange={(e) => setItemsName(e.target.value)}
                    placeholder="Enter item name"
                    className="w-full rounded-xl border border-[#294139] bg-[#0b1513] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#62716b] focus:border-[#55ddc1] focus:ring-2 focus:ring-[#55ddc1]/10"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#a1afaa]">
                    Price
                  </label>

                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Enter price"
                    className="w-full rounded-xl border border-[#294139] bg-[#0b1513] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#62716b] focus:border-[#55ddc1] focus:ring-2 focus:ring-[#55ddc1]/10"
                  />
                </div>

                {/* Availability */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#a1afaa]">
                    Availability
                  </label>
                  <select value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="w-full rounded-xl border border-[#294139] bg-[#0b1513] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#62716b] focus:border-[#55ddc1] focus:ring-2 focus:ring-[#55ddc1]/10"


                  >
                    <option>Available</option>
                    <option>Not Available</option>

                  </select>

                  {/* <input
                    type="text"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    placeholder="Enter availability"
                    className="w-full rounded-xl border border-[#294139] bg-[#0b1513] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#62716b] focus:border-[#55ddc1] focus:ring-2 focus:ring-[#55ddc1]/10"
                  /> */}
                </div>

                {/* Location */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#a1afaa]">
                    Location
                  </label>

                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter location"
                    className="w-full rounded-xl border border-[#294139] bg-[#0b1513] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#62716b] focus:border-[#55ddc1] focus:ring-2 focus:ring-[#55ddc1]/10"
                  />
                </div>

                {/* Image */}
                <div className="sm:col-span-2">

                  <label className="mb-2 block text-sm font-medium text-[#a1afaa]">
                    Replace Item Image
                  </label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full rounded-xl border border-[#294139] bg-[#0b1513] p-3 text-sm text-[#a1afaa] file:mr-4 file:rounded-lg file:border-0 file:bg-[#174b3f] file:px-4 file:py-2 file:text-sm file:font-medium file:text-[#a8f5df] hover:file:bg-[#216b58]"
                  />

                  {image && (
                    <p className="mt-2 text-xs text-[#55ddc1]">
                      Selected: {image.name}
                    </p>
                  )}

                </div>

                {/* Buttons */}
                <div className="mt-3 flex flex-wrap gap-3 sm:col-span-2">

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 rounded-xl bg-[#1c715b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#258d70] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading ? "Updating..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedItemId("")}
                    className="rounded-xl border border-[#38544c] px-6 py-3 text-sm font-medium text-[#a1afaa] transition hover:bg-[#20332e] hover:text-white"
                  >
                    Cancel
                  </button>

                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default YourItems;
