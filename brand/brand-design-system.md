# Sistema de Design de Marca: UNA inglês online

> **Marca:** `UNA` `inglês online` *(por Bruna Tioma)*  
> **Público:** Adultos brasileiros em busca de inglês prático e confiante para vida real, carreira, viagens e exames  
> **Direção Visual:** Estúdio Acolhedor & Humano (*Warm & Approachable Studio, Light-First*)  
> **Canais Cobertos:** Site Web (Next.js), Redes Sociais (Instagram, WhatsApp, LinkedIn) e Materiais do Aluno (Apostilas A4 & Slides `16:9`)  
> **Identificadores Placeholder:** `@unainglesonline`, `unainglesonline.com.br`, `contato@unainglesonline.com.br`  
> **Tagline Principal:** *"Inglês real, com confiança."* *(acentos opcionais em inglês: "Speak with confidence" e "One, Two, Three: Speak!")*

---

## 1. Arquitetura & Essência da Marca

A **UNA inglês online** é uma escola boutique de inglês ao vivo, nascida da prática pedagógica de **Bruna Tioma** (fundadora e professora principal).

- **Por que "UNA"?** O nome une dois significados naturais: uma referência afetiva a **Br*una*** e a ideia de **união / conexão um-a-um**, unindo o aluno ao inglês falado na vida real, sem barreiras nem intimidação.
- **Relação UNA + Bruna Tioma:** **UNA inglês online** é a marca principal (pronta para crescer além de uma única professora), enquanto **Bruna Tioma** aparece como fundadora, rosto e curadora metodológica (*"UNA inglês online, por Bruna Tioma"*).
- **Posicionamento:** Aulas 100% ao vivo e personalizadas (individuais 1:1 e pequenos grupos) focadas em destravar a fala com método prático, acolhimento e clareza.

---

## 2. Sistema de Cores (Estúdio Acolhedor, Light-First)

A paleta substitui contrastes frios de preto/branco puros por **creme quente, linho, carvão suave, terracota e verde sálvia**, transmitindo calma, proximidade e sofisticação artesanal.

### Proporção de Uso (`~85% Claro / ~15% Escuro`)
- **~85% Superfícies Claras Quentes:** Creme (`#FAF7F2`), Branco Quente (`#FFFFFF`) e Linho (`#F2ECE3`) dominam site, carrosséis educativos e apostilas.
- **~15% Contraste Espresso:** Marrom-carvão quente (`#1C1917`) reservado exclusivamente para o rodapé do site, cartões pontuais de citação no Instagram ou faixas de fechamento.

### Tokens de Cor

| Token CSS | Hex / Valor | Nome | Papel & Regras de Uso |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FAF7F2` | Creme Quente | Fundo principal do site, capa de carrosséis e slides de aula. |
| `--bg-surface` | `#FFFFFF` | Branco Quente | Cards elevados, formulários, caixas de exercício e fundo de apostilas A4 para impressão. |
| `--bg-linen` | `#F2ECE3` | Linho Suave | Seções secundárias, blocos de destaque suave, citações e fundos de tags neutras. |
| `--bg-espresso` | `#1C1917` | Espresso Quente | Superfície escura pontual (~15%): rodapé do site e cards de alto contraste no Instagram. |
| `--border-subtle` | `#E5DDD2` | Borda Areia | Divisórias `1px`, contornos de cards e campos de formulário em repouso. |
| `--border-strong` | `#CFC3B4` | Borda Argila | Contornos de botões secundários, foco suave e tabelas em apostilas. |
| `--ink-primary` | `#1F1D1A` | Carvão Quente | Títulos, corpo principal e ícones em fundo claro (`15.6:1` sobre `#FAF7F2`). |
| `--ink-secondary` | `#5C554D` | Sépia Suave | Subtítulos, descrições, metadados e legendas (`6.7:1` sobre `#FAF7F2`). |
| `--ink-muted` | `#756C62` | Pedra Quente | Placeholders, rodapés discretos e numeração de página (`4.7:1` sobre `#FAF7F2`). |
| `--ink-on-dark` | `#FAF7F2` | Creme sobre Escuro | Texto principal sobre `#1C1917` e botões Terracota. |
| `--accent-terracotta` | `#C85A44` | Terracota UNA | Acento principal da marca: CTAs primários, ponto do monograma, destaques de foco. |
| `--accent-terracotta-hover` | `#B04A36` | Terracota Intenso | Estado `:hover` de botões primários e links de texto pequeno (garante `>= 4.8:1` sobre `#FAF7F2`). |
| `--accent-terracotta-soft` | `#F9EBE7` | Terracota Lavado | Fundo suave de alertas amigáveis, etiquetas de destaque e seleção de texto. |
| `--accent-sage` | `#5E7146` | Verde Sálvia | Acento secundário calmo: badges de nível CEFR, selos de metodologia e links secundários (`5.1:1` sobre `#FAF7F2`). |
| `--accent-sage-soft` | `#E7EDE0` | Sálvia Lavado | Fundo de pills CEFR (`A1–C2`), dicas de estudo e caixas de vocabulário em apostilas. |
| `--semantic-success` | `#2F7D4E` | Folha (Sucesso) | Confirmação de agendamento, acertos em exercícios e feedback positivo. |
| `--semantic-warn` | `#B46D1B` | Ocre (Atenção) | "Falsos cognatos", dicas de pronúncia e notas de atenção. |
| `--semantic-error` | `#B93838` | Carmim Suave (Erro) | Erros de validação em formulários e exemplos de "como evitar" (*common mistakes*). |

