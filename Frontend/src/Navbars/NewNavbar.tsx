import { NavLink } from "react-router-dom";

const pages = [
  { name: "All", to: "/all" },
  { name: "Gagit", to: "/gagit" },
  { name: "Game", to: "/game" },
  { name: "Tool", to: "/tool" },
  { name: "Mobile", to: "/mobile" },
  { name: "Laptop", to: "/laptop" },
  { name: "Camera", to: "/camera" },
  { name: "Headphone", to: "/headphone" },
  { name: "Watch", to: "/watch" },
  { name: "Book", to: "/book" },
  { name: "charger", to: "/charger" },
  { name: "Cycle", to: "/cycle" },
  { name: "PC", to: "/pc" },
  { name: "Printer", to: "/printer" },
  { name: "TV", to: "/tv" },
  { name: "Other", to: "/other" },

];

export default function NewNavbar() {
  return (
    <nav className="borrow-category-nav border-b border-[#e7e5dc] bg-[#f7f6f1] px-4 sm:px-8">
      <div className="mx-auto max-w-[1440px]">
        <ul className="flex h-[44px] items-end gap-1 overflow-x-auto">
          {pages.map((page) => (
            <li key={page.name}>
              <NavLink
                to={page.to}
                className={({ isActive }) =>
                  `relative block shrink-0 px-3 pb-3 pt-2 text-[12px] font-medium transition-colors ${isActive
                    ? "border-b-2 border-[#527451] text-[#31513b]"
                    : "text-[#7a8378] hover:text-[#31513b]"
                  }`
                }
              >
                {page.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}