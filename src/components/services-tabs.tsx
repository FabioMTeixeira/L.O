"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { SERVICES, getWhatsAppLink } from "@/data/business";
import { cn } from "@/lib/utils";

export function ServicesTabs() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeService =
    SERVICES.find((service) => service.id === activeId) ?? SERVICES[0];

  const selectAndFocus = (nextIndex: number) => {
    const nextService = SERVICES[nextIndex];
    if (!nextService) return;
    setActiveId(nextService.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectAndFocus((index + 1) % SERVICES.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectAndFocus((index - 1 + SERVICES.length) % SERVICES.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectAndFocus(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectAndFocus(SERVICES.length - 1);
    }
  };

  return (
    <section
      id="servicos"
      className="border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Serviços de climatização e elétrica com execução limpa
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Escolha a especialidade abaixo para ver os procedimentos técnicos
            aplicados em cada atendimento residencial ou comercial.
          </p>
        </div>

        {/* Accessible Tablist */}
        <div
          role="tablist"
          aria-label="Especialidades da L.O Ar Condicionado e Elétrica"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {SERVICES.map((service, index) => {
            const isSelected = service.id === activeService.id;
            return (
              <button
                key={service.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                role="tab"
                id={`tab-${service.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${service.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveId(service.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={cn(
                  "min-h-[44px] cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                {service.label}
              </button>
            );
          })}
        </div>

        {/* Active Service TabPanel */}
        <div
          role="tabpanel"
          id={`panel-${activeService.id}`}
          aria-labelledby={`tab-${activeService.id}`}
          className="mt-8 grid items-center gap-8 rounded-xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="min-w-0 lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-secondary">
              <Image
                src={activeService.image}
                alt={activeService.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <p className="font-handwriting mt-3 text-base text-primary">
              {activeService.caption}
            </p>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {activeService.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {activeService.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {activeService.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-foreground sm:text-base"
                >
                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppLink(activeService.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-accent px-6 text-sm font-bold text-accent-foreground transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Orçar {activeService.label}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
