import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center bg-neutral-950 px-4 py-16 text-center text-neutral-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md">
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-100">
          404 Error
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm text-neutral-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-neutral-100 px-6 py-2.5 text-sm font-semibold text-neutral-950 shadow-lg shadow-black/40 transition-colors hover:bg-neutral-200"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
