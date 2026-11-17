import { Link } from "react-router-dom";

function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-teal-900/10 bg-gradient-to-r from-white/90 via-teal-50/70 to-amber-50/80 shadow-sm shadow-teal-900/5 backdrop-blur-lg">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3.5 sm:px-6">
                {/* Logo */}
                <Link
                    to="/"
                    className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                    <svg
                        width="34"
                        height="26"
                        viewBox="0 0 32 24"
                        aria-hidden="true"
                        className="drop-shadow-sm transition-transform duration-300 ease-out group-hover:rotate-12 group-hover:scale-110"
                    >
                        <circle cx="11" cy="12" r="10" className="fill-teal-700" />
                        <circle cx="21" cy="12" r="10" className="fill-amber-400 mix-blend-multiply" />
                    </svg>
                    <span className="bg-gradient-to-r from-teal-900 via-teal-700 to-teal-600 bg-clip-text text-xl font-bold tracking-tight text-transparent">
                        BorrowCircle
                    </span>
                </Link>

                {/* Search */}
                <input
                    type="text"
                    id="filter"
                    placeholder="Search for..."
                    className="order-last w-full rounded-full border border-slate-200 bg-white/80 px-5 py-2.5 text-sm text-slate-900 shadow-sm transition-all duration-200 placeholder:text-slate-400 hover:border-teal-300 hover:shadow-md focus:border-teal-600 focus:bg-white focus:shadow-lg focus:shadow-teal-600/15 focus:outline-none focus:ring-4 focus:ring-teal-600/15 md:order-none md:mx-auto md:w-auto md:max-w-md md:flex-1"
                />

                {/* Auth links */}
                <div className="ml-auto flex items-center gap-2 md:ml-0">
                    <Link
                        to="/login"
                        className="rounded-full px-5 py-2 text-sm font-semibold text-teal-900 transition-all duration-200 hover:bg-teal-700/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 active:scale-95"
                    >
                        Login
                    </Link>
                    <Link
                        to="/register"
                        className="rounded-full bg-gradient-to-r from-teal-700 to-teal-500 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-teal-700/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-700/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 active:translate-y-0 active:scale-95"
                    >
                        Register
                    </Link>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;