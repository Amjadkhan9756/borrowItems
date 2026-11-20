
import { NavLink } from 'react-router-dom';

export default function Profile() {
  
  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="mb-5 sm:mb-7">
        <p className="mb-1.5 text-sm font-semibold text-teal-700">Account</p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          My profile
        </h1>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
        <div className="relative h-32 overflow-hidden border-b border-teal-900/10 bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-600 sm:h-40">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[36px] border-white/10" />
          <div className="absolute bottom-[-55px] right-32 h-40 w-40 rounded-full border-[26px] border-white/10" />
        </div>

        <div className="px-5 pb-5 sm:px-8 sm:pb-8">
          <div className="-mt-12 mb-5 flex flex-col gap-4 sm:-mt-14 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-[5px] border-white bg-slate-100 text-slate-600 shadow-lg shadow-slate-900/10 sm:h-28 sm:w-28">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-11 w-11" aria-label="Profile">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 21a7 7 0 0 1 14 0" />
              </svg>
            </div>

            <NavLink
              to="/signout"
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
                <path d="M10 17l5-5-5-5M15 12H3M15 4h5v16h-5" />
              </svg>
              Sign out
            </NavLink>
          </div>

          <div className="border-b border-slate-200 pb-5 sm:pb-6">
            <h2 className="text-xl font-bold text-slate-950">
              BorrowCircle member
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your account and lending information
            </p>
          </div>

          <dl className="grid gap-3 py-5 sm:grid-cols-2 sm:gap-4 sm:py-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
              <dt className="text-sm font-medium text-slate-500">Name</dt>
              <dd className="mt-1.5 text-sm font-semibold text-slate-900">—</dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
              <dt className="text-sm font-medium text-slate-500">Email</dt>
              <dd className="mt-1.5 text-sm font-semibold text-slate-900">—</dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
              <dt className="text-sm font-medium text-slate-500">Location</dt>
              <dd className="mt-1.5 text-sm font-semibold text-slate-900">—</dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
              <dt className="text-sm font-medium text-slate-500">Member since</dt>
              <dd className="mt-1.5 text-sm font-semibold text-slate-900">—</dd>
            </div>
          </dl>

          <div className="grid gap-3 border-t border-slate-200 pt-5 sm:grid-cols-2 sm:pt-6">
            <NavLink
              to="/additem"
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50/60 hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-700 group-hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                  <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" />
                  <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-slate-900">Your items</span>
                <span className="mt-0.5 block text-xs text-slate-500">Manage items you have listed</span>
              </span>
            </NavLink>
            <NavLink
              to="/yourorder"
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50/60 hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-700 group-hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                  <path d="M6 2v20M18 2v20M3 6h18M3 18h18" />
                  <path d="M8 9h8v6H8z" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-slate-900">Your orders</span>
                <span className="mt-0.5 block text-xs text-slate-500">Review your borrowing activity</span>
              </span>
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
}
