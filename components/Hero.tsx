export default function Hero() {
  return (
    <section id="main" className="max-w-layout mx-auto px-8 py-24">
      <div className="grid grid-cols-12 gap-8 items-center">
        <div className="col-span-7">
          <h1 className="text-hero-1 font-extrabold text-text">AI news, explained simply — for India</h1>
          <p className="mt-6 text-lg-18 text-muted max-w-[640px]">
            Daily short videos and articles about AI tools, launches and tips — simple English, quick to produce.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <button className="px-7 py-3 rounded-md bg-primary text-white font-semibold transition-shadow duration-150 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-primary/25">
              Get started
            </button>
            <a href="#features" className="inline-block px-6 py-3 rounded-full border border-gray-200 text-sm text-muted hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20">
              See features
            </a>
          </div>
        </div>

        <div className="col-span-5">
          <div className="w-full h-80 bg-surface rounded-lg border border-gray-200 flex items-center justify-center">
            <span className="text-gray-400">Hero image</span>
          </div>
        </div>
      </div>
    </section>
  );
}
