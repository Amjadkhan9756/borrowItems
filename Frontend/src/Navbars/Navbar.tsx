
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    const linkStyle = ({ isActive }: { isActive: boolean }) =>
        `block rounded-full px-3 py-2 text-center text-sm font-medium transition-colors duration-200 sm:px-3.5 ${
            isActive
                ? "bg-teal-50 text-[#007F73]"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#172033]"
        }`;

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-[0_1px_8px_rgba(23,32,51,0.04)] backdrop-blur-lg">
            <nav className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-6 lg:flex-nowrap lg:gap-5">

                {/* Logo */}
                <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="BorrowCircle home">
                    <svg width="36" height="28" viewBox="0 0 36 28" aria-hidden="true">
                        <circle cx="13" cy="14" r="11" className="fill-[#007F73]" />
                        <circle cx="23" cy="14" r="11" className="fill-[#00A88F] mix-blend-multiply" />
                    </svg>
                    <span className="hidden text-xl font-bold tracking-tight text-[#172033] sm:block">
                        BorrowCircle
                    </span>
                </Link>

                {/* Search */}
                <div className="relative order-3 w-full sm:order-none sm:min-w-[180px] sm:flex-1 lg:max-w-md">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                    >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                    </svg>
                    <input
                        type="search"
                        id="filter"
                        placeholder="Search for..."
                        className="w-full rounded-full border border-slate-200 bg-slate-50/80 py-2.5 pl-11 pr-4 text-sm text-[#172033] outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#007F73] focus:bg-white focus:ring-4 focus:ring-teal-700/10"
                    />
                </div>

                {/* Navigation Links */}
                <ul className="order-4 grid w-full grid-cols-2 gap-1 border-t border-slate-100 pt-2 sm:flex sm:flex-wrap sm:justify-center lg:order-none lg:ml-auto lg:w-auto lg:flex-nowrap lg:border-0 lg:pt-0">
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
                        Register
                    </Link>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;