import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-2xl font-bold text-stone-900">Not found</h1>
        <p className="text-sm text-stone-500">
          This wireframe doesn&apos;t exist or has been removed.
        </p>
        <Link
          href="/"
          className="text-sm font-medium text-stone-600 hover:text-stone-900"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
