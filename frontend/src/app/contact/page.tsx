"use client";

import Link from 'next/link';
import { FormEvent, useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setMessage('');

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    if (!payload.name || !payload.email || !payload.message) {
      setStatus('error');
      setMessage('Please complete the name, email, and message fields.');
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setMessage(result.message || 'Thanks! Your message has been received successfully.');
        event.currentTarget.reset();
      } else {
        setStatus('error');
        setMessage(result.error || 'Something went wrong.');
      }
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again later.');
    }
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Contact</p>
        <h1 className="text-4xl font-semibold sm:text-5xl">Let’s design your next growth chapter.</h1>
        <p className="text-lg text-slate-300">
          Share your goals and we will define the right solution path, from product planning and design to development and launch.
        </p>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
          <p className="font-semibold text-white">hello@riyadvi.dev</p>
          <p className="mt-2">Available worldwide for consultation calls and partnership conversations.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-[#f7d775]">Fastest path to a reply</p>
          <p className="mt-2 text-slate-300">Book a consultation, start a chat, or send us your project brief directly.</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="name" required className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none" placeholder="Name" />
              <input name="email" type="email" required className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none" placeholder="Email" />
            </div>
            <input name="company" className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none" placeholder="Company" />
            <textarea name="message" required className="min-h-32 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none" placeholder="Tell us about your project" />
            <button disabled={status === 'sending'} className="rounded-full bg-[#d4af37] px-6 py-3 font-semibold text-black transition hover:bg-[#f3c549] disabled:opacity-60">
              {status === 'sending' ? 'Sending...' : 'Send Inquiry'}
            </button>
            {message ? <p className={`text-sm ${status === 'success' ? 'text-[#f7d775]' : 'text-rose-300'}`}>{message}</p> : null}
          </form>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-sm uppercase tracking-[0.25em] text-[#f7d775]">Booking & Chat</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full border border-[#d4af37]/30 px-4 py-2 text-sm text-[#f7d775]">Book a Calendly call</Link>
            <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="rounded-full border border-[#d4af37]/30 px-4 py-2 text-sm text-[#f7d775]">Open WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
