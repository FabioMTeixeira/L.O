import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { BUSINESS, getWhatsAppLink } from "@/data/business";

export function CtaMapFooter() {
  return (
    <>
      <section
        id="contato"
        className="border-b border-border bg-background py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 rounded-xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left: Urgent & Scheduled 24h CTA */}
            <div className="min-w-0 lg:col-span-7">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Precisa instalar, limpar ou revisar seu ar-condicionado agora?
              </h2>
              <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted-foreground">
                Fale direto pelo WhatsApp com o técnico{" "}
                <strong className="font-semibold text-foreground">
                  {BUSINESS.technicianName}
                </strong>{" "}
                para orçamento rápido e transparente, ou ligue para atendimento
                emergencial 24 horas.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={getWhatsAppLink(
                    "Olá, Lucas! Gostaria de agendar um atendimento com a L.O Ar Condicionado e Elétrica."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-7 sm:text-base"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp · {BUSINESS.phoneDisplay}</span>
                </a>

                <a
                  href={BUSINESS.phoneTel}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-border bg-secondary/70 px-6 text-base font-semibold text-foreground transition-colors duration-150 hover:border-primary/60 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Ligar agora</span>
                </a>
              </div>
            </div>

            {/* Right: Verified Address, Hours & Map Link (flattened divider, zero nested cards) */}
            <div className="min-w-0 border-t border-border pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-foreground">
                      {BUSINESS.legalName}
                    </p>
                    <p className="mt-0.5 text-muted-foreground">
                      {BUSINESS.addressLine}
                    </p>
                    <p className="text-muted-foreground">
                      {BUSINESS.cityState} · CEP {BUSINESS.cep}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-foreground">
                      {BUSINESS.hoursLabel}
                    </p>
                    <p className="mt-0.5 text-muted-foreground">
                      {BUSINESS.hoursDetail}
                    </p>
                  </div>
                </li>
              </ul>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-secondary px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Abrir localização no Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-background py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <BrandMark className="h-7" />
            <div>
              <p className="font-display text-sm font-bold text-foreground">
                {BUSINESS.legalName}
              </p>
              <p className="text-xs text-muted-foreground">
                {BUSINESS.addressLine} · {BUSINESS.cityState}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span>{BUSINESS.hoursLabel}</span>
            <span aria-hidden="true">·</span>
            <a
              href={BUSINESS.phoneTel}
              className="tabular-nums font-medium text-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {BUSINESS.phoneDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Google Maps ({BUSINESS.rating} ★)
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
