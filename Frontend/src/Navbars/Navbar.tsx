
import { ClipboardList, Home as HomeIcon, MessageCircle, Plus, Search } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    const linkStyle = ({ isActive }: { isActive: boolean }) =>
        `block px-1 py-2 text-center text-[13px] font-medium transition-colors duration-200 ${isActive
            ? "text-[#007F73]"
            : "text-slate-600 hover:text-[#172033]"
        }`;
    const mobileLinkStyle = ({ isActive }: { isActive: boolean }) =>
        `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition-colors ${isActive
            ? "text-[#007F73]"
            : "text-slate-500 hover:text-[#172033]"
        }`;

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
                <nav className="mx-auto flex min-h-[66px] max-w-[1440px] flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8">
                    {/* Logo */}
                    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="BorrowCircle home">
                        <svg width="26" height="20" viewBox="0 0 36 28" aria-hidden="true">
                            <circle cx="13" cy="14" r="11" className="fill-[#007F73]" />
                            <circle cx="23" cy="14" r="11" className="fill-[#00A88F] mix-blend-multiply" />
                        </svg>
                        <span className="hidden text-[16px] font-bold tracking-tight text-[#172033] sm:block">
                            BorrowCircle
                        </span>
                    </Link>

                    {/* Search also have change for resposible web  */}
                    <div className="relative order-3 w-full lg:order-none lg:w-[400px]">                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="search"
                            id="filter"
                            placeholder="Search drills, tents, board games"
                            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-11 pr-4 text-[13px] text-[#172033] outline-none placeholder:text-slate-400 focus:border-[#007F73]"
                        />
                    </div>

                    {/* Navigation Links also have change for responsible */}
                    <ul className="ml-auto hidden items-center gap-5 lg:flex">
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

                    {/* Auth Links also  */}
                    <div className="ml-auto flex shrink-0 items-center gap-1 lg:ml-0">                    <Link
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
            <nav
                aria-label="Mobile navigation"
                className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgba(15,23,42,0.06)] lg:hidden"
            >
                <ul className="mx-auto flex h-16 max-w-lg items-center px-2">
                    <li className="flex flex-1 justify-center">
                        <NavLink to="/" end className={mobileLinkStyle}>
                            <HomeIcon className="h-5 w-5" strokeWidth={1.8} />
                            <span>Home</span>
                        </NavLink>
                    </li>
                    <li className="flex flex-1 justify-center">
                        <NavLink to="/additem" className={mobileLinkStyle}>
                            <Plus className="h-5 w-5" strokeWidth={1.8} />
                            <span>Add Item</span>
                        </NavLink>
                    </li>
                    <li className="flex flex-1 justify-center">
                        <NavLink to="/yourorder" className={mobileLinkStyle}>
                            <ClipboardList className="h-5 w-5" strokeWidth={1.8} />
                            <span>Your Orders</span>
                        </NavLink>
                    </li>
                    <li className="flex flex-1 justify-center">
                        <NavLink to="/chat" className={mobileLinkStyle}>
                            <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
                            <span>Message</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </>
    );
}

export default Navbar;