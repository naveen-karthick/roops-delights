import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-content px-margin-mobile text-center py-16">
      <h1 className="font-headline-lg text-primary mb-4">Page Not Found</h1>
      <p className="font-body-md text-on-surface-variant mb-8">
        Sorry, we couldn&apos;t find what you&apos;re looking for.
      </p>
      <Link
        href="/"
        className="inline-block bg-primary text-on-primary px-8 py-3 rounded-xl font-label-lg"
      >
        Go Home
      </Link>
    </div>
  );
}
