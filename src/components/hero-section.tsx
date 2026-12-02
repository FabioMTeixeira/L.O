"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { GodRays } from "@paper-design/shaders-react";
import { ArrowDownRight, Clock, MapPin, MessageCircle, Star } from "lucide-react";
import TextRotate from "@/components/fancy/text/text-rotate";
import { BUSINESS, getWhatsAppLink } from "@/data/business";

const ROTATING_SPECIALTIES = [
  "com vácuo digital",
  "e elétrica dedicada",
  "com plantão 24h",
  "e limpeza protegida",
];

export function HeroSection() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-border pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* WebGL GodRays Background (Single Hero background shader) */}
      <div className="pointer-events-none absolute inset-0 -z-20 opacity-55">
        <GodRays
          style={{ width: "100%", height: "100%" }}
          colorBack="#080D16"
          colorBloom="#0EA5E9"
          colors={["#0EA5E9", "#22D3EE", "#1D4ED8"]}
          intensity={0.42}
          density={0.34}
          spotty={0.38}
          bloom={0.28}
          midSize={0.22}
          midIntensity={0.24}
          speed={reducedMotion ? 0 : 0.25}
        />
      </div>

      {/* Contrast scrim ensuring > 12:1 legibility over shader */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background/60 via-background/75 to-background"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Typography + Value Prop + CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <h1 className="font-display text-balance text-[1.85rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.4rem]">
              Climatização em Jacareí{" "}
              <span className="mt-1 block min-h-[2.35em] text-primary sm:min-h-[1.2em]">
                <TextRotate
                  texts={ROTATING_SPECIALTIES}
                  as="span"
                  auto={!reducedMotion}
                  rotationInterval={2800}
                  splitBy="words"
                  staggerDuration={0.04}
                  mainClassName="inline-flex items-start"
                />
              </span>
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              Instalação de Split até 24.000+ BTUs, higienização protegida com
              bolsa coletora e adequação elétrica segura executadas pelo técnico{" "}
              <strong className="font-semibold text-foreground">
                {BUSINESS.technicianName}
              </strong>
              . Atendimento{" "}
              <strong className="font-semibold text-foreground">
                24 horas
              </strong>{" "}
              em Jacareí e região, seguindo rigorosamente as normas do
              fabricante.
            </p>

            {/* Primary & Secondary Pill CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppLink(
                  "Olá, Lucas! Gostaria de solicitar um orçamento com a L.O Ar Condicionado e Elétrica."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-primary px-7 text-base font-bold text-primary-foreground transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Pedir orçamento no WhatsApp</span>
              </a>

              <a
                href="#servicos"
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-card/85 px-6 text-base font-semibold text-foreground transition-colors duration-150 hover:border-primary/60 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Ver serviços</span>
                <ArrowDownRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </a>
            </div>

            {/* Real verified metadata strip */}
            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-border/80 pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <Star
                  className="mt-0.5 h-5 w-5 shrink-0 fill-accent text-accent"
                  aria-hidden="true"
                />
                <div>
                  <dt className="tabular-nums text-sm font-bold text-foreground">
                    {BUSINESS.rating} ★ no Google
                  </dt>
                  <dd className="tabular-nums text-xs text-muted-foreground">
                    {BUSINESS.reviewCount} avaliações verificadas
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-sm font-bold text-foreground">
                    {BUSINESS.hoursLabel}
                  </dt>
                  <dd className="text-xs text-muted-foreground">
                    {BUSINESS.hoursDetail}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-sm font-bold text-foreground">
                    Vila Machado
                  </dt>
                  <dd className="text-xs text-muted-foreground">
                    Jacareí e Vale do Paraíba
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right column: Architectural Showcase Photo */}
          <div className="min-w-0 lg:col-span-5">
            <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/hero-ac-interior.jpg"
                  alt="Aparelho de ar-condicionado split inverter branco instalado em parede de ardósia escura e ripado de madeira sem fios aparentes"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-5 py-3.5">
                <span className="font-handwriting text-base tracking-wide text-primary">
                  Padrão L.O · Acabamento limpo e nivelado
                </span>
                <span className="tabular-nums rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground">
                  {BUSINESS.phoneDisplay}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
