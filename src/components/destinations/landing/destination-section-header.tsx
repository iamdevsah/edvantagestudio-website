import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface DestinationSectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
  children?: ReactNode;
}

export function DestinationSectionHeader({
  badge,
  title,
  description,
  align = "left",
  className,
  children,
}: DestinationSectionHeaderProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        centered && "mx-auto text-center",
        className,
      )}
    >
      {badge && (
        <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
          {badge}
        </Badge>
      )}
      <h2
        className={cn(
          "text-3xl font-semibold tracking-tight text-foreground sm:text-4xl",
          badge && "mt-4",
          !badge && "mt-0",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
