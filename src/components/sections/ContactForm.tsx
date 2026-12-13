"use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const field = "w-full border-2 border-ink bg-paper px-4 py-3 text-ink placeholder:text-ink/45 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 10) {
      setError("Please add your name, email and a message of at least 10 characters.");
      return;
    }
    setError("");
    const text = `Hi Ishpreet!%0A%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0A%0AProject details:%0A${encodeURIComponent(message)}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 bg-paper p-6 text-ink shadow-[10px_10px_0_#101010] sm:p-8">
      <div className="mb-6 border-b border-ink/15 pb-4"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Start a conversation</span><h3 className="mt-2 font-display text-3xl uppercase">Tell me about it.</h3></div>
      <div><label htmlFor="name" className="mb-1 block text-sm font-bold">Your name</label><input id="name" name="name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" placeholder="Name" className={field} /></div>
      <div><label htmlFor="email" className="mb-1 block text-sm font-bold">Email address</label><input id="email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" placeholder="you@example.com" className={field} /></div>
      <div><label htmlFor="message" className="mb-1 block text-sm font-bold">Project details</label><textarea id="message" name="message" value={message} onChange={(e) => setMessage(e.target.value)} required minLength={10} rows={5} placeholder="A little about your idea…" className={field} /></div>
      {error && <p role="alert" className="text-sm font-bold text-brand">{error}</p>}
      <button type="submit" className="group flex w-full items-center justify-center gap-3 bg-ink px-6 py-4 font-bold text-paper transition hover:bg-[#128C7E]"><MessageCircle size={19} /> Send message on WhatsApp <span className="transition-transform group-hover:translate-x-1">↗</span></button>
      <p className="text-center text-xs text-ink/50">Opens WhatsApp with your message ready to send.</p>
    </form>
  );
}
