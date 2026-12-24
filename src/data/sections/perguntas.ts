/**
 * Dados da seção "Perguntas frequentes" (biblioteca B2, fase: autoridade).
 *
 * 4 a 8 perguntas. Servem para derrubar a última objeção antes do formulário, não
 * para explicar o produto — isso é trabalho das seções de oferta. Se a resposta
 * passar de 3 linhas, a objeção é grande demais para um acordeão e merece seção.
 *
 * As perguntas são as que o comercial realmente ouve, na palavra do cliente.
 */
export interface Question {
  id: string
  question: string
  answer: string
}

export const faq = {
  eyebrow: 'Perguntas frequentes',
  title: 'Dúvidas antes de pedir a cotação',
  /** Trecho do título em azul. */
  titleHighlight: 'pedir a cotação',
  text: 'O que considerar para escolher um filtro de ar estéril industrial.',
  items: [
    {
      id: 'escolha',
      question: 'Qual filtro estéril escolher?',
      answer:
        'Depende do gás, do desafio microbiológico e do protocolo de integridade. TETPOR II e TETPOR AIR usam membrana PTFE; o HIGH FLOW BIO-X usa meio de profundidade, com vazão típica de 2 a 3 vezes a dos filtros de membrana.',
    },
    {
      id: 'prazo',
      question: 'Qual o prazo de entrega?',
      answer: 'Consulte disponibilidade e configuração com a equipe.',
    },
    {
      id: 'vapor',
      question: 'Os cartuchos podem ser esterilizados a vapor?',
      answer:
        'Sim, até 142\u00a0°C, em ciclos de 30 minutos. O TETPOR II suporta até 225 ciclos; o TETPOR AIR e o BIO-X, até 120.',
    },
    {
      id: 'integridade',
      question: 'Como verificar a integridade do filtro?',
      answer: 'Por fluxo difusional ou desafio de aerossol, conforme a ficha de cada cartucho.',
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  items: readonly Question[]
}
