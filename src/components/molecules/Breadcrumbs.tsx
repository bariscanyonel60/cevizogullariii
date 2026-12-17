import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  className,
  inverted = false,
}: {
  items: Crumb[];
  className?: string;
  /** Koyu/görselli başlık alanında açık renk kullanır. */
  inverted?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("mb-6", className)}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1 text-sm",
          inverted ? "text-white/60" : "text-ink-400",
        )}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1">
              {index > 0 && <ChevronRight className="size-3.5" aria-hidden />}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={cn(
                    "transition",
                    inverted ? "hover:text-gold-300" : "hover:text-forest-700",
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={cn(
                    isLast && "font-medium",
                    isLast && (inverted ? "text-white" : "text-ink-700"),
                  )}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
