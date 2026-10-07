import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-24 text-center">
      <div className="max-w-md">
        <p className="text-sm font-bold uppercase text-aqua">404</p>
        <h1 className="mt-4 text-4xl font-black text-ink">This path is not mapped yet.</h1>
        <p className="mt-4 text-mist/68">The page may be added as the MrPathFinder site grows.</p>
        <Link href="/" className="mt-8 inline-flex rounded-md bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-aqua hover:text-ink">
          Return home
        </Link>
      </div>
    </main>
  );
}
