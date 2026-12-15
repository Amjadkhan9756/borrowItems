import { useRef } from "react";
import type { CSSProperties, MouseEvent } from "react";
import { Link, useNavigate } from 'react-router-dom';

interface SignOutProps {
  onSignOut?: () => void;
}

const MAX_TILT = 10; // degrees

/* Full class strings so Tailwind can detect them */
const COLORS = {
  indigo:
    "border-indigo-400/50 bg-indigo-400/15 shadow-[inset_0_0_24px_rgba(129,140,248,0.35)]",
  fuchsia:
    "border-fuchsia-400/50 bg-fuchsia-400/15 shadow-[inset_0_0_24px_rgba(232,121,249,0.35)]",
  cyan: "border-cyan-400/50 bg-cyan-400/15 shadow-[inset_0_0_24px_rgba(34,211,238,0.35)]",
  emerald:
    "border-emerald-400/50 bg-emerald-400/15 shadow-[inset_0_0_24px_rgba(52,211,153,0.35)]",
  amber:
    "border-amber-400/50 bg-amber-400/15 shadow-[inset_0_0_24px_rgba(251,191,36,0.3)]",
  rose: "border-rose-400/50 bg-rose-400/15 shadow-[inset_0_0_24px_rgba(251,113,133,0.35)]",
} as const;

/* Background cubes: size (px), position (%), spin/float duration (s), delay (s) */
const CUBES: {
  size: number;
  top: number;
  left: number;
  spin: number;
  float: number;
  delay: number;
  color: keyof typeof COLORS;
}[] = [
    { size: 90, top: 8, left: 10, spin: 26, float: 7, delay: 0, color: "indigo" },
    { size: 50, top: 22, left: 78, spin: 18, float: 6, delay: -3, color: "fuchsia" },
    { size: 130, top: 62, left: 6, spin: 34, float: 9, delay: -5, color: "cyan" },
    { size: 70, top: 70, left: 70, spin: 22, float: 8, delay: -2, color: "amber" },
    { size: 36, top: 12, left: 48, spin: 16, float: 5, delay: -4, color: "emerald" },
    { size: 100, top: 48, left: 88, spin: 30, float: 10, delay: -7, color: "rose" },
    { size: 44, top: 84, left: 40, spin: 20, float: 6, delay: -1, color: "indigo" },
  ];

const FACES = [
  "rotateY(0deg)",
  "rotateY(180deg)",
  "rotateY(90deg)",
  "rotateY(-90deg)",
  "rotateX(90deg)",
  "rotateX(-90deg)",
];

function Cube({
  size,
  top,
  left,
  spin,
  float,
  delay,
  color,
}: (typeof CUBES)[number]) {
  const half = size / 2;
  const wrapperStyle: CSSProperties = {
    top: `${top}%`,
    left: `${left}%`,
    width: size,
    height: size,
    animation: `signout-float ${float}s ease-in-out ${delay}s infinite`,
  };
  const spinStyle: CSSProperties = {
    transformStyle: "preserve-3d",
    animation: `signout-spin ${spin}s linear ${delay}s infinite`,
  };

  return (
    <div className="absolute" style={wrapperStyle}>
      <div className="relative h-full w-full" style={spinStyle}>
        {FACES.map((face) => (
          <div
            key={face}
            className={`absolute inset-0 border ${COLORS[color]}`}
            style={{ transform: `${face} translateZ(${half}px)` }}
          />
        ))}
      </div>
    </div>
  );
}

function SignOut({ onSignOut }: SignOutProps) {
  const navigate = useNavigate();

  const cardRef = useRef<HTMLElement>(null);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    onSignOut?.();
    navigate('/home');
  };

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transition = "transform 80ms ease-out";
    card.style.transform = `rotateX(${-y * MAX_TILT}deg) rotateY(${x * MAX_TILT}deg)`;
  };

  const handleLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "transform 400ms ease-out";
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  return (
    <main
      className="signout-page relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4"
      style={{ perspective: "1000px", colorScheme: "dark" }}
    >
      <style>{`
        @keyframes signout-spin {
          from { transform: rotateX(0deg) rotateY(0deg); }
          to { transform: rotateX(360deg) rotateY(360deg); }
        }
        @keyframes signout-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-28px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .signout-bg * { animation: none !important; }
        }
      `}</style>

      {/* Colour glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-fuchsia-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"
      />

      {/* Animated 3D background */}
      <div
        aria-hidden="true"
        className="signout-bg pointer-events-none absolute inset-0"
        style={{ perspective: "1200px" }}
      >
        {CUBES.map((cube) => (
          <Cube key={`${cube.top}-${cube.left}`} {...cube} />
        ))}
      </div>

      <section
        ref={cardRef}
        aria-labelledby="signout-title"
        className="relative z-10 w-full max-w-sm overflow-hidden rounded-3xl border border-indigo-400/20 bg-slate-900/90 p-8 text-center shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8),0_0_60px_-10px_rgba(99,102,241,0.35),0_12px_0_-4px_#1e1b4b] backdrop-blur-md"
        onMouseLeave={handleLeave}
        onMouseMove={handleMove}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Colour stripe */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500"
        />

        {/* Floating 3D icon */}
        <div
          aria-hidden="true"
          className="mx-auto mb-6 mt-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-indigo-600 text-white shadow-[0_8px_0_0_#3730a3,0_18px_30px_-6px_rgba(129,140,248,0.55)]"
          style={{ transform: "translateZ(60px)" }}
        >
          <svg
            className="h-8 w-8 drop-shadow"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="m16 17 5-5-5-5" />
            <path d="M21 12H9" />
          </svg>
        </div>

        <div style={{ transform: "translateZ(30px)" }}>
          <h1
            id="signout-title"
            className="bg-gradient-to-r from-indigo-300 to-fuchsia-300 bg-clip-text text-2xl font-semibold tracking-tight text-transparent"
          >
            Sign out
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            You&rsquo;ll need to sign in again to get back into your account.
          </p>
        </div>

        {/* Pressable 3D button */}
        <div className="mt-8" style={{ transform: "translateZ(40px)" }}>
          <button
            className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_6px_0_0_#3730a3,0_14px_28px_-6px_rgba(129,140,248,0.5)] transition-[transform,box-shadow,filter] duration-100 hover:brightness-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 active:translate-y-1.5 active:shadow-[0_0_0_0_#3730a3,0_4px_8px_-4px_rgba(129,140,248,0.5)] motion-reduce:transition-none"
            onClick={handleSignOut}
            type="button"
          >
            Sign out
          </button>
        </div>
      </section>
    </main>
  );
}

export default SignOut;