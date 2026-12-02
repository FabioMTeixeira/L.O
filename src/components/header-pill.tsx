"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { BUSINESS, getWhatsAppLink } from "@/data/business";

const NAV_LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#padrao-tecnico", label: "Padrão Técnico" },
  { href: "#avaliacoes", label: "Avaliações" },
];

export function HeaderPill() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const onClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div ref={headerRef} className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-2 rounded-full border border-border/90 bg-card/85 px-3 py-2 backdrop-blur-md shadow-lg sm:gap-4 sm:px-4">
          <a
            href="#topo"
            className="flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-full px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label={`${BUSINESS.displayName} — Início`}
          >
            <BrandMark className="h-6 sm:h-7" />
            <div className="min-w-0 leading-tight">
              <span className="font-display block text-xs font-bold tracking-tight text-foreground sm:text-base">
                <span className="sm:hidden">L.O</span>
                <span className="hidden sm:inline">L.O CLIMATIZAÇÃO</span>
              </span>
              <span className="hidden truncate text-[11px] font-medium text-muted-foreground sm:block">
                Ar-Condicionado &amp; Elétrica · 24h
              </span>
            </div>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-secondary/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={getWhatsAppLink(
                "Olá, Lucas! Vim pelo site da L.O Ar Condicionado e Elétrica e preciso de atendimento."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-primary px-3.5 text-xs font-semibold text-primary-foreground transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp 24h</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-border bg-secondary/70 text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Menu mobile"
            className="mt-2 flex flex-col gap-1 rounded-xl border border-border bg-card/95 p-3 backdrop-blur-md shadow-xl md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-4 text-base font-medium text-foreground hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
