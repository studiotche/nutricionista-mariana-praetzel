# Nutricionista Mariana Praetzel — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Mariana Praetzel**, nutricionista materno-infantil (CRN2 17356) em Porto Alegre/RS, com atendimento online para todo o Brasil, dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (o mesmo dos sites da Lenara Limberger, Talia Guimarães, Caroline Piacheski, Beatriz Oliveira, Izabel Campos, Luana Dias e Sabrina Souza). As fontes (Newsreader e DM Sans) usam `font-display: swap`, para nunca caírem em Georgia/Arial.

## Identidade visual

Tirada dos arcos coloridos da parede do consultório dela e do site que ela tem no Canva:

| Uso | Token | Cor |
| --- | --- | --- |
| Fundos claros | `--cream` · `--paper` | `#F8F1E7` · `#FDF9F3` |
| Destaques dos títulos e ícones | `--sage` | `#5F6C2C` |
| Botões | `--btn-rose` | `#B4503A` |
| Etiquetas das seções | `--pink` | `#A64934` |
| Pêssego e amarelo sobre o escuro | `--terracotta-light` · `--gold` | `#F4C3B1` · `#F2CF7A` |
| Blocos escuros (diferenciais, Sobre, contato, rodapé) | `--block` | `#4E5A2B` |
| Seções em menta | `--sage-tint` | `#E4F0E8` |

Todos os textos passam no contraste AA (4,5:1).

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Infantil Mariana Praetzel"): endereço (sala 405, Menino Deus), telefone, horários (segunda a sábado, 9h às 17h), formas de pagamento, nota 5,0 (21 avaliações), depoimentos, o retrato e as fotos do consultório.
- Site no Canva ([nutricionistamarianapraetzel.my.canva.site](https://nutricionistamarianapraetzel.my.canva.site/site-nutricionista-mariana-praetzel)): CRN2 17356, formação (PUCRS e pós em Nutrição Materno-Infantil, mais de 4 anos de experiência), públicos atendidos, avaliação da seletividade em duas etapas, o que está incluído no acompanhamento, formas de pagamento, o e-book "Chega de Guerra à Mesa" e a foto da seção "Sobre".
- Instagram [@nutrimaripraetzel](https://www.instagram.com/nutrimaripraetzel/): "Te ajudo a transformar a relação da criança com a comida", online para todo o Brasil e presencial em Porto Alegre.

Os depoimentos são avaliações reais do Google, só com ajustes de pontuação e digitação. Os valores das consultas (que estão no site do Canva) ficaram de fora: o site diz que eles são informados pelo WhatsApp.

## Logo

Não encontramos um logo dela publicado, então foi criado um logo provisório: três arcos (pêssego, sálvia e amarelo, como a parede do consultório), "Mariana Praetzel" em Newsreader e "NUTRICIONISTA INFANTIL" em DM Sans. Se ela tiver um logo, vale substituir.

## Imagens que mudam por cliente

Em `public/assets/images/`, todas em WebP:

| Imagem | Arquivo | Tamanho | Origem |
| --- | --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-mariana-praetzel.webp` · `hero-mobile-mariana-praetzel.webp` | 1920×1000 · 860×900 | Retrato do Google recortado (sem o fundo cinza) sobre arcos desenhados nas cores do consultório |
| Prévia de link (Open Graph) | `og-mariana-praetzel.webp` | 1200×630 | Hero + logo |
| Sobre a profissional | `sobre-mariana-praetzel.webp` | 920×1200 | Foto do site do Canva (original de 533×800, ampliada) |
| Consultório | `consultorio-mariana-praetzel.webp` | 1160×760 | Google |
| Cantinho das crianças | `atendimento-mariana-praetzel.webp` | 1160×760 | Google |
| Folhas do fundo | `fundo-folhas-mariana-praetzel.webp` | 1183×376 | Folhas do template, em sálvia |
| Favicon | `favicon-mariana-praetzel.webp` | 256×256 | Arcos do logo |

## Pendências antes da publicação definitiva

- **Foto do "Sobre":** a do Canva só existe em 533×800; uma versão maior deixaria a imagem mais nítida.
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
