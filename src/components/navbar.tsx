"use client";

import { Logo } from "@/components/logo";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/site-config";

const navLinksList = [...navLinks];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6"
    >
      <nav
        className={cn(
          "mx-auto flex max-w-[1200px] items-center justify-between gap-4",
          "rounded-full border border-white/60 bg-white/80 px-4 py-2.5 shadow-lg shadow-primary/5 backdrop-blur-xl sm:px-6"
        )}
      >
        <Logo priority imageClassName="h-7 sm:h-8" />

        <div className="hidden items-center gap-1 lg:flex">
          {navLinksList.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-gray-100/80 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/programs"
            className={cn(buttonVariants({ variant: "accent", size: "sm" }))}
          >
            Explore Programs
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/80 text-foreground lg:hidden"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mx-auto mt-2 max-w-[1200px] rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lg shadow-primary/5 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinksList.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-xl px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-gray-100 hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/programs"
              className={cn(buttonVariants({ variant: "accent" }), "mt-2 w-full")}
              onClick={() => setMobileOpen(false)}
            >
              Explore Programs
            </Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
