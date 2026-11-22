
import { Box, Heart, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";

function Sidebar() {
    const linkStyle = ({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-3 border-l-2 px-3 py-2 text-[13px] font-medium transition-colors duration-200 ${
            isActive
                ? "border-[#007F73] bg-slate-50 text-[#007F73]"
                : "border-transparent text-slate-600 hover:text-[#172033]"
        }`;

    return (
        <aside className="w-full shrink-0 border-b border-slate-200 bg-white px-5 py-5 md:min-h-[calc(100vh-110px)] md:w-[200px] md:border-b-0 md:border-r">
            <p className="mb-2 text-[12px] font-medium text-slate-600">Account</p>
            <ul className="space-y-1">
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
                <li>
                    <NavLink to="/saved" className={linkStyle}>
                        <Heart className="h-4 w-4 shrink-0" strokeWidth={1.7} />
                        <span>Saved</span>
                    </NavLink>
                </li>
            </ul>
            <p className="mb-2 mt-7 text-[12px] font-medium text-slate-600">Filters</p>
            <label className="flex items-center gap-2 py-1 text-[12px] text-slate-600">
                <input type="checkbox" defaultChecked className="h-3.5 w-3.5 accent-[#007F73]" />
                Available now
            </label>
            <label className="mt-1 flex items-center gap-2 py-1 text-[12px] text-slate-600">
                <input type="checkbox" className="h-3.5 w-3.5" />
                Free to borrow
            </label>
            <p className="mb-3 mt-7 text-[12px] font-medium text-slate-600">Distance</p>
            <div className="relative h-4">
                <div className="absolute left-0 right-2 top-1.5 h-1 rounded-full bg-slate-200" />
                <div className="absolute left-0 top-1.5 h-1 w-[44px] rounded-full bg-[#007F73]" />
                <div className="absolute left-[42px] top-0.5 h-3 w-3 rounded-full border-2 border-[#007F73] bg-white" />
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-slate-500">
                <span>1 km</span>
                <span>Within 10 km</span>
            </div>
        </aside>
    );
}

export default Sidebar;
