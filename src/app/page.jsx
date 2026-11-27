import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12 text-center">
      <span className="inline-block bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
        Next.js App Router
      </span>
      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
        Welcome to the Home Page
      </h1>
      <p className="text-slate-600 max-w-lg mx-auto mb-8 leading-relaxed">
        This project demonstrates client-side navigation between pages using the{" "}
        <code className="bg-slate-100 text-indigo-600 px-1.5 py-0.5 rounded text-sm">
          &lt;Link&gt;
        </code>{" "}
        component without full page reloads.
      </p>
      <div className="flex justify-center gap-4">
        <Link
          href="/contact"
          className="bg-indigo-600 text-white font-medium px-6 py-3 rounded-lg shadow-sm hover:bg-indigo-700 transition-colors"
        >
          Go to Contact Page &rarr;
        </Link>
        <Link
          href="/login"
          className="bg-slate-100 text-slate-700 font-medium px-6 py-3 rounded-lg hover:bg-slate-200 transition-colors"
        >
          Go to Login &rarr;
        </Link>
      </div>
    </div>
  );
}
