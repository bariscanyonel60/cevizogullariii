import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  action,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4 md:mb-14",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow", align === "center" && "after:h-px after:w-7 after:bg-current after:opacity-70 after:content-['']")}>
          {eyebrow}
        </p>
      )}
      <div
        className={cn(
          "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
          align === "center" && "md:flex-col md:items-center",
        )}
      >
        <div className={cn(align === "center" && "max-w-2xl")}>
          <h2 className="font-display font-semibold tracking-tight text-ink-900 text-balance">
            {title}
          </h2>
          {description && (
            <p className="mt-4 max-w-2xl text-lead text-ink-500">{description}</p>
          )}
        </div>
        {action}
      </div>
    </div>
  );
}
