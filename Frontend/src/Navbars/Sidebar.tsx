
import { NavLink } from "react-router-dom";

function Sidebar() {
    const linkStyle = ({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-3 rounded-xl border-l-2 px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
            isActive
                ? "border-[#007F73] bg-teal-50 text-[#007F73]"
                : "border-transparent text-slate-600 hover:bg-slate-100 hover:text-[#172033]"
        }`;

    return (
        <aside className="w-full  shrink-0 border-b border-slate-200 bg-white p-3 md:min-h-screen md:w-56 md:border-b-0 md:border-r md:p-5">
            <p className="mb-2 hidden px-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 md:block">
                Account
            </p>
            <ul className="flex gap-2 md:flex-col md:space-y-1">
                <li>
                    <NavLink to="/profile" className={linkStyle}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 shrink-0" aria-hidden="true">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
                        </svg>
                        <span>Profile</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/youritems" className={linkStyle}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 shrink-0" aria-hidden="true">
                            <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" />
                            <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
                        </svg>
                        <span>Your Items</span>
                    </NavLink>
                </li>
            </ul>
        </aside>
    );
}

export default Sidebar;
