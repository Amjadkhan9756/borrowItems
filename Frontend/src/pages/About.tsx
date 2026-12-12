import {
  ArrowRight,
  BadgeIndianRupee,
  BookOpen,
  Camera,
  CircleCheck,
  Gamepad2,
  HandHeart,
  Laptop,
  MapPin,
  Recycle,
  Search,
  Share2,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";

const listingFeatures = [
  {
    icon: Camera,
    title: "Clear item listings",
    description:
      "Add a photo, description, condition, availability, and pickup location so people know what to expect.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Flexible pricing",
    description:
      "Set a price per day, week, or month, and choose whether you prefer payment in person or online.",
  },
  {
    icon: Search,
    title: "Explore by category",
    description:
      "Browse useful things such as tools, gadgets, games, laptops, cameras, books, and more.",
  },
  {
    icon: Share2,
    title: "Share within your community",
    description:
      "Make better use of things you already own and help someone nearby get what they need.",
  },
];

const borrowingSteps = [
  {
    number: "01",
    title: "Find something useful",
    description:
      "Browse available listings and check the item details, price, availability, and pickup location.",
  },
  {
    number: "02",
    title: "Agree on the details",
    description:
      "Get in touch with the owner to confirm dates, pickup and return arrangements, and payment expectations.",
  },
  {
    number: "03",
    title: "Borrow, enjoy, return",
    description:
      "Take good care of the item, use it for the agreed period, and return it as arranged.",
  },
];

const lendingSteps = [
  {
    number: "01",
    title: "Choose an item to share",
    description:
      "Think of useful things you own but do not need every day: tools, books, electronics, or hobby gear.",
  },
  {
    number: "02",
    title: "Create your listing",
    description:
      "Add a photo and helpful details, set a price and time period, and select availability and payment preference.",
  },
  {
    number: "03",
    title: "Coordinate with the borrower",
    description:
      "Confirm the handoff, how long the item will be used, and when and where it should be returned.",
  },
];

function About() {
  return (
    <div className="metallic-page min-h-[60vh] px-4 py-8 text-[#e7f2ef] sm:px-8 sm:py-12">
      <div className="mx-auto max-w-[1160px]">
        <section
          aria-labelledby="about-title"
          className="relative mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-[#1c302c] pb-7 sm:mb-10 sm:pb-8"
        >
          <div className="relative z-10 max-w-3xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#55ddc1]">
              Neighbourhood sharing, made practical
            </p>
            <h1
              id="about-title"
              className="max-w-2xl font-serif text-3xl tracking-tight text-[#f0f7f5] sm:text-4xl"
            >
              Good things are better when they’re shared.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#9aa8a3] sm:text-base">
              BorrowItems is a community marketplace for sharing useful items.
              Borrow what you need for a project or occasion, or list something
              you own so it can help a neighbour instead of sitting unused.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/items"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#55ddc1] px-5 text-sm font-semibold text-[#08231d] transition-colors hover:bg-[#7aecd2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55ddc1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e1715]"
              >
                Explore items <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/additem"
                className="inline-flex min-h-11 items-center rounded-lg border border-[#31554b] px-5 text-sm font-semibold text-[#dce8e2] transition-colors hover:bg-[#172622] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55ddc1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e1715]"
              >
                Share an item
              </Link>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute right-0 top-1/2 hidden h-48 w-48 -translate-y-1/2 rounded-full border border-[#20332e] lg:block"
          >
            <div className="absolute inset-6 rounded-full border border-[#20332e]" />
            <HandHeart className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-[#55ddc1]/20" />
          </div>
        </section>

        <section aria-labelledby="purpose-title" className="grid gap-8 py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:py-20">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#55ddc1]">
              Why BorrowItems?
            </p>
            <h2 id="purpose-title" className="max-w-sm font-serif text-3xl leading-tight text-[#f0f7f5] sm:text-4xl">
              Access what you need. Waste a little less.
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-[#a1afaa] sm:text-base">
            <p>
              Many things are only needed once in a while: a drill for a quick
              repair, a camera for a trip, or a book for a class. BorrowItems
              makes it easier to find those things in your community rather
              than buying every item yourself.
            </p>
            <p>
              Owners can give their belongings more use, set their own listing
              terms, and potentially earn extra income. Borrowers can discover
              practical options nearby and arrange directly with the owner.
            </p>
          </div>
        </section>

        <section aria-labelledby="features-title" className="border-t border-[#1c302c] py-14 lg:py-16">
          <div className="mb-8 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#55ddc1]">
              Built for sharing
            </p>
            <h2 id="features-title" className="font-serif text-3xl text-[#f0f7f5] sm:text-4xl">
              What you can do on BorrowItems
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#9aa8a3] sm:text-base">
              A straightforward place to discover useful items and make your
              own things available to others.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {listingFeatures.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#20332e] bg-[#101a18] p-5"
              >
                <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#172622] text-[#55ddc1]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="font-semibold text-[#edf5f2]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#9aa8a3]">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="categories-title" className="py-8 lg:py-12">
          <div className="grid items-center gap-8 rounded-[1.75rem] border border-[#20332e] bg-[#0e1715] p-6 sm:p-9 md:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#55ddc1]">
                From everyday essentials to special projects
              </p>
              <h2 id="categories-title" className="font-serif text-2xl text-[#edf7f4] sm:text-3xl">
                What can you find or share?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#9aa8a3]">
                Explore categories including tools, gadgets, games, mobile
                phones, laptops, cameras, headphones, watches, books, chargers,
                PCs, printers, TVs, and other useful items.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-medium text-[#a8c9bc]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#172622] px-3 py-2"><Wrench className="h-3.5 w-3.5 text-[#55ddc1]" /> Tools</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#172622] px-3 py-2"><Laptop className="h-3.5 w-3.5 text-[#55ddc1]" /> Tech</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#172622] px-3 py-2"><Gamepad2 className="h-3.5 w-3.5 text-[#55ddc1]" /> Games</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#172622] px-3 py-2"><BookOpen className="h-3.5 w-3.5 text-[#55ddc1]" /> Books</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="how-to-borrow-title" className="grid gap-10 py-14 lg:grid-cols-2 lg:gap-14 lg:py-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#55ddc1]">
              For borrowers
            </p>
            <h2 id="how-to-borrow-title" className="font-serif text-3xl text-[#f0f7f5] sm:text-4xl">
              Borrow in three simple steps
            </h2>
            <div className="mt-7 space-y-6">
              {borrowingSteps.map((step) => (
                <article key={step.number} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#172622] text-xs font-semibold text-[#55ddc1]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#edf5f2]">{step.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#9aa8a3]">{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#55ddc1]">
              For owners
            </p>
            <h2 className="font-serif text-3xl text-[#f0f7f5] sm:text-4xl">
              Share what you already have
            </h2>
            <div className="mt-7 space-y-6">
              {lendingSteps.map((step) => (
                <article key={step.number} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#172622] text-xs font-semibold text-[#55ddc1]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#edf5f2]">{step.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#9aa8a3]">{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="share-responsibly-title" className="rounded-[1.75rem] border border-[#20332e] bg-[#101a18] px-6 py-8 shadow-sm sm:px-9 sm:py-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#172622] text-[#55ddc1]">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <h2 id="share-responsibly-title" className="font-serif text-2xl text-[#edf7f4] sm:text-3xl">
                Make every handoff a good one
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-[#9aa8a3] sm:text-base">
                Read the listing carefully and confirm the price, dates, pickup,
                return, and payment details with the other person before
                committing. Be honest about an item’s condition, handle it
                carefully, and return it on time. BorrowItems helps people
                discover and list items; agree on the arrangements directly
                with the other member.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[1.75rem] border border-[#1c3e36] bg-[#0e1a17] px-6 py-8 sm:flex-row sm:items-center sm:px-9">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[#55ddc1]">
              <Recycle className="h-4 w-4" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em]">Use more. Buy less.</p>
            </div>
            <h2 className="font-serif text-2xl text-[#edf7f4] sm:text-3xl">
              Ready to discover what your neighbours are sharing?
            </h2>
            <p className="mt-2 text-sm text-[#9aa8a3]">
              Start browsing or give a useful item a second life.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/items"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#55ddc1] px-5 text-sm font-semibold text-[#08231d] transition-colors hover:bg-[#7aecd2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55ddc1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e1715]"
            >
              Browse items <MapPin className="h-4 w-4" />
            </Link>
            <Link
              to="/additem"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#31554b] px-5 text-sm font-semibold text-[#dce8e2] transition-colors hover:bg-[#172622] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55ddc1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e1715]"
            >
              List an item <CircleCheck className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
