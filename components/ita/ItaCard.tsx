import Link from 'next/link';

interface ItaCardProps {
  item: {
    id: string;
    title: string;
    detail: string;
  };
}

const ItaCard = ({ item }: ItaCardProps) => {
  return (
    <Link
      href={`/ita/${item.id}`}
      className="group flex h-full flex-col rounded-2xl border border-border bg-surface-raised p-7 shadow-card transition-shadow hover:shadow-raised"
    >
      <span className="mb-4 w-fit min-w-14 rounded-md border border-navy-200 bg-brand-soft px-2 py-1 text-center font-heading text-sm font-bold text-brand-soft-fg dark:border-navy-800">
        {item.id}
      </span>

      <h3 className="mb-3 text-xl font-bold text-heading transition-colors group-hover:text-brand">
        {item.title}
      </h3>

      <p className="mb-6 line-clamp-3 flex-grow text-sm leading-relaxed text-fg-muted">
        {item.detail}
      </p>

      <span className="flex items-center gap-2 font-heading text-sm font-semibold text-brand">
        ดูเพิ่มเติม <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
};

export default ItaCard;
