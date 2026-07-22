import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '@/data/site';

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const service = services.find((item) => item.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <Link href="/services" className="text-sm text-[#d4af37] hover:text-[#f3c549]">
        ← Back to services
      </Link>
      <div className="max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Service</p>
        <h1 className="text-4xl font-semibold sm:text-5xl">{service.title}</h1>
        <p className="text-lg text-slate-300">{service.description}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Problem → Solution</h2>
          <p className="mt-4 text-slate-300">{service.problem}</p>
          <p className="mt-4 text-slate-300">{service.solution}</p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#d4af37]/10 p-8">
          <h2 className="text-2xl font-semibold text-white">Key Features</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#d4af37]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Industry Use Cases</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            {service.useCases.map((useCase) => (
              <li key={useCase}>• {useCase}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Tech Stack</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            {service.stack.map((tool) => (
              <li key={tool}>• {tool}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-3xl border border-[#d4af37]/30 bg-[#d4af37]/10 p-8">
        <h2 className="text-2xl font-semibold text-white">Ready to move forward?</h2>
        <p className="mt-3 text-slate-300">Let’s turn your ideas into a premium digital experience that feels clear, valuable, and built for growth.</p>
        <Link href="/contact" className="mt-6 inline-flex rounded-full bg-[#d4af37] px-5 py-3 font-semibold text-black transition hover:bg-[#f3c549]">
          Get a Quote
        </Link>
      </div>
    </section>
  );
}
