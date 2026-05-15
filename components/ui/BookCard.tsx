import type { Book } from "@/data/books";
import { cn } from "@/lib/cn";

const coverClass: Record<Book["cover"], string> = {
  maroon: "bg-maroon text-paper",
  ink: "bg-ink text-paper",
  sage: "bg-sage text-paper",
};

interface BookCardProps {
  book: Book;
}

/**
 * Typographic "book cover" + meta + Amazon link.
 *
 * We don't pull an actual cover image — a Fraunces-set title against a
 * brand-coloured spine reads better in the editorial register and avoids any
 * cross-origin loading. The link still leads to the real Amazon listing.
 */
export function BookCard({ book }: BookCardProps) {
  return (
    <article className="grid gap-6 md:grid-cols-[200px_1fr] md:items-start">
      <a
        href={book.amazonUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${book.title} on Amazon`}
        className={cn(
          "group relative flex aspect-[2/3] flex-col justify-between p-6 transition-transform duration-500 ease-editorial hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(26,24,20,0.4)]",
          coverClass[book.cover],
        )}
      >
        <p className="font-mono text-[9px] uppercase tracking-[0.25em] opacity-70">
          Rashmi Ranjan · {book.year}
        </p>
        <div>
          <h3 className="font-display text-[28px] font-normal leading-[1.1] tracking-tight">
            {book.title}
          </h3>
          {book.subtitle && (
            <p className="mt-3 font-display text-[15px] italic opacity-85">
              {book.subtitle}
            </p>
          )}
        </div>
        <p className="self-end font-mono text-[9px] uppercase tracking-[0.18em] opacity-70">
          Amazon Kindle · {book.asin}
        </p>
      </a>

      <div>
        <p className="font-display text-[26px] font-normal leading-[1.2] text-ink">
          {book.title}
          {book.subtitle && (
            <span className="block font-display text-[18px] italic text-ink-soft">
              {book.subtitle}
            </span>
          )}
        </p>
        <p className="mt-4 font-body text-[15px] leading-relaxed text-ink-soft">
          {book.blurb}
        </p>
        {book.audience && (
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
            {book.audience}
          </p>
        )}
        <a
          href={book.amazonUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-terracotta hover:text-terracotta"
        >
          Read on Amazon
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}