### Regras de Contraste & Acessibilidade
- Nunca usar texto pequeno (`< 18px`) em `#C85A44` direto sobre `#FAF7F2`; para links e textos corridos em terracota, usar `--accent-terracotta-hover` (`#B04A36`, contraste `>= 4.8:1` WCAG AA).
- Sobre botões em `#C85A44`, usar texto em `#FFFFFF` ou `#FAF7F2` com peso `>= 600` (`14px+`).
- Manter anel de foco visível (`3px solid #C85A44`, `outline-offset: 3px`) em todos os elementos interativos.

---

## 3. Tipografia (`Bricolage Grotesque` + `DM Sans`)

Ambas as fontes são gratuitas no Google Fonts e fáceis de usar no Next.js (`next/font/google`), Canva, Google Slides e documentos PDF.

| Papel | Família | Pesos | Uso & Estilo |
| :--- | :--- | :--- | :--- |
| **Display & Títulos** | `Bricolage Grotesque` | `600` SemiBold, `700` Bold, `800` ExtraBold | Wordmark `UNA`, títulos de seção, headlines de hero, capas de carrossel e títulos de slides. |
| **UI, Corpo & Materiais** | `DM Sans` | `400` Regular, `500` Medium, `600` SemiBold, `700` Bold | Parágrafos, botões, formulários, legendas de Instagram, exercícios em apostilas A4 e metadados. |

### Regras de Caixa & Ritmo
- **Prefira *Sentence case* (frase normal):** Evite blocos longos em `CAIXA ALTA`. Reserve `uppercase` apenas para o wordmark `UNA`, micro-etiquetas (`11–12px`, `letter-spacing: 0.08em`) e códigos CEFR (`B1`, `C1`).
- **Tracking:** Títulos em `Bricolage Grotesque` usam tracking levemente fechado (`-0.02em` a `-0.03em`) e entrelinha firme (`1.08–1.18`).
- **Leitura confortável:** Corpo em `DM Sans` sempre com `line-height` entre `1.55` e `1.65` e largura máxima de `62–68` caracteres por linha.

### Escala Tipográfica por Canal

| Nível | Web (Responsivo) | Instagram (`1080×1350`) | Apostila A4 (`PDF`) | Slide Aula (`16:9`) |
| :--- | :--- | :--- | :--- | :--- |
| **Hero / Capa** | `clamp(2.25rem, 4.5vw, 3.75rem)` | `76–92px` | `24pt` | `54–64px` |
| **H2 / Seção** | `clamp(1.65rem, 3vw, 2.5rem)` | `48–56px` | `16pt` | `36–42px` |
| **H3 / Card** | `1.25rem–1.5rem` | `34–40px` | `12.5pt` | `26–30px` |
| **Corpo** | `1rem` (`16px`) | `28–32px` | `10.5–11pt` | `22–26px` |
| **Micro / Tag** | `0.75rem–0.8125rem` (`12–13px`) | `22–24px` | `8.5–9pt` | `16–18px` |

---

## 4. Logotipo & Monograma (`brand/logos/`)

A assinatura visual da UNA combina o **wordmark tipográfico `UNA` + `inglês online`** com o **monograma `U` + ponto terracota** (que representa voz, conexão e unidade).

### Arquivos Disponíveis em `brand/logos/`
- [`una-lockup-light.svg`](logos/una-lockup-light.svg): lockup horizontal principal para fundos claros (`#FAF7F2` / `#FFFFFF`).
- [`una-lockup-dark.svg`](logos/una-lockup-dark.svg): lockup horizontal para fundos escuros (`#1C1917`).
- [`una-monogram-terracotta.svg`](logos/una-monogram-terracotta.svg): monograma principal (avatar Instagram/WhatsApp, favicon, capa de slide).
- [`una-monogram-dark.svg`](logos/una-monogram-dark.svg): monograma em Espresso Quente com ponto terracota.
- [`una-monogram-light.svg`](logos/una-monogram-light.svg): monograma em Creme com borda Areia (ideal para cabeçalho de apostila A4).

