import { projects } from '@/data/site';

export default function PortfolioPage() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Portfolio</p>
        <h1 className="text-4xl font-semibold sm:text-5xl">Selected work that combines design craft, smart strategy, and business impact.</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.slug} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-[#f7d775]">{project.client}</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{project.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">{project.summary}</p>
            <div className="mt-5 rounded-2xl border border-[#d4af37]/30 bg-[#d4af37]/10 p-4 text-sm text-[#f7d775]">
              <p className="font-semibold">Result</p>
              <p className="mt-2">{project.result}</p>
            </div>
            <div className="mt-4 text-sm text-slate-400">
              <span className="font-semibold text-slate-200">Tools used:</span> {project.tools.join(', ')}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
