export function Breadcrumbs({
  items,
  separator = '/',
}: {
  items: { label: string; href?: string }[];
  separator?: string;
}) {
  return (
    <nav className="flex items-center gap-2 text-sm text-muted-foreground" aria-label="breadcrumb">
      {items.map((item, index) => (
        <span key={index}>
          {item.href ? (
            <a
              href={item.href}
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={item.label}
            >
              {item.label}
            </a>
          ) : (
            <span className="opacity-50">{item.label}</span>
          )}
          {index < items.length - 1 && (
            <span className="separator">{separator}</span>
          )}
        </span>
      ))}
    </nav>
  );
}