import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="borrow-footer border-t border-[#1c302c] px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 pb-9 sm:grid-cols-2 lg:grid-cols-[1.7fr_0.75fr_0.75fr] lg:gap-12">
          <div className="max-w-sm">
            <Link
              to="/"
              aria-label="BorrowItems home"
              className="inline-flex items-center gap-2.5"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-[#2b4a40] bg-[#14261f] text-[#55ddc1]">
                <Leaf className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-medium text-[#edf5f2]">
                BorrowItems
              </span>
            </Link>
            <p className="mt-5 text-sm leading-6 text-[#96a69f]">
              A community marketplace for sharing useful items conveniently,
              sustainably, and with less waste.
            </p>
          </div>

          <nav aria-label="Explore links">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#55ddc1]">
              Explore
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <Link className="text-[#a8b5b0] transition-colors hover:text-[#edf5f2]" to="/items">
                  Browse items
                </Link>
              </li>
              <li>
                <Link className="text-[#a8b5b0] transition-colors hover:text-[#edf5f2]" to="/about">
                  About us
                </Link>
              </li>
              <li>
                <Link className="text-[#a8b5b0] transition-colors hover:text-[#edf5f2]" to="/additem">
                  Share an item
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Account links">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#55ddc1]">
              Account
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <Link className="text-[#a8b5b0] transition-colors hover:text-[#edf5f2]" to="/profile">
                  My profile
                </Link>
              </li>
              <li>
                <Link className="text-[#a8b5b0] transition-colors hover:text-[#edf5f2]" to="/youritems">
                  My items
                </Link>
              </li>
              <li>
                <Link className="text-[#a8b5b0] transition-colors hover:text-[#edf5f2]" to="/saved">
                  Saved items
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#1c302c] pt-6 text-xs text-[#82928c] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} BorrowItems. All rights reserved.</p>
          <p>Built for a more sustainable community.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
