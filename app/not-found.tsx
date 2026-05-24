import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-4 md:px-10 py-20 text-center">
      <h1 className="text-headline-xl text-text-primary">404</h1>
      <p className="text-body-lg text-text-secondary mt-2">
        That page hasn&apos;t been built yet.
      </p>
      <Link
        href="/"
        className="inline-flex mt-6 h-10 px-4 items-center rounded bg-primary text-on-primary text-label-lg"
      >
        Back home
      </Link>
    </section>
  );
}
