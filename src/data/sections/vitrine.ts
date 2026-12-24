/**
 * Dados da seção "Vitrine de produtos" (biblioteca B2, fase: oferta).
 *
 * Fotos recortadas rente ao produto, com fundo transparente: o cartão ajusta cada uma pela base.
 * O primeiro grupo vira o cabeçalho da grade; os seguintes, um cartão azul antes dos seus produtos.
 * Aqui o segundo não tem produtos: o cartão azul é o caminho de quem não sabe qual cartucho pedir.
 */
import type { Photo } from '@data/types'

import produto1 from '@assets/vitrine/produto-1.png'
import produto2 from '@assets/vitrine/produto-2.png'
import produto3 from '@assets/vitrine/produto-3.png'

/** Linha de produtos, que corresponde a um grupo de anúncio. */
export interface ShowcaseGroup {
  id: string
  label: string
  /** Frase curta sob o nome do grupo. */
  text: string
  /** Âncora do grupo, para sitelinks e URL final por grupo de anúncio. */
  anchor: string
  /** Vai para o campo "Interesse" do formulário. Vazio usa o nome do grupo. */
  interesse?: string
}

export interface ShowcaseItem {
  id: string
  /** id de um grupo de `groups`. */
  group: string
  /** Vai para o campo "Interesse" do formulário. */
  title: string
  /** O mesmo título, quebrado como aparece no cartão: uma ou duas linhas. */
  titleLines: readonly string[]
  /** 1 frase, 50–90 caracteres. */
  description: string
  photo: Photo
}

/** Opção do campo "Interesse" para quem não sabe o cartucho. */
export const AJUDA = 'Ajuda para escolher o cartucho'

export const showcase = {
  eyebrow: 'Soluções Parker',
  title: 'Cartuchos Parker para ar e gases de processo',
  text: 'Controle microbiológico em gases de processo, com três cartuchos e duas tecnologias de filtração.',
  groups: [
    {
      id: 'solucoes',
      label: 'Filtros estéreis para ar e gases',
      text: 'Retenção de 0,01\u00a0µm em gás, com membrana PTFE ou meio de profundidade.',
      anchor: 'solucoes',
    },
    {
      id: 'escolher',
      label: 'Qual filtro estéril escolher?',
      text: 'Depende do gás, do desafio microbiológico e do protocolo de integridade. Envie os dados e avalie sua aplicação.',
      anchor: 'escolher',
      interesse: AJUDA,
    },
  ],
  items: [
    {
      id: 'tetpor-ii',
      group: 'solucoes',
      title: 'HIGH FLOW TETPOR II',
      titleLines: ['HIGH FLOW', 'TETPOR II'],
      description: 'Membrana PTFE de grau esterilizante, até 225 ciclos de vapor.',
      photo: {
        src: produto1,
        alt: 'Cartuchos filtrantes Parker HIGH FLOW TETPOR II em quatro comprimentos',
      },
    },
    {
      id: 'tetpor-air',
      group: 'solucoes',
      title: 'TETPOR AIR',
      titleLines: ['TETPOR AIR'],
      description: 'Membrana PTFE com pré\u2011filtro, para ar e gases de processo.',
      photo: { src: produto2, alt: 'Cartuchos filtrantes Parker TETPOR AIR' },
    },
    {
      id: 'bio-x',
      group: 'solucoes',
      title: 'HIGH FLOW BIO-X',
      titleLines: ['HIGH FLOW', 'BIO-X'],
      description:
        'Meio de profundidade hidrofóbico, vazão típica de 2 a 3 vezes a dos filtros de membrana.',
      photo: { src: produto3, alt: 'Cartucho filtrante Parker HIGH FLOW BIO-X' },
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  groups: readonly ShowcaseGroup[]
  items: readonly ShowcaseItem[]
}