### Regras de Proteção & Uso
- **Área de respiro:** Manter margem livre equivalente a pelo menos `0.5×` a altura do monograma ao redor de qualquer assinatura.
- **Tamanho mínimo:** Monograma `>= 20px` na web (`8mm` impresso); lockup horizontal `>= 130px` de largura na web (`36mm` impresso).
- **Não fazer:** Não esticar, não aplicar sombras pesadas ou neon, não colocar o lockup escuro sobre fotos sem contraste e não escrever *"Una"* em itálico decorativo no logotipo.

---

## 5. Tom de Voz & Uso Bilíngue (PT-BR + Inglês)

A UNA fala como uma professora experiente, acolhedora e direta: **sem promessas milagrosas** e **sem formalidade intimidadora**.

### Pilares de Voz
1. **Acolhedor sem ser infantil:** Trata o aluno adulto por **"você"**, respeita sua rotina e reconhece que travar ao falar inglês é normal.
2. **Direto e prático:** Explica o próximo passo com clareza (como funciona a aula, o que você pratica, como agendar).
3. **Encorajador e realista:** Foca em progresso consistente e comunicação real, não em perfeição gramatical paralisante.

### Uso de Inglês nos Textos
- **PT-BR é sempre o idioma principal** em vendas, explicações e navegação.
- **Inglês aparece como acento contextual:** micro-títulos, selos ou exemplos práticos (*"Speak with confidence"*, *"Real-life English"*, *"One, Two, Three: Speak!"*), sempre claros mesmo para iniciantes (`A1`).

### Diga vs. Evite

| ✅ Diga assim (Jeito UNA) | ❌ Evite (Clichê de cursinho) |
| :--- | :--- |
| *"Destrave sua conversa no seu ritmo, com aulas ao vivo sob medida."* | *"Fique fluente em 90 dias com método secreto infalível!"* |
| *"Errar faz parte do caminho: aqui você tem um espaço seguro para praticar."* | *"Chega de passar vergonha falando inglês errado!"* |
| *"Vamos conversar 15 minutos e montar um plano para o seu objetivo."* | *"GARANTA SUA VAGA AGORA! ÚLTIMAS HORAS!!"* |
| *"Inglês para reuniões, entrevistas e viagens reais."* | *"Domine o inglês corporativo de alta performance."* |

---

## 6. Fotografia & Direção Visual

- **Iluminação & Paleta:** Luz natural difusa, tons quentes de madeira, café, papel e tecidos neutros que conversem com `#FAF7F2` e `#C85A44`.
- **Retratos da Bruna:** Expressões genuínas e acolhedoras (olhar direto, sorriso natural, ambiente de aula/estúdio real com notebook ou caderno).
- **Molduras:** Cantos arredondados generosos (`16px` em cards médios, `24px` em fotos de destaque no hero). Evitar cortes secos de `0px` ou recortes artificiais com sombra dura.
- **Elementos Gráficos:** Acentos orgânicos discretos: pills, divisórias finas `#E5DDD2` e sublinhados sutis em terracota ou sálvia. Nunca sobrecarregar com stickers, setas gigantes ou gradientes neon.

---

## 7. Componentes de Interface Web

Todos os componentes web seguem bordas suaves, superfícies táteis e contraste confortável.

- **Raios de Borda:** `--radius-sm: 10px` (inputs, badges quadrados), `--radius-md: 16px` (cards, modais), `--radius-lg: 24px` (fotos de destaque, banners) e `--radius-pill: 999px` (botões, tags CEFR).
- **Sombras Quentes:**
  - `--shadow-soft: 0 8px 24px rgba(31, 29, 26, 0.06)` (cards elevados)
  - `--shadow-float: 0 20px 48px rgba(31, 29, 26, 0.12)` (modais e popovers)

### Anatomia dos Componentes Principais
1. **Botão Primário:** Pill (`999px`), fundo `--accent-terracotta` (`#C85A44`), texto `#FAF7F2` (`DM Sans 600`, `14–15px`), hover `#B04A36` com leve elevação (`translateY(-1px)`).
2. **Botão Secundário:** Pill transparente com borda `1.5px solid #CFC3B4`, texto `#1F1D1A`, hover fundo `--bg-linen` (`#F2ECE3`).
3. **Badges de Nível CEFR (`A1–C2`):** Pill compacto em `--accent-sage-soft` (`#E7EDE0`) com texto `--accent-sage` (`#5E7146`, `DM Sans 600`, `12px`).
4. **Card de Programa:** Fundo `#FFFFFF`, borda `1px solid #E5DDD2`, `radius: 20px`, imagem `4:3` arredondada no topo, tag sálvia, título em `Bricolage Grotesque 700` e descrição curta em `DM Sans`.
5. **Card de Depoimento:** Fundo `#F2ECE3` (Linho), aspas sutis em terracota, relato natural do aluno em `DM Sans`, nome e contexto (ex.: *"Marina, Engenheira de Software (B2)"*).
6. **Formulário / Modal de Aula Experimental:** Fundo `#FFFFFF`, borda `#E5DDD2`, inputs com fundo `#FAF7F2` e foco `2px solid #C85A44`, CTA direto sem burocracia.

