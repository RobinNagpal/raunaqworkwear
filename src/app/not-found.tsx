import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-safety-600">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-navy-900">Page not found</h1>
      <p className="mt-3 text-slate-600">The page you were looking for has moved or does not exist.</p>
      <Link href="/products/" className="mt-6 inline-block rounded-lg bg-safety-500 px-5 py-3 font-bold text-white hover:bg-safety-600">
        Browse products
      </Link>
    </div>
  );
}
