# Layout Brief · L.O Ar Condicionado e Elétrica

> **Contrato da Esteira:** Este documento foi gerado na **Etapa 01 (`layout-variations`)** e é **soberano** sobre defaults genéricos.
> Na **Etapa 02 (`ui-ux-pro-max`)**, leia este arquivo antes de rodar `search.py` e garanta que `MASTER.md` preserve exatamente a paleta, tema, caligrafia (`Petricor`), tipografia, geometria, arquitetura do Hero, componentes `Fancy`, shaders `Paper`, cadência `Lenis`, blocos do miolo e layout de comentários definidos abaixo.

---

## 1. Diagnóstico, Posicionamento & Anti-Repetição

- **Empresa:** L.O Ar Condicionado e Elétrica (`L.O Climatização — Ar-Condicionado e Elétrica`)
- **Cidade / Região:** Jacareí - SP (Vila Machado) e região do Vale do Paraíba
- **Posicionamento escolhido:** **Escuro Alto Contraste · Engenharia Térmica & Elétrica 24h** (`pal-brand-custom` escuro + `geo-pill` + `type-petricor-seal`)
- **Por que esta direção combina com o cliente:** O banner e as fotos reais da L.O no Google Maps usam fundo escuro grafite/azul-marinho com feixes de ar frio em ciano elétrico e destaque sutil em âmbar. A empresa soma **5,0 ★ (53 avaliações: 52 cinco estrelas, 1 quatro estrelas)**, atendimento **24 horas**, foco forte em acabamento técnico (vacuômetro digital, terminais elétricos crimpados, instalação de 9.000 a 24.000+ BTUs, higienização com bolsa coletora protegendo móveis/TV) e elogios recorrentes ao técnico **Lucas** por preço justo, educação, organização e limpeza.
- **Anti-repetição (workspace e projetos irmãos do mesmo nicho):**
  - **Projetos irmãos analisados:** `pme-ar-condicionado` e `gr3-climatizacao` (ambos do nicho de ar-condicionado).
  - **O que havia na PME:** `hero-split` (6+6 cols), paleta azul/laranja clara (`#1E40AF` / `#EA580C` / `#EFF6FF`), `DotPattern`, `ShimmerButton`, `Marquee` horizontal de avaliações.
  - **O que havia na GR3:** `hero-editorial-panoramic` + `header-topbar`, paleta `pal-paper-sage` (claro papel `#FAF8F3` + verde `#143D34`), `Outfit` + `DM Sans` + `PetricorCaligrafia` no H1, `geo-sharp` (`0.375rem`), `lenis-editorial-silk`, `PaperTexture` + `FlutedGlass`, `vertical-cut-reveal` + `stacking-cards`, `comparativo-padrao` + `simulador-whatsapp`, `reviews-featured-grid`.
  - **O que é 100% exclusivo para a L.O Ar Condicionado e Elétrica:**
    - **Hero & Header:** `hero-dark-contrast` + `header-floating-pill` (em vez de `hero-split` ou `hero-editorial-panoramic`).
    - **Tema & Paleta:** Escuro obsidiana-naval (`#080D16`) com superfície `#0F1726`, ciano elétrico `#22D3EE` e acento âmbar `#F59E0B` (zero papel claro, zero azul corporativo genérico).
    - **Tipografia & Caligrafia:** `Syne` (títulos arquitetônicos de impacto) + `DM Sans` (corpo) + `PetricorCaligrafia` **apenas no selo de compromisso / assinatura do Lucas** + `Petricor` nas notas técnicas de margem (H1 100% em `Syne`, sem cursiva no H1).
    - **Geometria & Scroll:** `geo-pill` (`--radius: 0.75rem`, CTAs `rounded-full`, divisores finos `1px`) + `lenis-snappy-precision` (`lerp: 0.14`, `wheelMultiplier: 1.05`).
    - **Shaders & Cinética:** `GodRays` no fundo do Hero + `ImageDithering` no destaque técnico secundário + `text-rotate` no H1 + `media-between-text` no manifesto central + `tabs-servicos` + `faq-cobertura` (sem `stacking-cards`, sem `FlutedGlass`, sem `Marquee`).
    - **Comentários:** `reviews-editorial-slider` (nota `5,0 ★` gigante + distribuição real `52×5★ / 1×4★` fixa à esquerda e citação navegável à direita).

