import BaseDirectories from "@/baseDir/baseDirectories";
import { Link, useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen flex items-center justify-center bg-brand-surface px-4">
      <div className="max-w-md text-center">
        <Link to="/" className="inline-block mb-8" aria-label="Loadstone home">
          <img
            src={`${BaseDirectories.LOGOS_DIR}/brand.png`}
            alt=""
            className="mx-auto h-12 w-auto"
          />
        </Link>

        <p className="text-sm font-semibold text-brand-purple">Error 404</p>
        <h1 className="mt-2 text-4xl font-bold text-brand-ink text-balance">
          We can’t find that page
        </h1>
        <p className="mt-4 text-base text-gray-600">
          The link may be out of date or mistyped. Head back to the home page or
          return to where you were.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-purple px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-dark"
          >
            Go to home page
          </Link>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-purple/30 px-6 text-sm font-semibold text-brand-purple transition-colors hover:bg-brand-purple/5"
          >
            Go back
          </button>
        </div>
      </div>
    </main>
  );
}
