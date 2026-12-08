
export default function YourItems() {
    return (
        <section
            aria-labelledby="your-items-title"
            className="metallic-page min-h-[60vh] px-4 py-12 text-[#f3f3f0] sm:px-8 sm:py-16"
        >
            <div className="mx-auto max-w-[960px] text-center">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#b7c0b1]">
                    Your listings
                </p>
                <h1
                    id="your-items-title"
                    className="font-serif text-3xl font-normal tracking-tight text-[#f4f4f1] sm:text-4xl"
                >
                    Your items
                </h1>
            </div>
        </section>
    );
}

