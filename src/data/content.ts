/**
 * COPY DA ESTRUTURA FIXA.
 *
 * Só o que aparece em Header, Hero, Cotação e Footer — as quatro peças presentes
 * em toda LP do padrão. O copy das seções do meio vive em
 * `src/data/sections/<slug>.ts`, um arquivo por seção escolhida da biblioteca.
 *
 * Transcrito da ficha de execução (`docs/FICHA-LP.md`), campo `conteudo`. O conteúdo
 * que vem no template é o exemplo de referência, com imagens placeholder.
 */
import type { IconName } from './icons'
import type { Photo } from './types'

import heroBg from '@assets/heroBg.jpg'
import heroProdutos from '@assets/heroProdutos.png'

/* ------------------------------------------------------------------ tipos */

export interface HeroPoint {
  icon: IconName
  line1: string
  line2: string
}

export interface TrustItem {
  icon: IconName
  label: string
}

export interface Need {
  id: string
  icon: IconName
  line1: string
  line2: string
  /** Opção do campo "Interesse" do formulário. */
  interesse: string
}

/* ----------------------------------------------------------- vocabulário */

/** Vocabulário fixo de CTA (PROMPT-PADRAO-LP, item 8). Não variar. */
export const cta = {
  primary: 'Solicite sua cotação',
  primaryShort: 'Cotação',
  /** Texto pedido no briefing (hero, item 7), no lugar de "Identifique seu produto". */
  secondary: 'Enviar dados do processo',
} as const

/* ------------------------------------------------------------------ header */

export const header = {
  tagline: 'Filtração de ar e gases',
} as const

/* -------------------------------------------------------------------- hero */

/** Quebras do H1 a partir de tablet; no celular o texto corre livre. */
const titleLines = ['Filtro de ar estéril', 'industrial para', 'processos críticos'] as const

/** Mesmo topo da LP 01 (docs/BRIEFING.md, "Topo da página"), com os textos do briefing da LP 04. */
export const hero = {
  eyebrow: 'Filtração de processo Parker',
  title: titleLines.join(' '),
  titleLines,
  /** Trecho do H1 em azul. */
  titleHighlight: 'ar estéril',
  text: 'Cartuchos Parker com retenção de 0,01\u00a0µm em gases, selecionados conforme a validação e as condições do seu processo.',
  audience: { icon: 'factory', label: 'Atendimento B2B para indústrias' },
  /** Selo sobre a foto: segunda parte em destaque. */
  tag: ['Soluções', 'Parker'],
  banner: { src: heroBg, alt: 'Tubulação de ar comprimido em ambiente industrial' },
  products: {
    src: heroProdutos,
    alt: 'Cartuchos filtrantes Parker HIGH FLOW TETPOR II e TETPOR AIR',
  },
  points: [
    { icon: 'clock', line1: '41 anos de', line2: 'experiência acumulada' },
    { icon: 'layers', line1: 'Filtração de gases', line2: 'com tecnologia Parker' },
    { icon: 'pin', line1: 'Atendimento a indústrias', line2: 'de todo o país' },
  ],
  /** Cada cartão leva à cotação com o campo "Interesse" já preenchido. */
  needs: {
    title: 'O que você precisa resolver?',
    items: [
      {
        id: 'fermentacao',
        icon: 'flask',
        line1: 'Ar estéril para',
        line2: 'fermentação',
        interesse: 'Fermentação',
      },
      {
        id: 'envase',
        icon: 'bottle',
        line1: 'Gás estéril',
        line2: 'no envase',
        interesse: 'Linhas de envase',
      },
      {
        id: 'laticinios',
        icon: 'droplet',
        line1: 'Ar de processo',
        line2: 'em laticínios',
        interesse: 'Laticínios',
      },
      {
        id: 'respiro',
        icon: 'cylinder',
        line1: 'Respiro',
        line2: 'de tanques',
        interesse: 'Respiro de tanques',
      },
      {
        id: 'reposicao',
        icon: 'element',
        line1: 'Repor o',
        line2: 'cartucho atual',
        interesse: 'Reposição de cartucho',
      },
    ],
  },
} as const satisfies {
  eyebrow: string
  title: string
  titleLines: readonly string[]
  titleHighlight: string
  text: string
  audience: TrustItem
  tag: readonly [string, string]
  banner: Photo
  products: Photo
  points: readonly [HeroPoint, HeroPoint, HeroPoint]
  needs: { title: string; items: readonly [Need, Need, Need, Need, Need] }
}

/* ----------------------------------------------------------------- cotação */

export const quote = {
  eyebrow: 'Solicite sua cotação',
  title: 'Informe os dados da aplicação e solicite uma cotação técnica.',
  text: 'Atendimento B2B para especificação e reposição conforme a necessidade, para indústrias de todo o país.',
  trust: [
    { icon: 'sliders-wide', label: 'Seleção técnica' },
    { icon: 'factory-chimney', label: 'Atendimento B2B' },
    { icon: 'pin', label: 'Indústrias de todo o país' },
  ],
  /** Nota de LGPD exibida abaixo do formulário. */
  lgpd: `Seus dados são usados apenas para responder à sua solicitação de cotação, conforme a LGPD.`,
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  trust: readonly [TrustItem, TrustItem, TrustItem]
  lgpd: string
}

/* ------------------------------------------------------------------ footer */

export const footer = {
  credit: { label: 'B2 Marketing Industrial', url: 'https://b2marketingindustrial.com.br' },
} as const
