
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "Find what you need",
    description: "Browse useful things shared by people in your neighborhood.",
  },
  {
    number: "02",
    title: "Arrange a pickup",
    description: "Connect with the owner and agree on a convenient time.",
  },
  {
    number: "03",
    title: "Use it, then return",
    description: "Enjoy it for as long as you need and bring it back on time.",
  },
];

function Footer() {
  return (
    <footer className="borrow-footer bg-[#f7f6f1] px-4 py-10 sm:px-8 lg:px-10 lg:py-12">
      <section
        aria-labelledby="how-title"
        className="borrow-footer-panel mx-auto max-w-[1240px] overflow-hidden rounded-[1.75rem] bg-[#254331] px-6 py-10 text-[#f4f3ec] sm:px-10 lg:px-14 lg:py-14"
      >
        <div className="borrow-footer-heading flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8c5a9]">
              Sharing made simple
            </p>
            <h2 id="how-title" className="font-serif text-3xl sm:text-4xl">
              How BorrowItems works
            </h2>
          </div>
          <Link
            to="/additem"
            className="borrow-footer-cta inline-flex items-center gap-2 pb-1 text-sm font-medium text-[#e2e8d8] hover:text-white"
          >
            Start sharing <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="borrow-footer-steps mt-9 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((step) => (
            <article key={step.number} className="borrow-footer-step border-t border-white/20 pt-5">
              <span className="borrow-footer-step-number font-serif text-2xl italic text-[#c7d2b9]">
                {step.number}
              </span>
              <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 max-w-[300px] text-sm leading-6 text-[#c7cec1]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </footer>
  );
}

export default Footer;