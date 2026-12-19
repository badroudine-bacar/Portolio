import Link from "next/link";

export default function NotFound() {
  return (
    <main className="space-backdrop flex min-h-screen items-center justify-center p-6">
      <div className="glass-drawer max-w-md rounded-2xl border p-8 text-center">
        <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
          404 · Unmapped Coordinates
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold text-fg">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-fg-dim">
          This coordinate lies outside the latent space constellation.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-fg px-5 py-2 font-mono text-xs font-semibold text-obsidian transition-opacity hover:opacity-90"
        >
          ← Return to Constellation
        </Link>
      </div>
    </main>
  );
}
