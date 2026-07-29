"use client";

import { cn } from "@/lib/utils";
import { easeOut } from "@/lib/motion";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  className?: string;
}

export function FaqAccordion({ items, className }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={cn("flex flex-col gap-3 sm:gap-4", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={item.question}
            className={cn(
              "overflow-hidden rounded-3xl border border-gray-100/80 bg-white/80 shadow-sm shadow-primary/[0.04] backdrop-blur-xl transition-all duration-300",
              isOpen && "border-primary/15 shadow-md shadow-primary/[0.06]",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-white/60 sm:px-6 sm:py-6"
            >
              <span className="text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
                {item.question}
              </span>
              <span
                className={cn(
                  "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-100/80 bg-white/80 shadow-sm transition-all duration-300",
                  isOpen && "border-primary/15 bg-primary/5",
                )}
              >
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-muted transition-transform duration-300",
                    isOpen && "rotate-180 text-primary",
                  )}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: easeOut }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-gray-100/80 px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
                    <p className="text-sm leading-relaxed text-muted sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
