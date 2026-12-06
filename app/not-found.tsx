import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-pine-900 pt-24 text-cream">
      <div className="container-x">
        <p className="eyebrow text-gold-soft">404</p>
        <h1 className="h-display mt-4 text-5xl md:text-7xl">Ova stranica ne postoji</h1>
        <p className="mt-5 max-w-lg text-cream/75">Možda je link zastario. Vratite se na naslovnu ili pogledajte naše pakete.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-gold">
            Naslovna
          </Link>
          <Link href="/paketi" className="btn btn-ghost-light">
            Paketi
          </Link>
        </div>
      </div>
    </section>
  );
}
