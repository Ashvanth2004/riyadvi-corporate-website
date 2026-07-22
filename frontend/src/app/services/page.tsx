import Link from 'next/link';
import { services } from '@/data/site';

export default function ServicesPage() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Services</p>
        <h1 className="text-4xl font-semibold sm:text-5xl">Solution-first services for product, growth, and digital experience.</h1>
        <p className="text-lg text-slate-300">
          Whether you are launching a new digital product or modernizing an existing offering, we shape each engagement around real business outcomes and a premium client experience.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-[#d4af37]/50"
          >
            <h2 className="text-2xl font-semibold text-white">{service.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-400">
              {service.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
          </Link>
        ))}
      </div>
    </section>
  );
}