---

## 2. Alavanca 1 · Hero, Header & Cadência `Lenis`

- **Formato do Hero:** `hero-dark-contrast`
- **Header:** `header-floating-pill` (barra flutuante translúcida `backdrop-blur-md` com borda fina `1px`, monograma `L.O`, 3 links de seção e 1 CTA pílula para WhatsApp 24h)
- **Cadência de Scroll (`darkroomengineering/lenis`):** `lenis-snappy-precision`
  - **Parâmetros `ReactLenis`:** `lerp: 0.14, wheelMultiplier: 1.05, smoothWheel: true` (desativado automaticamente quando `prefers-reduced-motion: reduce`)
- **Composição acima da dobra:**
  - Fundo com shader `GodRays` sutil e scrim de contraste escuro.
  - À esquerda: badge técnico ao vivo (`Atendimento 24h · Jacareí e Região`), H1 de alto contraste em `Syne` com termo rotativo `text-rotate` (*"com vácuo digital"*, *"elétrica dedicada"*, *"higienização limpa"*), subtítulo objetivo mencionando instalação e manutenção residencial/comercial até 24.000+ BTUs, dois CTAs (`Agendar pelo WhatsApp` e `Ver serviços`) e faixa de confiança com `5,0 ★ · 53 avaliações no Google`.
  - À direita: vitrine arquitetônica escura (`aspect-[4/3]`) com foto real do split inverter instalado + selo flutuante discreto de especificações reais (`24h`, `5,0 ★`, `Jacareí - SP`).

---

## 3. Alavanca 2 · Caligrafia (`Petricor`), Tipografia, Tema & Geometria

- **Combo Tipográfico & Caligráfico:** `type-petricor-seal` + `Syne`
  - **Heading Font:** `Syne` (`700`, `800`)
  - **Body Font:** `DM Sans` (`400`, `500`, `600`, `700`)
  - **Papel da Família `Petricor` (`marioluciofjr/petricor`):**
    - `PetricorCaligrafia` (`wght 400–600`, `font-feature-settings: "calt" 1, "kern" 1`) **exclusivamente** na assinatura pessoal do técnico Lucas e no selo de compromisso técnico (nunca no H1, botões ou parágrafos).
    - `Petricor` (`wght 300–600`) em legendas editoriais de foto e anotações de margem (`01`–`04`).
- **Geometria:** `geo-pill`
  - **`--radius`:** `0.75rem` (`rounded-xl`)
  - **Bordas e Sombras:** CTAs em pílula (`rounded-full`), cards escuros com borda fina `1px solid` (`#1E2D45`) e seções separadas por fios contínuos `border-y`.
- **Tema & Paleta (`pal-brand-custom` — Escuro Obsidiana & Ciano Elétrico):**
  - **Tema base:** Escuro Alto Contraste (Obsidiana Naval + Ciano Climatização + Âmbar Elétrico)
  - **Primary:** `#22D3EE` (On Primary: `#041E26`)
  - **Background:** `#080D16`
  - **Surface / Card:** `#0F1726` (Secondary / Muted: `#172235`)
  - **Foreground / Text:** `#F1F5F9`
  - **Accent / CTA:** `#F59E0B` (On Accent: `#090D14`)
  - **Border / Muted Foreground:** `#1E2D45` / `#94A3B8`

---

## 4. Alavanca 3 · Motor Cinético (`Fancy`) & Miolo da Página

