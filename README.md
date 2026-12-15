# Nutricionista Mariana Praetzel — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Mariana Praetzel**, nutricionista materno-infantil (CRN2 17356) em Porto Alegre/RS, com atendimento online para todo o Brasil, dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (o mesmo dos sites da Lenara Limberger, Talia Guimarães, Caroline Piacheski, Beatriz Oliveira, Izabel Campos, Luana Dias e Sabrina Souza). As fontes (Newsreader e DM Sans) usam `font-display: swap`, para nunca caírem em Georgia/Arial.

## Identidade visual

Juntamos as cores dos posts do Instagram dela (fundos rosados, rosé e vinho nos títulos) com as da parede do consultório (oliva, amarelo, laranja, coral e cinza):

| Uso | Token | Cor |
| --- | --- | --- |
| Fundos rosados | `--cream` · `--paper` | `#F6E6DC` · `#FCF5F0` |
| Texto (vinho escuro dos posts) | `--ink` | `#4A2C2A` |
| Destaques dos títulos e botões (rosé-vinho) | `.highlight` · `--btn-rose` | `#A2484D` |
| Etiquetas das seções e ícones (oliva da parede) | `--pink` · `--sage` | `#5E6328` |
| Pêssego e amarelo sobre o escuro | `--terracotta-light` · `--gold` | `#F2C9B8` · `#EBC46C` |
| Blocos escuros (diferenciais, Sobre, contato, rodapé) | `--block` | `#51551F` |
| Seções claras em rosa | `--sage-tint` | `#F3DDD2` |

Todos os textos passam no contraste AA (4,5:1).

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Infantil Mariana Praetzel"): endereço (sala 405, Menino Deus), telefone, horários (segunda a sábado, 9h às 17h), formas de pagamento, nota 5,0 (21 avaliações), depoimentos, e as fotos do consultório.
- Site no Canva ([nutricionistamarianapraetzel.my.canva.site](https://nutricionistamarianapraetzel.my.canva.site/site-nutricionista-mariana-praetzel)): CRN2 17356, formação (PUCRS e pós em Nutrição Materno-Infantil, mais de 4 anos de experiência), públicos atendidos, avaliação da seletividade em duas etapas, o que está incluído no acompanhamento, formas de pagamento e o e-book "Chega de Guerra à Mesa".
- Instagram [@nutrimaripraetzel](https://www.instagram.com/nutrimaripraetzel/): "Te ajudo a transformar a relação da criança com a comida", online para todo o Brasil e presencial em Porto Alegre.

Os depoimentos são avaliações reais do Google, só com ajustes de pontuação e digitação. Os valores das consultas (que estão no site do Canva) ficaram de fora: o site diz que eles são informados pelo WhatsApp.

## Logo

Não encontramos um logo dela publicado, então foi criado um logo provisório: três arcos (coral, oliva e amarelo, como a parede do consultório), "Mariana Praetzel" em Newsreader e "NUTRICIONISTA INFANTIL" em DM Sans. Se ela tiver um logo, vale substituir.

## Imagens que mudam por cliente

Em `public/assets/images/`, todas em WebP:

| Imagem | Arquivo | Tamanho | Origem |
| --- | --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-mariana-praetzel.webp` · `hero-mobile-mariana-praetzel.webp` | 1920×1000 · 860×906 (recorte centrado nela, na resolução original) | Foto dela diante do mural de arcos, enviada pelo estúdio |
| Prévia de link (Open Graph) | `og-mariana-praetzel.webp` | 1200×630 | Hero + logo |
| Sobre a profissional | `sobre-mariana-praetzel.webp` | 920×1200 | Foto dela no consultório, enviada pelo estúdio (recorte centrado nela) |
| Consultório | `consultorio-mariana-praetzel.webp` | 1160×760 | Google |
| Cantinho das crianças | `atendimento-mariana-praetzel.webp` | 1160×760 | Google |
| Folhas do fundo | `fundo-folhas-mariana-praetzel.webp` | 1183×376 | Folhas do template, em oliva |
| Favicon | `favicon-mariana-praetzel.webp` | 256×256 | Arcos do logo |

## Pendências antes da publicação definitiva

- **Logo oficial** e **e-mail** de contato, se existirem.
- **Instagram:** o site do Canva cita @nutrimarianapraetzel, mas o perfil ativo é @nutrimaripraetzel (usado no site).

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main` (em Settings → Pages, a fonte precisa estar em "GitHub Actions").
