





 function Home(){
  return (
    <>
    <h1>this is Home pages</h1>
    </>
  )
}

export default Home;








// import { ChevronDown, Dices, Music2, Tent, Wrench } from "lucide-react";

// const items = [
//   { name: "Bosch hammer drill", owner: "Rahul Bisht", distance: "0.8 km away", price: "₹80", type: "tool", availability: "Available now", free: false },
//   { name: "4-person camping tent", owner: "Neha Joshi", distance: "1.6 km away", price: "₹150", type: "outdoor", availability: "Available now", free: false },
//   { name: "Catan board game", owner: "Aman Rawat", distance: "2.1 km away", price: "", type: "game", availability: "Available now", free: true },
//   { name: "Acoustic guitar", owner: "Priya Negi", distance: "3.4 km away", price: "₹100", type: "music", availability: "Back on 28 Nov", free: false },
//   { name: "Aluminium ladder, 8 ft", owner: "Karan Mehta", distance: "1.2 km away", price: "", type: "tool", availability: "Available now", free: true },
//   { name: "Trekking poles, pair", owner: "Sunita Pant", distance: "4.8 km away", price: "₹40", type: "outdoor", availability: "Available now", free: false },
//   { name: "Ukulele with gig bag", owner: "Dev Arora", distance: "2.7 km away", price: "₹60", type: "music", availability: "Available now", free: false },
//   { name: "Pressure washer", owner: "Mohit Tiwari", distance: "5.3 km away", price: "₹200", type: "tool", availability: "Back on 25 Nov", free: false },
// ];

// function ItemIcon({ type }: { type: string }) {
//   const props = { className: "h-10 w-10", strokeWidth: 1.65 };
//   if (type === "outdoor") return <Tent {...props} className="h-10 w-10 text-[#477438]" />;
//   if (type === "game") return <Dices {...props} className="h-10 w-10 text-[#65539a]" />;
//   if (type === "music") return <Music2 {...props} className="h-10 w-10 text-[#a36d32]" />;
//   return <Wrench {...props} className="h-10 w-10 text-[#4d6870]" />;
// }

// export default function Home() {
//   return (
//     <section className="mx-auto w-full max-w-[1050px]">
//       <div className="mb-5 flex items-end justify-between gap-4">
//         <div>
//           <h1 className="text-[22px] font-bold leading-tight text-[#1d2433]">Available near you</h1>
//           <p className="mt-1 text-sm text-slate-500">8 items within 10 km</p>
//         </div>
//         <button
//           type="button"
//           className="flex h-10 shrink-0 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
//         >
//           Nearest first
//           <ChevronDown className="h-4 w-4" />
//         </button>
//       </div>

//       <div className="grid grid-cols-1 gap-x-3 gap-y-7 sm:grid-cols-2 xl:grid-cols-4">
//         {items.map((item) => (
//           <article key={item.name} className="min-w-0">
//             <div className="relative flex h-[156px] items-center justify-center rounded-lg bg-[#f7f9fa]">
//               {item.free && (
//                 <span className="absolute left-2.5 top-2.5 rounded-full bg-[#e8dff7] px-2.5 py-1 text-[10px] font-medium text-[#665484]">
//                   Free
//                 </span>
//               )}
//               <ItemIcon type={item.type} />
//             </div>
//             <div className="pt-3">
//               <div className="flex items-start justify-between gap-2">
//                 <h2 className="truncate text-[13px] font-bold text-[#1d2433]">{item.name}</h2>
//                 <p className="shrink-0 text-[13px] font-bold text-[#1d2433]">
//                   {item.price || "Free"}
//                   {item.price && <span className="ml-1 font-normal text-slate-400">/day</span>}
//                 </p>
//               </div>
//               <div className="mt-1.5 flex justify-between gap-2 text-[11px] text-slate-500">
//                 <span className="truncate">{item.owner}</span>
//                 <span className="shrink-0">{item.distance}</span>
//               </div>
//               <p className={`mt-2.5 flex items-center gap-1.5 text-[11px] font-medium ${
//                 item.availability.startsWith("Back")
//                   ? "text-[#d27a27]"
//                   : "text-[#08705f]"
//               }`}>
//                 <span className={`h-1.5 w-1.5 rounded-full ${
//                   item.availability.startsWith("Back") ? "bg-[#e39b32]" : "bg-[#08705f]"
//                 }`} />
//                 {item.availability}
//               </p>
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }