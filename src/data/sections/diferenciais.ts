/**
 * Dados da seção "Diferenciais" (biblioteca B2, fase: autoridade).
 *
 * Texto e foto em curva, com os 5 diferenciais em uma faixa abaixo. São 5 exatos: a faixa tem 5 colunas.
 */
import type { IconName } from '@data/icons'
import type { Photo } from '@data/types'

import cenario from '@assets/diferenciais/cenario.jpg'
import pessoa from '@assets/diferenciais/pessoa.png'

export interface Reason {
  icon: IconName
  title: string
  description: string
}

export const why = {
  eyebrow: 'Por que a PROFILTRO',
  titleLines: ['Contaminação', 'microbiológica pode', 'comprometer', 'processos e lotes.'],
  text: 'Por isso a seleção do filtro parte do gás, do desafio microbiológico e do protocolo de integridade do seu processo.',
  scene: { src: cenario, alt: 'Bancada de aço em área industrial com tubulação' },
  /** No lugar da pessoa recortada (sem foto de equipe no material): produtos, com sombra e reflexo próprios. */
  person: {
    src: pessoa,
    alt: 'Cartuchos filtrantes Parker TETPOR AIR e HIGH FLOW BIO-X',
  },
  reasons: [
    {
      icon: 'clock',
      title: 'Experiência acumulada',
      description: '41 anos de experiência na seleção de soluções.',
    },
    {
      icon: 'sliders',
      title: 'Seleção técnica',
      description: 'Por gás, desafio microbiológico e integridade.',
    },
    {
      icon: 'layers',
      title: 'Duas tecnologias',
      description: 'Membrana PTFE ou meio de profundidade.',
    },
    {
      icon: 'vapor',
      title: 'Esterilizável a vapor',
      description: 'Até 142\u00a0°C, com ciclos conforme o cartucho.',
    },
    {
      icon: 'clipboard-check',
      title: 'Integridade testada',
      description: 'BIO-X e TETPOR AIR testados antes do envio.',
    },
  ],
} as const satisfies {
  eyebrow: string
  titleLines: readonly string[]
  text: string
  scene: Photo
  person: Photo
  reasons: readonly [Reason, Reason, Reason, Reason, Reason]
}
