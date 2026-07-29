import Image from "next/image";
import Link from "next/link";
import { siteLogo } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

export function Logo({ className, imageClassName, priority = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={siteLogo.alt}
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src={siteLogo.src}
        alt={siteLogo.alt}
        width={siteLogo.width}
        height={siteLogo.height}
        priority={priority}
        className={cn("h-8 w-auto sm:h-9", imageClassName)}
      />
    </Link>
  );
}
