"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { projects, services, testimonials } from "@/data/site";

const serviceHighlights = [
  "Web Development",
  "App Development",
  "Digital Marketing",
  "AR/VR",
  "3D Modeling",
  "UI/UX Design",
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/30 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Riyadvi Software Technologies</p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
          >
            Custom Software & Digital Solutions to Grow Your Business
          </motion.h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-300">
            Web & App Development, UI/UX Design, and Business Strategy tailored to your needs — built to feel premium and perform with purpose.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="rounded-full bg-[#d4af37] px-6 py-3 font-semibold text-black transition hover:bg-[#f3c549]">
              Book a Free Consultation
            </Link>
            <Link href="/lead-magnet" className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-[#d4af37]/40 hover:text-[#d4af37]">
              Download Planning Guide
            </Link>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-[#d4af37]/25 bg-black/40 p-6 backdrop-blur">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.25em] text-[#f7d775]">Specialties</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {serviceHighlights.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          { label: "Founded", value: "2021" },
          { label: "Business health checkups", value: "Included" },
          { label: "End-to-end delivery", value: "Always" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
            <p className="text-3xl font-semibold text-[#d4af37]">{stat.value}</p>
            <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Services</p>
            <h2 className="text-3xl font-semibold">Solution-first services for modern teams.</h2>
          </div>
          <Link href="/services" className="text-sm text-slate-300 hover:text-[#d4af37]">
            View all
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.slug} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-white/10 bg-[#d4af37]/10 p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-[#f7d775]">Lead Magnet</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Download the Software Project Planning Guide</h2>
          <p className="mt-4 text-slate-300">
            A practical framework to clarify scope, priorities, and the right delivery approach before you invest in a build.
          </p>
          <Link href="/lead-magnet" className="mt-6 inline-flex rounded-full bg-[#d4af37] px-5 py-3 font-semibold text-black transition hover:bg-[#f3c549]">
            Get the Guide
          </Link>
        </div>
        <div className="space-y-4">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-lg text-slate-200">“{item.quote}”</p>
              <footer className="mt-4 text-sm text-slate-400">
                {item.name} · {item.title}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Portfolio</p>
            <h2 className="text-3xl font-semibold">Selected work with measurable outcomes.</h2>
          </div>
          <Link href="/portfolio" className="text-sm text-slate-300 hover:text-[#d4af37]">
            View portfolio
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article key={project.slug} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-[#f7d775]">{project.client}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{project.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
