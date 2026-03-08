import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="flex flex-col items-center gap-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">
          wirefast
        </h1>
        <p className="max-w-md text-stone-500">
          Describe what you want. Get an interactive structural wireframe.
          Share the link.
        </p>
        <Link
          href="/new"
          className="rounded-lg bg-stone-900 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-800"
        >
          New wireframe
        </Link>
      </div>
    </div>
  );
}
