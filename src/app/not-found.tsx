import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="mt-4 text-muted-foreground">
        This page doesn&apos;t exist. Maybe the form you&apos;re looking for hasn&apos;t been
        added yet.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-full border border-border px-5 text-sm font-medium transition-colors hover:bg-accent"
        >
          Go Home
        </Link>
        <Link
          href="/forms"
          className="inline-flex h-10 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-all hover:opacity-90"
        >
          Browse Forms
        </Link>
      </div>
    </div>
  );
}