---

## 8. Linguagem de Movimento & Interação (*Soft & Fluid*)

**Sensação-assinatura:** *Suave, acolhedora e fluida, sem saltos bruscos nem efeitos chamativos.*

| Parâmetro | Especificação | Uso |
| :--- | :--- | :--- |
| **Curva de Entrada** | `cubic-bezier(0.22, 1, 0.36, 1)` | Aparição de cards, modais, seções ao rolar e slides em Reels. |
| **Curva de Saída** | `cubic-bezier(0.4, 0, 1, 1)` | Fechamento limpo de modais, toasts e tooltips. |
| **Duração de Entrada** | `280ms – 360ms` | Translação curta (`10–12px` no eixo Y) + fade suave (`0 -> 1`). |
| **Duração de Saída** | `200ms` | Saída ágil para não atrasar a próxima ação do usuário. |
| **Hover de Cards / Botões** | `220ms` | Elevação discreta (`-2px`), troca suave de cor/borda. |
| **Acessibilidade** | `@media (prefers-reduced-motion: reduce)` | Desativa translações e reduz animações a crossfade instantâneo. |

---

## 9. Templates de Redes Sociais (Instagram)

### Carrossel Educativo (`4:5`, `1080×1350px`)
- **Margem Segura:** `84px` nas laterais, `96px` no topo e rodapé.
- **Capa:** Fundo `#FAF7F2` (ou `#1C1917` em posts pontuais de impacto), pill de categoria em Sálvia Lavado (`Dica de Pronúncia` / `Inglês na Prática`), título em `Bricolage Grotesque 800` (`76–88px`) com 1 expressão destacada em Terracota, assinatura `@unainglesonline` + monograma no rodapé.
- **Slide Interno (Dica de Inglês):** Fundo `#FAF7F2`, card branco `#FFFFFF` centralizado com comparação clara (`❌ Em vez de dizer...` em Carmim suave vs. `✅ Diga assim...` em Sálvia), exemplo em contexto e micro-nota de pronúncia.

### Reels & Stories (`9:16`, `1080×1920px`)
- **Zonas Seguras da UI do Instagram:** Manter textos e elementos-chave fora dos `250px` superiores e `380px` inferiores (e `120px` livres na borda direita para os ícones de curtir/comentar).
- **Capa de Reels:** Foto natural da Bruna com scrim inferior quente suave (`linear-gradient` de `rgba(28, 25, 23, 0)` para `rgba(28, 25, 23, 0.78)`), título curto (`3–5 palavras`) em `Bricolage Grotesque 800` centralizado no recorte `4:5` do feed, e tag pill Terracota acima.

---

## 10. Materiais do Aluno (Apostila A4 & Slide `16:9`)

### Apostila / Worksheet A4 (`210×297mm`, PDF)
- **Econômico para impressão:** Fundo branco puro `#FFFFFF` (nunca chapar fundo creme ou escuro na folha inteira), usando `#FAF7F2` / `#E7EDE0` apenas em caixas pequenas de vocabulário e destaque.
- **Margens:** `18mm` laterais, `16mm` topo/rodapé.
- **Cabeçalho:** Lockup `UNA inglês online` à esquerda (`36mm`), badge de nível CEFR (`B1 / Conversação`) e número da aula à direita, separados por linha fina `#E5DDD2`.
- **Blocos Padrão:**
  1. *Warm-up / Conversation Starters* (caixa Linho suave `#FAF7F2`).
  2. *Key Vocabulary & Expressions* (tabela limpa com coluna *Expression*, *Meaning* e *Real-life Example*).
  3. *Practice / Your Turn* (linhas pontilhadas em `#CFC3B4` com altura confortável de `9mm` para escrita à mão).
- **Rodapé:** `UNA inglês online (por Bruna Tioma)` à esquerda, `unainglesonline.com.br` ao centro e número da página à direita.

### Slide de Aula Ao Vivo (`16:9`, `1920×1080px`)
- **Canvas:** `#FAF7F2` (reduz fadiga visual em videochamadas longas no Google Meet/Zoom).
- **Área de Câmera Livre:** Reservar o canto superior direito (`320×200px`) livre de conteúdo crítico caso a câmera da professora ou do aluno fique flutuando ali.
- **Regra de Legibilidade:** Nunca usar texto menor que `22px` em `1080p`; máximo de `1` ideia principal ou `4` tópicos por slide, com destaques em Terracota (`#C85A44`) e caixas de vocabulário em Sálvia Lavado (`#E7EDE0`).
