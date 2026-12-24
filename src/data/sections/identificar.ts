/**
 * Dados da seção "Painel de apoio" (biblioteca B2, fase: apoio).
 *
 * Painel navy com 6 dados que o visitante pode enviar sem ter a especificação em
 * mãos. São 6 exatos: é o que deixa o painel da altura da tabela ao lado, e a lista
 * fecha em 2 colunas no tablet.
 */
import type { IconName } from '@data/icons'

export interface SupportItem {
  icon: IconName
  label: string
  hint: string
}

export const supportPanel = {
  eyebrow: 'Suporte à especificação',
  title: 'Quais dados enviar para a cotação?',
  text: 'Informe o gás e as condições do ponto de uso. A seleção do cartucho parte desses dados.',
  microcopy: 'Atendimento B2B para especificação e reposição.',
  items: [
    { icon: 'particles', label: 'Gás', hint: 'ar comprimido, CO₂, N₂ ou outro' },
    { icon: 'trend-up', label: 'Vazão', hint: 'no ponto de uso' },
    { icon: 'gauge', label: 'Pressão', hint: 'de operação' },
    { icon: 'thermometer', label: 'Temperatura', hint: 'do gás e do ambiente' },
    { icon: 'vapor', label: 'Esterilização', hint: 'vapor, autoclave e ciclos' },
    { icon: 'camera', label: 'Cartucho atual', hint: 'código ou foto da etiqueta' },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  microcopy: string
  items: readonly [SupportItem, SupportItem, SupportItem, SupportItem, SupportItem, SupportItem]
}
