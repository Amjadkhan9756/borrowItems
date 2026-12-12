
import { ClipboardList, Home as HomeIcon, Info, MessageCircle, Plus, Search } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    const linkStyle = ({ isActive }: { isActive: boolean }) =>
        `block px-1 py-2 text-center text-[13px] font-medium transition-colors duration-200 ${isActive
            ? "text-[#31513b]"
            : "text-[#68736a] hover:text-[#254331]"
        }`;
    const mobileLinkStyle = ({ isActive }: { isActive: boolean }) =>
        `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition-colors ${isActive
            ? "text-[#31513b]"
            : "text-[#68736a] hover:text-[#254331]"
        }`;

    return (
        <>
            <header className="borrow-header sticky top-0 z-50 border-b border-[#e7e5dc] bg-[#f7f6f1]">
                <nav className="borrow-header-inner mx-auto flex min-h-[72px] max-w-[1440px] flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8">
                    {/* Logo */}
                    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="BorrowItems home">
                        <svg width="26" height="20" viewBox="0 0 36 28" aria-hidden="true">
                            <circle cx="13" cy="14" r="11" className="fill-[#31513b]" />
                            <circle cx="23" cy="14" r="11" className="fill-[#829577] mix-blend-multiply" />
                        </svg>
                        <span className="hidden font-serif text-[20px] font-semibold tracking-tight text-[#254331] sm:block">
                            BorrowItems
                        </span>
                    </Link>

                    {/* Search also have change for resposible web  */}
                    <div className="borrow-header-search relative order-3 w-full lg:order-none lg:w-[360px]">                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#899389]" />
                        <input
                            type="search"
                            id="filter"
                            placeholder="Search for something to borrow"
                            className="h-11 w-full rounded-full border border-[#e1e3d9] bg-white/80 pl-11 pr-4 text-[13px] text-[#34453a] outline-none placeholder:text-[#899389] focus:border-[#73876d]"
                        />
                    </div>

                    {/* Navigation Links also have change for responsible */}
                    <ul className="borrow-header-links ml-auto hidden items-center gap-5 lg:flex">
                        <li>
                            <NavLink to="/" end className={linkStyle}>Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/additem" className={linkStyle}>List an item</NavLink>
                        </li>
                        <li>
                            <NavLink to="/order" className={linkStyle}>Orders</NavLink>
                        </li>
                        <li>
                            <NavLink to="/chat" className={linkStyle}>Messages</NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" className={linkStyle}>About</NavLink>
                        </li>
                    </ul>

                    {/* Auth Links also  */}
                    <div className="ml-auto flex shrink-0 items-center gap-1 lg:ml-0">                    <Link
                        to="/login"
                        className="rounded-full px-2.5 py-2 text-xs font-semibold text-[#68736a] transition-colors hover:bg-white/70 hover:text-[#254331] sm:px-3.5 sm:text-sm"
                    >
                        Log in
                    </Link>
                        <Link
                            to="/register"
                            className="rounded-full bg-[#31513b] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#254331] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#31513b]/20 sm:px-5"
                        >
                            Sign up
                        </Link>
                    </div>
                </nav>
            </header>
            <nav
                aria-label="Mobile navigation"
                className="borrow-mobile-nav fixed inset-x-0 bottom-0 z-50 border-t border-[#e7e5dc] bg-[#f7f6f1] pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgba(15,23,42,0.06)] lg:hidden"
            >
                <ul className="mx-auto flex h-16 max-w-lg items-center px-2">
                    <li className="flex flex-1 justify-center">
                        <NavLink to="/" end className={mobileLinkStyle}>
                            <HomeIcon className="h-5 w-5" strokeWidth={1.8} />
                            <span>Browse</span>
                        </NavLink>
                    </li>
                    <li className="flex flex-1 justify-center">
                        <NavLink to="/createitems" className={mobileLinkStyle}>
                            <Plus className="h-5 w-5" strokeWidth={1.8} />
                            <span>List item</span>
                        </NavLink>
                    </li>
                    <li className="flex flex-1 justify-center">
                        <NavLink to="/yourorder" className={mobileLinkStyle}>
                            <ClipboardList className="h-5 w-5" strokeWidth={1.8} />
                            <span>Orders</span>
                        </NavLink>
                    </li>
                    <li className="flex flex-1 justify-center">
                        <NavLink to="/chat" className={mobileLinkStyle}>
                            <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
                            <span>Messages</span>
                        </NavLink>
                    </li>
                    <li className="flex flex-1 justify-center">
                        <NavLink to="/about" className={mobileLinkStyle}>
                            <Info className="h-5 w-5" strokeWidth={1.8} />
                            <span>About</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </>
    );
}

export default Navbar;