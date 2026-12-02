# Design System Master File · L.O Ar Condicionado e Elétrica

> **LOGIC:** Este `MASTER.md` consolida as recomendações ergonômicas e de acessibilidade do `ui-ux-pro-max` preservando **integralmente** as decisões soberanas de `design-system/LAYOUT_BRIEF.md` (`pal-brand-custom` escuro obsidiana & ciano elétrico, `Syne` + `DM Sans` + `PetricorCaligrafia` + `Petricor`, `geo-pill`, `hero-dark-contrast`, `lenis-snappy-precision`, `danielpetho/fancy` e `@paper-design/shaders-react`).

---

**Project:** L.O Ar Condicionado e Elétrica (`L.O Climatização`)
**City:** Jacareí - SP (Vila Machado) & Vale do Paraíba
**Category:** Home Services · Climatização, Ar-Condicionado & Elétrica 24h
**Positioning:** Escuro Alto Contraste · Engenharia Térmica & Elétrica 24h

---

## Global Rules

### Color Palette (`pal-brand-custom` — Soberano do `LAYOUT_BRIEF.md`)

| Role | Hex | CSS Variable | Contraste / Uso |
|------|-----|--------------|-----------------|
| Primary | `#22D3EE` | `--primary` | Ciano elétrico da marca; botões e destaques técnicos |
| On Primary | `#041E26` | `--primary-foreground` | Texto escuro sobre botões/badges ciano (>= 10:1 [AAA]) |
| Secondary | `#172235` | `--secondary` | Superfície secundária para pills, abas e badges |
| On Secondary | `#F1F5F9` | `--secondary-foreground` | Texto claro sobre secondary (>= 12:1 [AAA]) |
| Accent / CTA | `#F59E0B` | `--accent` | Âmbar elétrico; CTA de destaque e selos 24h |
| On Accent / CTA | `#090D14` | `--accent-foreground` | Texto escuro sobre acento âmbar (>= 9:1 [AAA]) |
| Background | `#080D16` | `--background` | Obsidiana naval profundo |
| Foreground | `#F1F5F9` | `--foreground` | Branco gelo de alta legibilidade (> 15:1 [AAA]) |
| Card | `#0F1726` | `--card` | Superfície elevada escura com borda nítida |
| Card Foreground | `#F1F5F9` | `--card-foreground` | Texto principal nos cards |
| Muted | `#172235` | `--muted` | Áreas sutis de apoio e divisões |
| Muted Foreground | `#94A3B8` | `--muted-foreground` | Texto auxiliar legível (>= 6.2:1 sobre `#080D16` [AA]) |
| Border | `#1E2D45` | `--border` | Linhas divisórias contínuas `1px solid` |
| Destructive | `#EF4444` | `--destructive` | Alertas e erros |
| Ring | `#22D3EE` | `--ring` | Foco visível de teclado (2px, offset 2px) |

---

### Typography (`type-petricor-seal` + `Syne` — Soberano do `LAYOUT_BRIEF.md`)

- **Heading Font (`next/font/google`):** `Syne` (`700`, `800`) para títulos arquitetônicos e números de destaque (`--font-serif` / display).
- **Body Font (`next/font/google`):** `DM Sans` (`400`, `500`, `600`, `700`) para parágrafos, controles e formulários (`--font-sans`).
- **Caligrafia Cursiva (`next/font/local` · `marioluciofjr/petricor`):** `PetricorCaligrafia.woff2` (`wght 100–600`, `font-feature-settings: "calt" 1, "kern" 1`) — exclusivamente na assinatura pessoal do técnico Lucas e no selo de compromisso técnico.
- **Manuscrita de Forma (`next/font/local` · `marioluciofjr/petricor`):** `Petricor.woff2` (`wght 100–900`) — notas técnicas de margem, marcadores `01`–`04` e legendas de foto.
- **Regra de legibilidade:** Nunca usar `PetricorCaligrafia` no H1, parágrafos longos, botões pequenos ou links de navegação.

---

