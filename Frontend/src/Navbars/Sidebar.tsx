
import { Box, Heart, Menu, UserRound, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState } from "react";

function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const linkStyle = ({ isActive }: { isActive: boolean }) =>
        `borrow-sidebar-link flex items-center gap-3 border-l-2 px-3 py-2 text-[13px] font-medium transition-colors duration-200 ${isActive
            ? "border-[#007F73] bg-slate-50 text-[#007F73]"
            : "border-transparent text-slate-600 hover:text-[#172033]"
        }`;

    return (
        <aside className="borrow-sidebar w-full shrink-0 border-b border-slate-200 bg-white lg:min-h-[calc(100vh-110px)] lg:w-[200px] lg:border-b-0 lg:border-r">
            <div className="borrow-sidebar-mobile-bar px-4 py-3 lg:hidden">
                <button
                    type="button"
                    aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen((open) => !open)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007F73]"
                >
                    {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>
            <div className={`borrow-sidebar-content ${isOpen ? "block" : "hidden"} px-4 pb-4 lg:block lg:px-5 lg:py-5`}>
            <p className="borrow-sidebar-heading mb-2 text-[12px] font-medium text-slate-600">Account</p>
            <ul className="borrow-sidebar-links space-y-1">
                <li>
                    <NavLink to="/profile" className={linkStyle}>
                        <UserRound className="h-4 w-4 shrink-0" strokeWidth={1.7} />
                        <span>Profile</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/youritems" className={linkStyle}>
                        <Box className="h-4 w-4 shrink-0" strokeWidth={1.7} />
                        <span>Your Items</span>
                    </NavLink>
                </li>
                {/* <li>
                    <NavLink to="/saved" className={linkStyle}>
                        <Heart className="h-4 w-4 shrink-0" strokeWidth={1.7} />
                        <span>Saved</span>
                    </NavLink>
                </li> */}
            </ul>
            <p className="borrow-sidebar-heading mb-2 mt-7 text-[12px] font-medium text-slate-600">Filters</p>
            <label className="borrow-sidebar-filter flex items-center gap-2 py-1 text-[12px] text-slate-600">
                <input type="checkbox" defaultChecked className="h-3.5 w-3.5 accent-[#007F73]" />
                Available now
            </label>
            <label className="borrow-sidebar-filter mt-1 flex items-center gap-2 py-1 text-[12px] text-slate-600">
                <input type="checkbox" className="h-3.5 w-3.5" />
                Free to borrow
            </label>
            <p className="borrow-sidebar-heading mb-3 mt-7 text-[12px] font-medium text-slate-600">Distance</p>
            <div className="borrow-sidebar-distance relative h-4">
                <div className="borrow-sidebar-distance-track absolute left-0 right-2 top-1.5 h-1 rounded-full bg-slate-200" />
                <div className="borrow-sidebar-distance-fill absolute left-0 top-1.5 h-1 w-[44px] rounded-full bg-[#007F73]" />
                <div className="borrow-sidebar-distance-thumb absolute left-[42px] top-0.5 h-3 w-3 rounded-full border-2 border-[#007F73] bg-white" />
            </div>
            <div className="borrow-sidebar-distance-labels mt-2 flex justify-between text-[10px] text-slate-500">
                <span>1 km</span>
                <span>Within 10 km</span>
            </div>
            </div>
        </aside>
    );
}

export default Sidebar;
