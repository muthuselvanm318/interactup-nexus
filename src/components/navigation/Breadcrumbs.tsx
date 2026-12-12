import { ChevronRight } from "lucide-react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  theme = "dark",
}: {
  items: BreadcrumbItem[];
  theme?: "dark" | "light";
}) {
  const textColor = theme === "dark" ? "text-muted-grey" : "text-ink-body";
  const activeColor = theme === "dark" ? "text-soft-white" : "text-ink-dark";

  return (
    <nav aria-label="Breadcrumb" className={`mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium ${textColor}`}>
      <Link href="/" className="hover:text-cyan transition-colors">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          {item.href && idx < items.length - 1 ? (
            <Link href={item.href} className="hover:text-cyan transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className={activeColor} aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
