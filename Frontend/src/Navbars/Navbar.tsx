
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-teal-900/10 bg-gradient-to-r from-white/90 via-teal-50/70 to-amber-50/80 shadow-sm shadow-teal-900/5 backdrop-blur-lg">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3.5 sm:px-6">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2.5">
                    <svg width="34" height="26" viewBox="0 0 32 24">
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
                    className="order-last w-full rounded-full border border-slate-200 bg-white/80 px-5 py-2.5 text-sm md:order-none md:mx-auto md:w-auto md:max-w-md md:flex-1"
                />

                {/* Navigation Links */}
                <ul className="flex flex-wrap items-center gap-4 text-sm font-medium">
                    <li>
                        <NavLink to="/">Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/additem">Add Item</NavLink>
                    </li>
                    <li>
                        <NavLink to="/yourorder">Your Orders</NavLink>
                    </li>
                    <li>
                        <NavLink to="/chat">Chat</NavLink>
                    </li>
                    <li>
                        <NavLink to="/signout">Sign Out</NavLink>
                    </li>
                </ul>

                {/* Auth Links */}
                <div className="ml-auto flex items-center gap-2">
                    <Link
                        to="/login"
                        className="rounded-full px-5 py-2 text-sm font-semibold text-teal-900 hover:bg-teal-700/10"
                    >
                        Login
                    </Link>
                    <Link
                        to="/register"
                        className="rounded-full bg-gradient-to-r from-teal-700 to-teal-500 px-5 py-2 text-sm font-semibold text-white shadow-md"
                    >
                        Register
                    </Link>
                </div>

            </nav>
        </header>
    );
}

export default Navbar;
