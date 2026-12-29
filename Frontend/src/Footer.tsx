
// import { ArrowRight, Leaf } from "lucide-react";
// import { Link } from "react-router-dom";

// const steps = [
//   {
//     number: "01",
//     title: "Discover an item",
//     description: "Explore available items shared by people in your community.",
//   },
//   {
//     number: "02",
//     title: "Coordinate with the owner",
//     description: "Connect directly and agree on a convenient pickup time.",
//   },
//   {
//     number: "03",
//     title: "Borrow and return",
//     description: "Use the item responsibly, then return it in the agreed condition.",
//   },
// ];

// function Footer() {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="borrow-footer bg-[#f7f6f1] px-4 pb-5 pt-10 sm:px-8 lg:px-10 lg:pb-6 lg:pt-12">
//       <section
//         aria-labelledby="how-title"
//         className="borrow-footer-panel mx-auto max-w-[1240px] overflow-hidden rounded-[1.75rem] bg-[#254331] px-6 py-10 text-[#f4f3ec] sm:px-10 lg:px-14 lg:py-14"
//       >
//         <div className="borrow-footer-heading flex flex-wrap items-end justify-between gap-5">
//           <div>
//             <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8c5a9]">
//               Simple, responsible sharing
//             </p>
//             <h2 id="how-title" className="font-serif text-3xl sm:text-4xl">
//               How BorrowItems works
//             </h2>
//           </div>
//           <Link
//             to="/additem"
//             className="borrow-footer-cta inline-flex items-center gap-2 border-b border-[#b8c5a9] pb-1 text-sm font-semibold text-[#edf1e7] transition-colors hover:border-white hover:text-white"
//           >
//             Start sharing <ArrowRight className="h-4 w-4" />
//           </Link>
//         </div>
//         <div className="borrow-footer-steps mt-9 grid gap-8 md:grid-cols-3 md:gap-10">
//           {steps.map((step) => (
//             <article key={step.number} className="borrow-footer-step border-t border-white/20 pt-5">
//               <span className="borrow-footer-step-number font-serif text-2xl italic text-[#c7d2b9]">
//                 {step.number}
//               </span>
//               <h3 className="mt-4 text-base font-semibold text-white">{step.title}</h3>
//               <p className="mt-2 max-w-[300px] text-sm leading-6 text-[#cbd4c4]">
//                 {step.description}
//               </p>
//             </article>
//           ))}
//         </div>
//       </section>

//       <div className="mx-auto mt-8 grid max-w-[1240px] gap-8 border-b border-[#dedfd5] pb-8 sm:grid-cols-2 lg:grid-cols-[1fr_0.65fr_0.65fr]">
//         <div className="max-w-sm">
//           <Link
//             to="/"
//             aria-label="BorrowItems home"
//             className="inline-flex items-center gap-2 text-xl font-semibold text-[#183e2e]"
//           >
//             <span className="grid h-8 w-8 place-items-center rounded-full bg-[#254331] text-[#edf1e7]">
//               <Leaf className="h-4 w-4" aria-hidden="true" />
//             </span>
//             BorrowItems
//           </Link>
//           <p className="mt-4 text-sm leading-6 text-[#69766c]">
//             A community marketplace that makes sharing useful items convenient,
//             sustainable, and accessible.
//           </p>
//         </div>

//         <nav aria-label="Explore links">
//           <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#526454]">
//             Explore
//           </h3>
//           <ul className="mt-4 space-y-3 text-sm">
//             <li>
//               <Link className="text-[#69766c] transition-colors hover:text-[#254331]" to="/items">
//                 Browse items
//               </Link>
//             </li>
//             <li>
//               <Link className="text-[#69766c] transition-colors hover:text-[#254331]" to="/about">
//                 About us
//               </Link>
//             </li>
//             <li>
//               <Link className="text-[#69766c] transition-colors hover:text-[#254331]" to="/additem">
//                 Share an item
//               </Link>
//             </li>
//           </ul>
//         </nav>

//         <nav aria-label="Account links">
//           <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#526454]">
//             Account
//           </h3>
//           <ul className="mt-4 space-y-3 text-sm">
//             <li>
//               <Link className="text-[#69766c] transition-colors hover:text-[#254331]" to="/profile">
//                 My profile
//               </Link>
//             </li>
//             <li>
//               <Link className="text-[#69766c] transition-colors hover:text-[#254331]" to="/youritems">
//                 My items
//               </Link>
//             </li>
//             <li>
//               <Link className="text-[#69766c] transition-colors hover:text-[#254331]" to="/saved">
//                 Saved items
//               </Link>
//             </li>
//           </ul>
//         </nav>
//       </div>

//       <div className="mx-auto flex max-w-[1240px] flex-col gap-2 pt-5 text-xs text-[#7a837b] sm:flex-row sm:items-center sm:justify-between">
//         <p>&copy; {currentYear} BorrowItems. All rights reserved.</p>
//         <p>Built for a more sustainable community.</p>
//       </div>
//     </footer>
//   );
// }

// export default Footer;

export function Footer(){
  return(
    <>
    <h1>Footer </h1>
    </>
  )
}