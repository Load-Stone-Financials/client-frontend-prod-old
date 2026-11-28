import { Link } from "react-router-dom";

export default function NewsCard({
  category,
  date,
  headline,
  excerpt,
  readTime,
  image,
  imageAlt = "",
}: {
  id?: string;
  category: string;
  date: string;
  headline: string;
  excerpt?: string;
  readTime: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-brand-line/70 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(23_11_54/0.35)]" data-reveal="">
      <div className="aspect-[16/10] overflow-hidden bg-brand-surface">
        {image && (
          <img
            loading="lazy"
            decoding="async"
            src={image}
            alt={imageAlt}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-sm text-brand-body">
          <span className="font-semibold text-brand-purple">{category}</span>
          <span aria-hidden="true">·</span>
          <time>{date}</time>
          <span aria-hidden="true">·</span>
          <span>{readTime}</span>
        </p>
        <h2 className="mt-3 font-display text-xl font-bold leading-snug text-brand-ink">
          <Link to="/news" className="after:absolute after:inset-0 after:content-['']">
            {headline}
          </Link>
        </h2>
        {excerpt && <p className="mt-3 leading-relaxed text-brand-body">{excerpt}</p>}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-semibold text-brand-purple" aria-hidden="true">
          Read article
          <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </article>
  );
}