- **Tipografia Cinética (`danielpetho/fancy` — máx. 1):** `text-rotate` no destaque dinâmico da headline do Hero.
- **Bloco Estrutural Assinatura (`danielpetho/fancy` — máx. 1):** `media-between-text` na faixa de manifesto técnico (*"Padrão técnico"` `[foto]` `"sem improvisos"`).
- **Complemento `magic-ui` na Etapa 04:** Nenhum (evita duplicação de efeito e diferencia totalmente dos projetos irmãos).
- **Componentes de miolo selecionados:**
  - `tabs-servicos` (4 abas interativas com escopo detalhado e fotos reais: *Instalação Split*, *Higienização Protegida*, *Manutenção & Vácuo Digital*, *Elétrica Dedicada*).
  - `media-between-text` (manifesto visual de precisão e acabamento com assinatura em `PetricorCaligrafia` do Lucas).
  - `faq-cobertura` (acordeão objetivo de dúvidas frequentes + bairros e cidades atendidas em Jacareí e Vale do Paraíba).
- **Ordem exata das seções:**
  1. `Header` (`header-floating-pill`)
  2. `Hero` (`hero-dark-contrast` com `GodRays` + `text-rotate` + vitrine técnica)
  3. `Serviços` (`tabs-servicos` interativo com 4 especialidades e CTA contextual)
  4. `Manifesto & Precisão` (`media-between-text` + destaque com `ImageDithering` + assinatura `PetricorCaligrafia` do Lucas)
  5. `Avaliações Reais` (`reviews-editorial-slider` com `5,0 ★` / `53 avaliações` + citações reais navegáveis)
  6. `Dúvidas & Área de Cobertura` (`faq-cobertura`)
  7. `CTA Final & Localização` (`cta-split-map` com endereço completo Vila Machado, atendimento 24h, WhatsApp e link Google Maps)
  8. `Footer`

---

## 5. Alavanca 4 · Fundos, Estilo das Imagens (`Paper Shaders`) & Comentários

- **Shader de Fundo (`@paper-design/shaders-react` — máx. 1):** `GodRays`
  - **Onde aplicar & cores:** Apenas no fundo do Hero em `#080D16` com feixes suaves em `#0EA5E9` e `#22D3EE` (baixa opacidade + overlay escuro, contraste ≥ 10:1 no texto e `speed={0}` para `prefers-reduced-motion`).
- **Estilo das Imagens (`@paper-design/shaders-react` + Enquadramento):** `img-dithering` + fotos nítidas `next/image`
  - **Aplicação:** `ImageDithering` (`@paper-design/shaders-react`) em duotone `#080D16` / `#22D3EE` no painel de precisão técnica junto à assinatura do Lucas (`aspect-[4/3]`); demais imagens (`hero-ac-interior`, `precision-vacuum`, `clean-electrical-ac`) nítidas em `next/image` para máxima transparência técnica.
  - **Assunto das fotos:** Split inverter em parede arquitetônica escura, calibração com vacuômetro digital no condensador, e higienização com bolsa coletora azul protegendo parede/TV.
  - **Proporções principais:** `aspect-[4/3]` na vitrine do Hero e nas abas de serviço; `aspect-[16/10]` no bloco `media-between-text`.
  - **Origem das imagens:** Assets locais otimizados em `public/images/` baseados nos serviços reais da L.O no Google Maps.
- **Layout dos Comentários:** `reviews-editorial-slider` (nota gigante `5,0 ★`, barra de `52×5★ / 1×4★` e tópicos reais à esquerda + citações navegáveis de Fillipe Marchi, Antonio Dantas, Tiago Faustino, Paola Amanda e KENNEL DA ROÇA à direita com link oficial para o Google Maps).

---

## 6. Instrução para a Etapa 02 (`ui-ux-pro-max`)

```bash
python .agents/skills/ui-ux-pro-max/scripts/search.py "home services hvac electrical dark technical precision" --design-system --persist -p "L.O Ar Condicionado e Elétrica" --output-dir "lo-ar-condicionado"
```

- Após gerar o `MASTER.md`, valide e **sobrescreva** no `MASTER.md` as seções de **Color Palette**, **Typography** (mantendo `Syne` + `DM Sans` + `PetricorCaligrafia` + `Petricor`) e **Section Order** caso o script retorne cores/fontes genéricas divergentes deste `LAYOUT_BRIEF.md`.
