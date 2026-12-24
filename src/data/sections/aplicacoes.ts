/**
 * Dados da seção "Aplicações" (biblioteca B2, fase: prova).
 *
 * 4 cards com foto larga (20:11) e cabeçalho centrado. O card inteiro é o CTA.
 */
import type { Photo } from '@data/types'

import app1 from '@assets/aplicacoes/aplicacao-1.png'
import app2 from '@assets/aplicacoes/aplicacao-2.png'
import app3 from '@assets/aplicacoes/aplicacao-3.png'
import app4 from '@assets/aplicacoes/aplicacao-4.png'

export interface Application {
  id: string
  label: string
  description: string
  photo: Photo
}

export const applications = {
  eyebrow: 'Seleção para seu processo',
  title: 'Onde o processo pede ar e gás estéreis',
  /** Trecho do título em azul. */
  titleHighlight: 'ar e gás estéreis',
  text: 'Da fermentação ao envase, o cartucho muda conforme o gás, a esterilização e o ponto de uso.',
  items: [
    {
      id: 'fermentacao',
      label: 'Fermentação',
      description: 'Ar estéril na alimentação de fermentadores.',
      photo: { src: app1, alt: 'Profissional ao lado de tanques de inox em área de fermentação' },
    },
    {
      id: 'envase',
      label: 'Linhas de envase',
      description: 'Gás estéril no ponto de enchimento.',
      photo: { src: app2, alt: 'Linha de envase com garrafas presas por garras' },
    },
    {
      id: 'laticinios',
      label: 'Laticínios',
      description: 'Controle microbiológico do ar no processo.',
      photo: { src: app3, alt: 'Vasos sanitários em inox domnick hunter e cartuchos filtrantes' },
    },
    {
      id: 'respiro',
      label: 'Respiro de tanques',
      description: 'Filtro de respiro em tanques de água purificada.',
      photo: { src: app4, alt: 'Profissional paramentada sobre tanque de inox em área limpa' },
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  items: readonly [Application, Application, Application, Application]
}
