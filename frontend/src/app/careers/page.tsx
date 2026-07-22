import { careers } from '@/data/site';

export default function CareersPage() {
  return (
    <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Careers</p>
        <h1 className="text-4xl font-semibold sm:text-5xl">Join a team that values craft, clarity, and momentum.</h1>
        <p className="text-lg text-slate-300">
          We are always looking for senior specialists who enjoy turning complexity into elegant product experiences and meaningful partnerships.
        </p>
      </div>

      <div className="space-y-4">
        {careers.map((career) => (
          <div key={career.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">{career.title}</h2>
                <p className="text-sm text-slate-400">{career.department} · {career.designation}</p>
                <p className="mt-1 text-sm text-slate-400">{career.location}</p>
              </div>
              <span className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 text-sm text-[#f7d775]">
                {career.type}
              </span>
            </div>
          </div>
        ))}

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Application Form</h2>
          <form className="mt-4 space-y-4">
            <input className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none" placeholder="Your Name" />
            <input className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none" placeholder="Email Address" />
            <textarea className="min-h-28 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none" placeholder="Tell us about your experience" />
            <button className="rounded-full bg-[#d4af37] px-6 py-3 font-semibold text-black transition hover:bg-[#f3c549]">
              Apply Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