### Geometry (`geo-pill`) & Spacing

- **`--radius`:** `0.75rem` (`rounded-xl` nos cards; `rounded-full` nos CTAs e pílulas de status).
- **Bordas e Sombras:** Bordas `1px solid var(--border)` e seções separadas por fios contínuos (`border-y`).
- **Spacing Scale:** `--space-xs: 4px`, `--space-sm: 8px`, `--space-md: 16px`, `--space-lg: 24px`, `--space-xl: 32px`, `--space-2xl: 48px`, `--space-3xl: 64px`.

---

## Architecture, Motion & Section Order (`LAYOUT_BRIEF.md`)

1. **Header (`header-floating-pill`):** Barra flutuante translúcida (`backdrop-blur-md`) com monograma `L.O`, 3 links (`Serviços`, `Padrão Técnico`, `Avaliações`) e 1 CTA pílula (`WhatsApp 24h`).
2. **Hero (`hero-dark-contrast`):** Fundo com `GodRays` (`@paper-design/shaders-react`) em baixa opacidade + overlay escuro, badge ao vivo `Atendimento 24 horas · Jacareí - SP`, H1 em `Syne` com `text-rotate` (`danielpetho/fancy`) alternando especialidades, prova social `5,0 ★ · 53 avaliações`, CTAs pílula e vitrine `aspect-[4/3]` com foto real de instalação split inverter.
3. **Serviços (`tabs-servicos`):** Abas interativas clicáveis com teclado e foco visível para *Instalação Split*, *Higienização Protegida*, *Manutenção & Vácuo Digital* e *Elétrica Dedicada*, exibindo escopo técnico real e CTA direto por serviço.
4. **Manifesto & Precisão (`media-between-text` + `ImageDithering`):** Frase de impacto expandindo foto técnica no scroll + destaque editorial tratado com `ImageDithering` em duotone `#080D16`/`#22D3EE` + assinatura do técnico Lucas em `PetricorCaligrafia`.
5. **Avaliações Reais (`reviews-editorial-slider`):** Nota gigante `5,0 ★` fixa à esquerda com barras de distribuição real (`52 × 5★`, `1 × 4★`) e tópicos do Google (`preço`, `educado`, `organizado`, `limpeza`, `padrões`) + slider acessível com controles anterior/próximo das 5 avaliações reais completas à direita.
6. **Dúvidas & Cobertura (`faq-cobertura`):** Acordeão acessível de dúvidas frequentes + lista objetiva de bairros de Jacareí e cidades vizinhas atendidas.
7. **CTA Final & Localização (`cta-split-map`):** Chamada direta 24 horas, endereço `R. Salim Daher, 213 - Vila Machado, Jacareí - SP, 12321-240`, botão WhatsApp `(11) 99594-4184` e link oficial para o Google Maps.
8. **Footer:** Rodapé enxuto com dados reais, horário `Atendimento 24 horas` e créditos.

---

## Anti-Patterns & Pre-Delivery Checklist

- ❌ Sem paleta azul corporativa clara (`#1E40AF` / `#EFF6FF`) nem `PetricorCaligrafia` no H1.
- ❌ Sem `stacking-cards`, `FlutedGlass`, `PaperTexture`, `Marquee` ou `ShimmerButton` (diferenciação total de `pme-ar-condicionado` e `gr3-climatizacao`).
- ❌ Sem emojis estruturais — usar apenas ícones SVG (`lucide-react`).
- ❌ Nunca empilhar mais de 1 shader de fundo (`GodRays`) e 1 shader de imagem (`ImageDithering`).
- [ ] Contraste mínimo `4.5:1` [AA] validado via `tweakcn` e sobre `GodRays`.
- [ ] Foco visível por teclado, alvos clicáveis >= `44px` e `cursor-pointer`.
- [ ] `prefers-reduced-motion` respeitado no `Lenis`, `text-rotate`, `media-between-text` e shaders (`speed={0}`).
- [ ] Responsivo sem overflow horizontal em `375px`, `768px`, `1024px` e `1440px`.
