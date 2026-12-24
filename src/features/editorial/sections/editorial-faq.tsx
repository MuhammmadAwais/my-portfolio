"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, MessageCircleMore } from "lucide-react";
import { EditorialHeading } from "@/features/editorial/components/editorial-heading";
import { EDITORIAL_FAQS } from "@/features/editorial/data/editorial-data";

/**
 * Editorial FAQ section ported from `camp/components/marketing/FaqSection.tsx`
 * into our Obsidian Dark + macOS System Blue (`--os-accent`) palette.
 */
export function EditorialFaq() {
  const [openId, setOpenId] = useState<string | null>(
    EDITORIAL_FAQS[0]?.id ?? null
  );

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="editorial-c-space editorial-defer-section border-editorial-elevated relative my-20 w-full border-t py-20 sm:py-24"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
        {/* Left Column: Sticky Editorial Header & Direct Contact Card */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <EditorialHeading
            lead="Frequently Asked"
            accent="Questions."
            breakBeforeAccent
          />

          <p className="text-editorial-text-600 mt-5 max-w-md text-[15px] leading-[1.78] sm:text-base">
            Everything you need to know about my engineering workflow,
            collaboration cadence, and how we take products from concept to
            production.
          </p>

          {/* Obsidian Dark Support Card with Matte Petrol-Blue Top Accent Line */}
          <div className="editorial-card-surface border-editorial-elevated relative mt-8 overflow-hidden rounded-2xl border p-6 shadow-2xl sm:mt-10 sm:p-7">
            <div
              aria-hidden="true"
              className="bg-editorial-accent absolute top-0 right-0 left-0 h-1"
            />

            <div className="flex items-start gap-4">
              <div className="bg-editorial-accent/18 border-editorial-accent-bright/30 text-editorial-accent-bright flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border">
                <MessageCircleMore className="h-5 w-5" aria-hidden="true" />
              </div>

              <div>
                <h3 className="text-editorial-text text-base font-semibold tracking-[-0.015em]">
                  Have a specific question?
                </h3>
                <p className="text-editorial-text-600 mt-1.5 text-xs leading-[1.72] sm:text-sm">
                  Available for senior frontend roles, design-system builds, and
                  full-stack product collaborations worldwide.
                </p>
                <Link
                  href="/contact"
                  className="text-editorial-accent-bright hover:text-editorial-text group mt-3.5 inline-flex items-center gap-1.5 text-xs font-medium tracking-wide transition-colors"
                >
                  <span>Start a conversation</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Line-Divided Accordion */}
        <div className="lg:col-span-7">
          <div className="border-editorial-elevated w-full border-t">
            {EDITORIAL_FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`border-b transition-colors duration-200 ${
                    isOpen
                      ? "bg-editorial-surface border-editorial-elevated/60 my-1.5 rounded-xl border px-4 sm:px-5"
                      : "border-editorial-elevated px-1"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    className="focus-visible:outline-ring group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 sm:py-6"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-base tracking-[-0.015em] transition-colors duration-200 sm:text-lg ${
                        isOpen
                          ? "text-editorial-text dark:text-editorial-accent-bright font-semibold"
                          : "text-editorial-text group-hover:text-editorial-accent-bright font-medium"
                      }`}
                    >
                      {item.question}
                    </span>

                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "border-editorial-accent-bright/40 bg-editorial-accent/20 text-editorial-accent-bright rotate-180"
                          : "border-editorial-elevated bg-editorial-surface text-editorial-text-600 group-hover:border-editorial-accent-bright/40 group-hover:text-editorial-accent-bright"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "mb-6 grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-editorial-text-600 pr-4 text-[15px] leading-[1.8] font-normal sm:pr-8">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
