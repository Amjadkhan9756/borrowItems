import { Link } from "react-router-dom";

const linkStyle =
  "rounded-full px-4 py-1.5 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-white hover:text-slate-900 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 active:scale-95";

export default function NewNavbar() {
  return (
    <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm shadow-slate-900/5 backdrop-blur-xl after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-fuchsia-400 after:to-transparent sm:px-8 lg:relative lg:flex-nowrap">
      {/* Center */}
      <div className="order-last flex w-full items-center justify-center gap-1 overflow-x-auto rounded-full bg-slate-100 p-1 ring-1 ring-slate-200 lg:absolute lg:left-1/2 lg:order-none lg:w-auto lg:-translate-x-1/2">
        <Link to="/games" className={linkStyle}>
          Games
        </Link>
        <Link
          to="/tools"
          className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-1.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition-all duration-200 hover:shadow-fuchsia-500/50 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 focus-visible:ring-offset-2 active:scale-95"
        >
          Tools
        </Link>
        <Link to="/tools/drill" className={linkStyle}>
          Drill
        </Link>
        <Link to="/tools/hammer" className={linkStyle}>
          Hammer
        </Link>
        <Link to="/tools/ladder" className={linkStyle}>
          Ladder
        </Link>
      </div>

    </nav>
  );
}