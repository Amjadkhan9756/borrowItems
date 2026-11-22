
import { Search } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    const linkStyle = ({ isActive }: { isActive: boolean }) =>
        `block px-1 py-2 text-center text-[13px] font-medium transition-colors duration-200 ${
            isActive
                ? "text-[#007F73]"
                : "text-slate-600 hover:text-[#172033]"
        }`;

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
            <nav className="mx-auto flex h-[66px] max-w-[1440px] items-center gap-7 px-8">

                {/* Logo */}
                <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="BorrowCircle home">
                    <svg width="26" height="20" viewBox="0 0 36 28" aria-hidden="true">
                        <circle cx="13" cy="14" r="11" className="fill-[#007F73]" />
                        <circle cx="23" cy="14" r="11" className="fill-[#00A88F] mix-blend-multiply" />
                    </svg>
                    <span className="text-[16px] font-bold tracking-tight text-[#172033]">
                        BorrowCircle
                    </span>
                </Link>

                {/* Search */}
                <div className="relative w-[400px]">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="search"
                        id="filter"
                        placeholder="Search drills, tents, board games"
                        className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-11 pr-4 text-[13px] text-[#172033] outline-none placeholder:text-slate-400 focus:border-[#007F73]"
                    />
                </div>

                {/* Navigation Links */}
                <ul className="ml-auto flex items-center gap-5">
                    <li>
                        <NavLink to="/" end className={linkStyle}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/additem" className={linkStyle}>Add Item</NavLink>
                    </li>
                    <li>
                        <NavLink to="/yourorder" className={linkStyle}>Your Orders</NavLink>
                    </li>
                    <li>
                        <NavLink to="/chat" className={linkStyle}>Message</NavLink>
                    </li>
                </ul>

                {/* Auth Links */}
                <div className="order-2 ml-auto flex shrink-0 items-center gap-1 lg:order-none lg:ml-0">
                    <Link
                        to="/login"
                        className="rounded-full px-2.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#172033] sm:px-3.5 sm:text-sm"
                    >
                        Login
                    </Link>
                    <Link
                        to="/register"
                        className="rounded-full bg-[#007F73] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-teal-900/10 transition-colors hover:bg-[#006b62] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-700/20 active:bg-[#005e56] sm:px-5"
                    >
                        Sign up
                    </Link>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;