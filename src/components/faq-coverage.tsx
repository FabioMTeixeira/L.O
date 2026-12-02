"use client";

import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { COVERAGE_AREAS, FAQ_ITEMS } from "@/data/business";
import { cn } from "@/lib/utils";

export function FaqCoverage() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="duvidas"
      className="border-b border-border bg-card/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* FAQ Accordion */}
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Dúvidas frequentes antes de agendar
            </h2>

            <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-card">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-6"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-primary transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:text-base"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Coverage Area Card */}
          <aside className="min-w-0 lg:col-span-5">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-primary">
                <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-foreground">
                  Área de atendimento
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Base localizada na{" "}
                <strong className="font-semibold text-foreground">
                  Vila Machado, Jacareí - SP
                </strong>
                , com deslocamento ágil para residências, clínicas, escritórios
                e comércios da região.
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Principais bairros em Jacareí
                </h4>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-foreground">
                  {COVERAGE_AREAS.jacarei.map((bairro) => (
                    <li key={bairro} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{bairro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Cidades atendidas no Vale do Paraíba
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {COVERAGE_AREAS.region.map((city) => (
                    <li
                      key={city}
                      className="rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary"
                    >
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
