import { NavLink } from "react-router-dom";

function Rightsidebar() {
    return (
        <aside className="absolute  min-h-screen w-56 shrink-0 bg-gray-800 p-4 text-white">
            <ul className="space-y-4">
                <li>
                    <NavLink to="/profile">Profile</NavLink>
                </li>
                <li>
                    <NavLink to="/youritems">Your Items</NavLink>
                </li>
            </ul>
        </aside>
    );
}

export default Rightsidebar;