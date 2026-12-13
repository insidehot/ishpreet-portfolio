import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid-paper flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display text-[clamp(6rem,30vw,22rem)] leading-none text-brand">404</h1>
      <p className="font-hand text-4xl">This page got torn out of the sketchbook.</p>
      <Link href="/" className="bg-ink px-6 py-3 font-medium text-paper hover:bg-brand">Back to the portfolio</Link>
    </section>
  );
}
