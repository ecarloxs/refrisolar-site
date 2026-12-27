# Refrisolar — site institucional

Site institucional da **Refrisolar — Refrigeração e Climatização** (Queimadas e
Campina Grande, Paraíba). Página única, estática, feita para converter visitas em
conversas pelo **WhatsApp**.

- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lucide Icons
- **Publicação:** pronto para a Vercel (100% estático, sem servidor, sem banco, sem chaves)
- **Dependências em produção:** apenas `next`, `react`, `react-dom`, `lucide-react` e `image-size`

> **Leia antes de publicar:** o logotipo oficial e as fotos reais **não foram enviados**
> junto com o briefing. O site já está pronto para recebê-los (veja
> [Logotipo e fotos](#logotipo-e-fotos)), mas, enquanto isso, mostra o nome em texto
> como solução provisória e espaços reservados identificados como "Foto real em breve".
> Nenhuma imagem de terceiros é usada como se fosse trabalho da empresa.

---

## Sumário

1. [Rodar localmente](#rodar-localmente)
2. [Publicar na Vercel](#publicar-na-vercel)
3. [O que preencher depois (e onde)](#o-que-preencher-depois-e-onde)
4. [Logotipo e fotos](#logotipo-e-fotos)
5. [Estrutura de arquivos](#estrutura-de-arquivos)
6. [Funcionalidades](#funcionalidades)
7. [Regras de conteúdo](#regras-de-conteúdo)
8. [Verificações realizadas](#verificações-realizadas)
9. [Limitações e pontos de atenção](#limitações-e-pontos-de-atenção)
10. [Autoavaliação crítica](#autoavaliação-crítica)

---

## Rodar localmente

Requisitos: **Node.js 20.9 ou superior** e npm.

```bash
npm install          # instala as dependências
npm run dev          # servidor de desenvolvimento em http://localhost:3000
```

Para ver exatamente o que irá ao ar:

```bash
npm run build        # build de produção (as rotas saem como "Static")
npm start            # serve o build em http://localhost:3000
```

Outros comandos úteis:

| Comando | O que faz |
| --- | --- |
| `npm run lint` | Verifica o código com ESLint |
| `npm run typecheck` | Verifica os tipos do TypeScript |
| `npm run check:content` | Procura no código conteúdo proibido (linha branca, números inventados, superlativos, horários, avaliações) |
| `npm run check:content -- --built` | Faz a mesma verificação no HTML gerado e confere metadados, frases-chave de SEO e dados estruturados (rode depois do `build`) |
| `npm run check` | `lint` + `typecheck` + `check:content` |
| `npm run fotos` | Otimiza fotos originais para a web (veja [Logotipo e fotos](#logotipo-e-fotos)) |

---

## Publicar na Vercel

1. Envie esta pasta para um repositório no GitHub (a pasta `node_modules` e a `.next`
   já estão no `.gitignore`).
2. Em [vercel.com](https://vercel.com), clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta **Next.js** sozinha. Não é preciso mudar *Build Command*,
   *Output Directory* nem *Install Command*. Clique em **Deploy**.
4. **Domínio próprio:** em *Settings → Domains*, adicione o domínio e siga as instruções de DNS.
5. **Depois que o domínio estiver ativo**, em *Settings → Environment Variables* crie:

   ```
   NEXT_PUBLIC_SITE_URL = https://www.seudominio.com.br
   ```

   (sem barra no final) e faça um novo deploy. Essa variável alimenta *canonical*, sitemap,
   robots, Open Graph e dados estruturados. Sem ela, o site usa o endereço padrão da Vercel
   automaticamente, o que já funciona, mas não é o ideal para o Google quando houver domínio próprio.
6. **Google Search Console:** cadastre o domínio e envie `https://www.seudominio.com.br/sitemap.xml`.
   O site é preparado tecnicamente para busca local, mas **ninguém pode prometer posição no Google**.

Observações:

- Versões de teste (*preview*) da Vercel ficam automaticamente com `Disallow: /` no `robots.txt`,
  para não serem indexadas. Apenas o deploy de **produção** é indexável.
- Nenhuma chave, senha ou credencial é usada pelo projeto. O arquivo `.env.example` só documenta
  a variável opcional acima.

---

## O que preencher depois (e onde)

Todos os dados comerciais ficam em `src/config/`. **Campo vazio não aparece no site** e não vai
para os dados estruturados de SEO: nada é inventado.

| O quê | Onde | Observação |
| --- | --- | --- |
| **Logotipo oficial** | `public/brand/logo.svg` (ou `.png`/`.webp`) | Cabeçalho, rodapé e imagem de compartilhamento passam a usá-lo sozinhos |
| Logotipo para fundo escuro (opcional) | `public/brand/logo-branco.svg`/`.png` | Sem ele, o logotipo original é aplicado sobre uma placa clara, sem recolorir |
| Símbolo isolado (favicon) | `public/brand/simbolo.png`/`.svg` | Sem ele, o favicon é um monograma provisório |
| **Instagram** | `src/config/contact.ts` → `instagram.url` e `instagram.handle` | Ao preencher, o link aparece no rodapé e entra nos dados estruturados. Nada mais precisa mudar |
| E-mail (opcional) | `src/config/contact.ts` → `email` | |
| **Endereço físico** | `src/config/business.ts` → `address` | Só aparece no rodapé e no SEO quando preenchido |
| Horário de funcionamento | `src/config/business.ts` → `openingHours` | Texto livre, ex.: `"Seg a sex, 8h às 18h"` |
| Razão social e CNPJ | `src/config/business.ts` → `legalName`, `cnpj` | |
| **Fotos reais** | `public/photos/` e `public/photos/gallery/` | Veja a próxima seção |
| Legendas das fotos da galeria | `src/config/visuals.ts` → `galleryCaptions` | Opcional |
| **Depoimentos reais** | `src/config/content.ts` → `testimonials` | Com lista vazia, a seção **não aparece**. Só inclua depoimentos autênticos e autorizados |
| **Cursos e certificações reais** | `src/config/content.ts` → `team.credentials` | Com lista vazia, o bloco não aparece |
| Textos, FAQ, diferenciais | `src/config/content.ts` | Use `*asteriscos*` para o destaque em itálico serifado |
| Serviços | `src/config/services.ts` | Cada serviço gera seu próprio botão de WhatsApp com mensagem específica |
| Cidades atendidas | `src/config/regions.ts` | |
| Número e mensagens do WhatsApp | `src/config/contact.ts` | O número só existe nesse arquivo; os links são gerados em `src/lib/whatsapp.ts` |
| Títulos e descrição de SEO | `src/config/seo.ts` | |

---

## Logotipo e fotos

### Logotipo

Salve os arquivos **originais, sem alterar**, em `public/brand/`:

```
public/brand/logo.svg            ← obrigatório para trocar o provisório (aceita .png e .webp)
public/brand/logo-branco.svg     ← opcional, para fundos escuros
public/brand/simbolo.png         ← opcional, só o símbolo circular (favicon)
```

O site detecta o arquivo no build e ajusta o tamanho do cabeçalho conforme a proporção
(logotipo horizontal ou vertical). O logotipo nunca é recriado, redesenhado, esticado ou recolorido.

### Fotos

Salve em `public/photos/` (jpg, jpeg, png, webp ou avif):

```
public/photos/hero.jpg            ← foto principal de serviço (primeira dobra)
public/photos/carlos-renato.jpg   ← retrato do responsável
public/photos/equipe.jpg          ← foto da equipe

public/photos/gallery/instalacao-01.jpg
public/photos/gallery/manutencao-02.jpg
public/photos/gallery/higienizacao-01.jpg
public/photos/gallery/camara-fria-01.jpg
public/photos/gallery/comercial-01.jpg
public/photos/gallery/industrial-01.jpg
public/photos/gallery/eletrica-01.jpg
```

A galeria é montada sozinha: a **categoria vem do começo do nome do arquivo** (os prefixos acima);
outros nomes entram em "Serviços". Os filtros e a visualização ampliada (com navegação por
teclado) aparecem automaticamente.

**Fotos grandes de celular?** Coloque as originais em `fotos-originais/` (e as da galeria em
`fotos-originais/galeria/`) e rode:

```bash
npm run fotos
```

O comando corrige a rotação, **remove metadados e localização (GPS)**, reduz para no máximo 2200 px,
comprime e grava os arquivos já com nomes seguros em `public/photos/`. Opções: `--force`, `--max=1800`,
`--quality=80`. Depois, rode `npm run build` e confira.

> Cuidado com a privacidade: antes de publicar, confira se as fotos não mostram rostos de clientes,
> placas de veículos ou documentos sem autorização.

---

## Estrutura de arquivos

```
refrisolar/
├─ public/
│  ├─ brand/                  ← logotipo oficial (coloque aqui)
│  └─ photos/                 ← fotos reais; gallery/ = galeria
├─ scripts/
│  ├─ check-content.mjs       ← verificador de conteúdo proibido, SEO e metadados
│  └─ optimize-photos.mjs     ← otimizador de fotos (npm run fotos)
├─ src/
│  ├─ app/                    ← rotas: página, layout, robots, sitemap, ícones, imagens de compartilhamento, 404 e erros
│  ├─ assets/fonts/           ← fontes hospedadas no próprio site (Archivo e Instrument Serif)
│  ├─ components/
│  │  ├─ brand/               ← logotipo e ícones de marca
│  │  ├─ layout/              ← cabeçalho, rodapé, botão flutuante de WhatsApp, link "pular para o conteúdo"
│  │  ├─ sections/            ← Hero, About, Services, Differentials, Team, Gallery, Regions, Urgency, Faq, FinalCta, Testimonials
│  │  └─ ui/                  ← Button, Container, Section, SectionHeading, PhotoSlot, HeroIllustration
│  ├─ config/                 ← DADOS: business, contact, content, services, regions, navigation, seo, visuals
│  └─ lib/                    ← utilitários: whatsapp, photos, brand, structured-data, social-image, motion...
├─ .env.example               ← variável opcional NEXT_PUBLIC_SITE_URL
├─ AGENTS.md                  ← aviso do Next.js 16 para ferramentas de código (mantido)
├─ next.config.ts             ← cabeçalhos de segurança, imagens, Tailwind
└─ package.json
```

Princípio: **dados em `src/config/`, aparência em `src/components/`**. Para mudar um texto, um serviço
ou um telefone, não é preciso mexer nos componentes.

---

## Funcionalidades

- **Seções:** cabeçalho fixo com menu e botão de orçamento · hero · institucional (Carlos Renato) ·
  11 serviços em cartões · diferenciais · equipe e qualificações · galeria de trabalhos reais ·
  regiões atendidas · atendimento emergencial e agendamento · perguntas frequentes · chamada final
  para orçamento · rodapé · botão flutuante de WhatsApp.
- **WhatsApp como canal principal:** todos os botões abrem `wa.me/5583999176289` com **mensagem
  pré-preenchida conforme o contexto** (orçamento geral, emergência, agendamento, consulta de cidade e
  uma mensagem própria para cada um dos 11 serviços). Nenhum dado é exigido antes do contato. O campo
  "Em qual cidade você está?" é opcional.
- **Marca:** paleta oficial (azul institucional, turquesa, ciano, branco gelo), tipografia editorial
  (Archivo + Instrument Serif), logotipo carregado de `public/brand/` sem alterações.
- **Animações discretas** (revelação ao rolar, microinterações), todas desligadas para quem usa
  "reduzir movimento" no sistema.
- **Responsivo:** pensado primeiro para celular, com ajustes para tablet e desktop.
- **SEO técnico:** `title`/`description`, canonical, Open Graph e Twitter Card (imagem gerada no build),
  `sitemap.xml`, `robots.txt`, HTML semântico, dados estruturados `HVACBusiness` **sem endereço,
  horário, avaliação ou faixa de preço inventados**, frases locais trabalhadas no texto.
- **Acessibilidade:** link "pular para o conteúdo", navegação completa por teclado, foco visível,
  alvos de toque principais com pelo menos 44 px, menu móvel que fecha com `Esc`, textos alternativos, contraste
  dentro do WCAG AA.
- **Desempenho:** página estática, fontes próprias (sem Google Fonts), nenhum script de terceiros,
  nenhuma requisição a domínios externos no carregamento.
- **Segurança:** cabeçalhos HTTP (`nosniff`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`, HSTS), links externos com `rel="noopener noreferrer"`, sem chaves ou credenciais.
- **Erros:** página 404 própria (com atalho para o WhatsApp) e telas de erro tratadas.
- **Preparado para o futuro:** Instagram (um campo), novas fotos (arquivos), depoimentos reais,
  certificações, endereço e horário (campos prontos, hoje vazios), novos serviços e cidades (listas em `config`).

---

## Regras de conteúdo

Seguem o briefing e são conferidas por `npm run check:content`:

- **Linha branca não é divulgada em nenhuma seção** (geladeiras, freezers domésticos, bebedouros,
  máquinas de lavar, micro-ondas). Os termos nem aparecem no site.
- **Nada inventado:** sem avaliações, depoimentos, certificações, contagem de clientes ou instalações,
  marcas parceiras, garantias, endereço, horários não informados, "melhor empresa" ou "líder de mercado".
- O número do WhatsApp existe em um único arquivo (`src/config/contact.ts`) e os links `wa.me` são
  gerados em um único lugar (`src/lib/whatsapp.ts`).

---

## Verificações realizadas

Tudo abaixo foi **executado de fato** sobre o build de produção (`npm run build` + `next start`), em
ambiente de nuvem com Chromium/Chrome headless. Itens não listados **não foram testados**.

| Verificação | Resultado |
| --- | --- |
| ESLint | Sem erros |
| TypeScript (`tsc --noEmit`) | Sem erros |
| Build de produção | Sucesso; todas as rotas saem como estáticas |
| `check:content` (código e HTML gerado) | 0 erros, 0 avisos; as 6 frases-chave de SEO presentes |
| Bateria no navegador (Playwright/Chromium, 167 verificações) | 167 aprovadas, 0 falhas |
| — Cabeçalhos HTTP, `robots.txt`, `sitemap.xml`, imagens de compartilhamento, ícones, 404 | Conferidos |
| — Metadados (title, description, canonical, Open Graph, Twitter, JSON-LD) | Conferidos; sem endereço, horário, avaliação ou preço nos dados estruturados |
| — Estrutura: um `h1`, hierarquia de títulos sem saltos, landmarks, IDs únicos, links externos | Conferidos |
| — Menu e âncoras (6 itens + logotipo + botões + rodapé), destaque do item ativo | Conferidos |
| — WhatsApp: 34 links, todos `https://wa.me/5583999176289`; mensagens conferidas (incluindo 11 mensagens distintas por serviço); clique real abre o link exato em nova aba | Conferidos |
| — Campo de cidade (vazio, acentos, caracteres especiais, texto longo) | Conferido |
| — FAQ, botão flutuante, navegação por teclado, menu móvel (390 px) | Conferidos |
| — Larguras 320, 360, 390, 412, 600, 768, 820, 1024, 1280, 1440 e 1920 px: sem rolagem horizontal e sem texto fora da tela | Conferido |
| — Sem JavaScript: conteúdo, serviços e links de WhatsApp presentes | Conferido |
| — Sem erros de console nem de rede no carregamento | Conferido |
| axe-core (WCAG 2.0/2.1/2.2 A e AA + boas práticas), desktop, celular, menu aberto e tablet | 0 violações |
| Contraste medido por pixels nos textos sobre gradientes/sobreposições (que o axe não consegue calcular) | Todos acima de 4,9:1 |
| Lighthouse 13.9.1, desktop | Desempenho 100 · Acessibilidade 100 · Boas práticas 100 · SEO 100 |
| Lighthouse 13.9.1, celular (simulação de CPU 4× mais lenta) | Desempenho 90 · Acessibilidade 100 · Boas práticas 100 · SEO 100 (LCP 0,9 s, CLS 0, TBT 410 ms) |
| Peso no celular, cache vazio | ≈ 287 KB transferidos (JS 156 KB, CSS 11 KB, fontes 80 KB, 0 KB de imagens) |
| Campos opcionais preenchidos com **dados de teste temporários** (Instagram, e-mail, endereço, horário, razão social e CNPJ, 3 depoimentos, 2 certificações) | Tudo aparece onde deveria (rodapé, seções e dados estruturados: `sameAs`, `PostalAddress`, `legalName`, `taxID`, `email`); link do Instagram em nova aba com `noopener`; numeração das seções continua sequencial; axe com 0 violações, sem rolagem horizontal e sem erros de console, no desktop e no celular. **Os dados de teste foram removidos**: o projeto sai com esses campos vazios |
| Instalação a partir do `.zip` em uma pasta nova (`npm ci` → `npm run check` → `npm run build` → `check:content --built` → servidor) | Tudo passou; a página respondeu 200 com os links de WhatsApp corretos |
| `npm run fotos` com fotos *sintéticas* (JPG com rotação EXIF e GPS, nome com acento/espaço/maiúscula, PNG) | Rotação corrigida, tamanho limitado a 2200 px, EXIF/GPS removidos, nomes padronizados (ex.: `instalacao-sala-comercial-01.jpg`), PNG convertido para JPG |
| Logotipo e fotos de exemplo *sintéticos* (horizontal, vertical, com versão branca; fotos com rotação EXIF) | 34 verificações por variação aprovadas (carregamento, encaixe no cabeçalho, galeria, filtro, visualização ampliada, foco, sem erros). **Os arquivos de exemplo foram removidos** |

### Não testado

- **Aparelhos reais** (iPhone, Android, tablet): o celular foi *emulado* no Chromium.
- **Safari/WebKit e Firefox:** só foi usado Chromium/Chrome.
- **Leitor de tela de verdade** (NVDA, VoiceOver, TalkBack): só verificação automática (axe) e teclado.
- **Telas de erro** (`error.tsx` e `global-error.tsx`): compilam e passam em lint e tipos, mas não
  foram acionadas em execução. A página 404, essa sim, foi testada.
- **Abertura no aplicativo do WhatsApp:** foi conferido que o link e a mensagem estão exatos, mas o
  aplicativo em si não foi aberto.
- **Deploy real na Vercel:** o projeto é um build estático padrão do Next.js, sem recursos
  especiais, mas a publicação em si não foi executada daqui.
- **Com o logotipo e as fotos reais da empresa:** eles não foram fornecidos. Só foram testados
  arquivos sintéticos.
- **Posicionamento no Google:** não há como testar nem prometer.

---

## Limitações e pontos de atenção

- **Logotipo provisório:** até existir `public/brand/logo.*`, o cabeçalho mostra o nome REFRISOLAR em
  texto, nas cores da paleta. É uma solução temporária, **não** o logotipo oficial. O favicon também é
  provisório até existir `public/brand/simbolo.*`.
- **Hero:** o desenho do ar-condicionado é uma ilustração vetorial original e neutra, um
  espaço de apresentação até haver a foto real em `public/photos/hero.*`.
- **Galeria:** sem fotos, mostra molduras identificadas como "Foto real em breve".
- **`sitemap.xml` e canonical** usam o domínio configurado. Em desenvolvimento aparece `localhost`; em
  produção, o endereço da Vercel ou `NEXT_PUBLIC_SITE_URL`.
- **Next.js 16:** esta versão tem diferenças em relação às anteriores (ex.: `error.tsx` recebe `retry`;
  `images.qualities` é obrigatório; `priority` de imagens foi descontinuado). O arquivo `AGENTS.md`
  orienta ferramentas de código a consultar `node_modules/next/dist/docs/` antes de alterar.
- **Tailwind 4 no Next 16 com Turbopack** usa o carregador `@tailwindcss/turbopack`, configurado em
  `next.config.ts`. Não remova.
- **Content-Security-Policy:** não foi aplicada de propósito (exigiria renderização dinâmica e
  eliminaria o ganho de um site estático). Os demais cabeçalhos de segurança estão ativos.

---

## Autoavaliação crítica

**"Este site passa confiança suficiente para alguém entrar em contato?"**

**Hoje, parcialmente, e por razões claras.** O que já funciona bem: a promessa é clara em segundos (o que
a empresa faz, onde atende, como pedir orçamento), o caminho até o WhatsApp tem no máximo um toque
em qualquer ponto da página, o texto não exagera nem promete o que não pode provar, o carregamento é
rápido e o visual é cuidado. Isso reduz a fricção e a desconfiança que vêm de sites genéricos.

O que **ainda limita a confiança** e só se resolve com material da própria empresa:

1. **Logotipo oficial** no lugar do nome em texto. Este é o ganho de credibilidade mais rápido.
2. **Fotos reais** de serviços, da equipe e do Carlos Renato. Em serviços de climatização, a prova visual
   pesa mais do que qualquer texto.
3. **Depoimentos reais** (com autorização) e **cursos/certificações reais**, se houver.
4. **Endereço e horário**, se a empresa quiser exibi-los; e o **Instagram** assim que existir.

Com esses itens preenchidos, nenhuma mudança de código é necessária: é copiar arquivos e editar campos.

---

## Créditos de fontes

As fontes **Archivo** e **Instrument Serif** são distribuídas sob a SIL Open Font License; as licenças
acompanham o projeto em `src/assets/fonts/`.
