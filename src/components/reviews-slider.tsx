"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Star } from "lucide-react";
import { BUSINESS, GOOGLE_REVIEWS } from "@/data/business";
import { cn } from "@/lib/utils";

export function ReviewsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentReview = GOOGLE_REVIEWS[activeIndex];

  const handlePrevious = () => {
    setActiveIndex(
      (prev) => (prev - 1 + GOOGLE_REVIEWS.length) % GOOGLE_REVIEWS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % GOOGLE_REVIEWS.length);
  };

  return (
    <section
      id="avaliacoes"
      className="border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Fixed Rating Summary */}
          <div className="min-w-0 rounded-xl border border-border bg-card p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-baseline gap-3">
              <span className="font-display tabular-nums text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl">
                {BUSINESS.rating}
              </span>
              <div className="flex items-center gap-1" aria-label="5 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-accent text-accent"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>

            <p className="mt-2 text-sm font-medium text-muted-foreground">
              Baseado em{" "}
              <strong className="tabular-nums font-semibold text-foreground">
                {BUSINESS.reviewCount} avaliações reais
              </strong>{" "}
              no Google Maps.
            </p>

            {/* Real rating distribution */}
            <div className="mt-6 space-y-2.5">
              {BUSINESS.ratingBreakdown.map((row) => {
                const percent = Math.round(
                  (row.count / BUSINESS.reviewCount) * 100
                );
                return (
                  <div
                    key={row.stars}
                    className="flex items-center gap-3 text-xs font-medium"
                  >
                    <span className="tabular-nums w-8 text-muted-foreground">
                      {row.stars} ★
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="tabular-nums w-6 text-right text-foreground">
                      {row.count}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Real Google Review Topics (clean typographic list, zero pill soup) */}
            <div className="mt-6 border-t border-border pt-5">
              <p className="text-xs font-semibold text-muted-foreground">
                Mais citados pelos clientes:
              </p>
              <p className="mt-2 tabular-nums text-sm leading-relaxed text-foreground">
                {BUSINESS.reviewTopics
                  .slice(0, 5)
                  .map((t) => `${t.label} (${t.count})`)
                  .join(" · ")}
              </p>
            </div>
          </div>

          {/* Right Navigable Editorial Review Slider */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                O que os clientes de Jacareí dizem sobre o atendimento
              </h2>

              <article
                aria-live="polite"
                className="mt-8 rounded-xl border border-border bg-card p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1" aria-label="5 estrelas">
                    {Array.from({ length: currentReview.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-accent text-accent"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">
                    {currentReview.date}
                  </span>
                </div>

                <blockquote className="mt-5 text-lg leading-relaxed text-foreground sm:text-xl">
                  “{currentReview.text}”
                </blockquote>

                {currentReview.meta && (
                  <p className="mt-4 border-l-2 border-primary pl-3.5 text-xs font-medium text-primary">
                    {currentReview.meta}
                  </p>
                )}

                <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <div>
                    <p className="font-display text-base font-bold text-foreground">
                      {currentReview.author}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {currentReview.badge}
                    </p>
                  </div>

                  <span className="font-handwriting text-sm text-primary">
                    Avaliação verificada · Google Maps
                  </span>
                </footer>
              </article>
            </div>

            {/* Slider Controls + Accessible 44px Hit Targets + Official Google Maps Link */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label="Avaliação anterior"
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próxima avaliação"
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="ml-1 flex items-center" aria-label="Escolher avaliação">
                  {GOOGLE_REVIEWS.map((rev, idx) => (
                    <button
                      key={rev.id}
                      type="button"
                      aria-current={idx === activeIndex ? "true" : undefined}
                      aria-label={`Avaliação ${idx + 1} de ${GOOGLE_REVIEWS.length}: ${rev.author}`}
                      onClick={() => setActiveIndex(idx)}
                      className="inline-flex min-h-[44px] min-w-[32px] cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <span
                        className={cn(
                          "block h-2.5 rounded-full transition-all",
                          idx === activeIndex
                            ? "w-7 bg-primary"
                            : "w-2.5 bg-border hover:bg-muted-foreground"
                        )}
                      />
                    </button>
                  ))}
                </div>

                <span className="tabular-nums ml-1 text-xs font-medium text-muted-foreground">
                  {activeIndex + 1} / {GOOGLE_REVIEWS.length}
                </span>
              </div>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Ver todas as 53 avaliações no Google</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
