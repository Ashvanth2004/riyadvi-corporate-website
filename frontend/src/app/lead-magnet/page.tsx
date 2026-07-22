export default function LeadMagnetPage() {
  return (
    <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Lead Magnet</p>
        <h1 className="text-4xl font-semibold sm:text-5xl">Software Project Planning Guide</h1>
        <p className="text-lg text-slate-300">
          A practical guide for founders and teams who want to shape a clear, confident software roadmap before they begin building.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-semibold text-white">What’s inside</h2>
        <ul className="mt-4 space-y-3 text-slate-300">
          <li>• Discovery questions to clarify the product vision</li>
          <li>• Scope and prioritization framework</li>
          <li>• Delivery planning and team alignment checklist</li>
          <li>• Cost, timeline, and launch considerations</li>
        </ul>
        <a href="/" className="mt-6 inline-flex rounded-full bg-[#d4af37] px-5 py-3 font-semibold text-black transition hover:bg-[#f3c549]">
          Download Guide
        </a>
      </div>
    </section>
  );
}
