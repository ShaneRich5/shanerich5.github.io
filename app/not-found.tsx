import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Not found</h1>
      <p className="mt-3 text-muted">
        That page does not exist, or it moved.
      </p>
      <p className="mt-8 text-sm">
        <Link href="/posts" className="text-accent hover:underline">
          Browse the writing
        </Link>
      </p>
    </main>
  );
}
