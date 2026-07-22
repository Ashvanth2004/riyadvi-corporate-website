export default function AboutPage() {
  return (
    <section className="space-y-8">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">About</p>
          <h1 className="text-4xl font-semibold sm:text-5xl">Founded in 2021, Riyadvi builds thoughtful digital experiences that feel premium and perform with purpose.</h1>
          <p className="text-lg text-slate-300">
            We are a strategy-led digital partner helping founders and organizations turn business challenges into polished products, websites, and growth systems.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-4xl font-semibold text-[#d4af37]">2021</p>
              <p className="mt-2 text-sm text-slate-400">Founded with a focus on premium digital execution</p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-[#d4af37]">100%</p>
              <p className="mt-2 text-sm text-slate-400">Boutique, senior-led collaboration</p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-[#d4af37]">Awarded</p>
              <p className="mt-2 text-sm text-slate-400">Star of Excellence Award of 2021</p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-[#d4af37]">24/7</p>
              <p className="mt-2 text-sm text-slate-400">Support mindset from launch to scale</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Vision</h2>
          <p className="mt-3 text-slate-300">To help businesses unlock growth through clear strategy, elegant execution, and technology that feels effortless.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Mission</h2>
          <p className="mt-3 text-slate-300">To design and build digital solutions that are thoughtful, scalable, and deeply aligned with real commercial goals.</p>
        </div>
      </div>
    </section>
  );
}
