"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ImageDithering } from "@paper-design/shaders-react";
import { ShieldCheck, Wrench } from "lucide-react";
import { MediaBetweenText } from "@/components/fancy/blocks/media-between-text";
import { BUSINESS } from "@/data/business";

export function ManifestoPrecision() {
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
      id="padrao-tecnico"
      className="border-b border-border bg-card/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Signature Structural Block: Single semantic h2 wrapping Fancy MediaBetweenText */}
        <h2 className="border-b border-border pb-12 sm:pb-16">
          {reducedMotion ? (
            <span className="flex flex-wrap items-center justify-center gap-4 text-center">
              <span className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                Padrão técnico
              </span>
              <span className="relative h-20 w-40 overflow-hidden rounded-xl border border-border sm:h-24 sm:w-52">
                <Image
                  src="/images/precision-vacuum.jpg"
                  alt="Técnico realizando leitura de vácuo digital na condensadora"
                  fill
                  sizes="208px"
                  className="object-cover"
                />
              </span>
              <span className="font-display text-3xl font-extrabold tracking-tight text-primary sm:text-5xl">
                sem improvisos.
              </span>
            </span>
          ) : (
            <MediaBetweenText
              firstText="Padrão técnico"
              secondText="sem improvisos."
              mediaUrl="/images/precision-vacuum.jpg"
              mediaType="image"
              alt="Técnico realizando leitura com manifold e vacuômetro digital"
              as="span"
              triggerType="inView"
              useInViewOptionsProp={{ once: true, amount: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-4 text-center"
              leftTextClassName="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl"
              rightTextClassName="font-display text-3xl font-extrabold tracking-tight text-primary sm:text-5xl"
              mediaContainerClassName="h-20 sm:h-28 overflow-hidden rounded-xl border border-primary/40 shadow-lg"
              animationVariants={{
                initial: { width: 112, opacity: 0.9 },
                animate: {
                  width: 210,
                  opacity: 1,
                  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            />
          )}
        </h2>

        {/* 2-Column Technical Precision + ImageDithering Shader + PetricorCaligrafia Signature */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border bg-background p-3">
              <div
                role="img"
                aria-label="Detalhe técnico de leitura com vacuômetro digital na condensadora tratado em estética duotone ciano e obsidiana"
                className="relative aspect-[4/3] w-full overflow-hidden rounded-lg"
              >
                <Image
                  src="/images/precision-vacuum.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover opacity-20"
                  aria-hidden="true"
                />
                <ImageDithering
                  style={{ width: "100%", height: "100%", position: "relative" }}
                  image="/images/precision-vacuum.jpg"
                  colorBack="#080D16"
                  colorFront="#22D3EE"
                  colorHighlight="#F59E0B"
                  type="4x4"
                  size={2}
                  colorSteps={3}
                  originalColors={false}
                  fit="cover"
                  speed={reducedMotion ? 0 : 0.15}
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="font-handwriting text-base text-primary">
                  Aferição digital · Terminais crimpados e identificados
                </span>
                <span className="tabular-nums text-xs font-medium text-muted-foreground">
                  9.000 a 24.000+ BTUs
                </span>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Cuidado com o equipamento e respeito ao seu espaço
            </h3>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Cada instalação e manutenção segue as orientações reais do
              fabricante — do posicionamento ideal indicado antes da furação até
              o vácuo digital, a proteção dos móveis durante a higienização e a
              organização final do ambiente.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="border-l-2 border-primary pl-4">
                <Wrench
                  className="h-5 w-5 text-primary"
                  aria-hidden="true"
                />
                <h4 className="mt-2.5 text-base font-bold text-foreground">
                  Equipamento adequado
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Manifold e vacuômetro digital, terminais elétricos crimpados e
                  bolsa coletora para limpeza sem respingos.
                </p>
              </div>

              <div className="border-l-2 border-accent pl-4">
                <ShieldCheck
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
                <h4 className="mt-2.5 text-base font-bold text-foreground">
                  Compromisso combinado
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Orçamento transparente antes da visita, pontualidade no
                  horário e ambiente entregue limpo.
                </p>
              </div>
            </div>

            {/* PetricorCaligrafia used exclusively for Lucas's personal seal/signature */}
            <div className="mt-8 border-t border-border pt-6">
              <p className="font-caligrafia text-3xl text-primary sm:text-4xl">
                {BUSINESS.technicianName} — L.O Climatização
              </p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">
                {BUSINESS.legalName} · {BUSINESS.attributes.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
