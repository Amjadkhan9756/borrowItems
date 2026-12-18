
import axios from "axios";
import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000";

type Item = {
  _id: string;
  name: string;
  Description: string;
  image: string;
  category: string;
  price: string;
  unit: string;
  location: string;
};

type ItemsResponse = {
  allItems: Item[];
};

export default function Printer() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get<ItemsResponse>(
          `${API_URL}/api/getItems`
        );

        setItems(response.data.allItems);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    void fetchItems();
  }, []);

  // Filter Mobile items
  const filteredItems = items.filter(
    (item) => item.category === "Printer"
  );

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="animate-pulse text-sm font-medium text-[#75e7cb]">
          Loading mobile items...
        </p>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 sm:px-8 sm:py-10">

      {/* Header */}
      <div className="mb-8 border-b border-[#294139] pb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#55ddc1]">
          From your community
        </p>

        <h1 className="font-serif text-3xl font-bold tracking-tight text-[#edf5f2] sm:text-4xl">
          Printer
        </h1>

        <p className="mt-2 text-sm text-[#9aa8a3]">
          Find Printer devices available to borrow from your neighbours.
        </p>
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="rounded-2xl border border-[#20332e] bg-[#101a18] px-6 py-12 text-center">
          <h2 className="font-serif text-xl text-[#edf5f2]">
            No Printer items available.
          </h2>

          <p className="mt-2 text-sm text-[#9aa8a3]">
            Check back later for available Printer devices.
          </p>
        </div>
      )}

      {/* Items Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {filteredItems.map((item) => (
          <div
            key={item._id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#20332e] bg-[#101a18] shadow-[0_12px_30px_-20px_rgba(0,0,0,0.8)] transition duration-300 hover:-translate-y-1 hover:border-[#397968] hover:shadow-[0_20px_38px_-22px_rgba(38,203,166,0.2)]"
          >

            {/* Image */}
            <div className="relative h-52 overflow-hidden bg-[#0b1513]">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <span className="absolute left-3 top-3 rounded-full border border-[#397968] bg-[#0b1513]/90 px-3 py-1 text-xs font-medium text-[#75e7cb]">
                {item.category}
              </span>
            </div>

            {/* Details */}
            <div className="flex flex-1 flex-col p-5">

              <div className="flex items-start justify-between gap-3">
                <h2 className="break-words font-serif text-xl font-semibold text-[#edf5f2]">
                  {item.name}
                </h2>

                <span className="shrink-0 rounded-lg bg-[#17372f] px-3 py-1.5 text-xs font-semibold text-[#75e7cb]">
                  ₹{item.price}/{item.unit}
                </span>
              </div>

              <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#a1afaa]">
                {item.Description}
              </p>

              {/* Location */}
              <div className="mt-5 flex items-center gap-2 border-t border-[#294139] pt-4 text-sm text-[#9aa8a3]">
                <span className="text-[#55ddc1]">⌖</span>
                <span className="truncate">{item.location}</span>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
