/**
 * Dados da seção "Tabela técnica" (biblioteca B2, fase: oferta).
 *
 * Para quando a oferta se distingue por número, não por foto: medidas, faixas de
 * pressão, potências, bitolas. 3 a 5 colunas e 4 a 10 linhas — acima disso a
 * tabela deixa de ser argumento de venda e passa a ser catálogo, que é PDF.
 *
 * `cells` de cada linha precisa ter exactamente o mesmo tamanho de `columns`.
 */
import type { IconName } from '@data/icons'

export interface SpecRow {
  id: string
  cells: readonly string[]
  /**
   * Linha destacada (a mais vendida, a mais pedida). No máximo uma por tabela.
   * Informe sempre (true/false): com `as const`, campo ausente sai do tipo.
   */
  highlight: boolean
}

export const specs = {
  eyebrow: 'Consulte modelos Parker',
  title: 'Os três cartuchos lado a lado',
  /** Trecho do título em azul. */
  titleHighlight: 'lado a lado',
  text: 'Compare meio filtrante, esterilização e limites de operação antes de enviar os dados do seu processo.',
  columns: ['Característica', 'HIGH FLOW TETPOR\u00a0II', 'TETPOR AIR', 'HIGH FLOW BIO\u2011X'],
  rows: [
    {
      id: 'meio',
      cells: [
        'Meio filtrante',
        'Membrana PTFE hidrofóbica',
        'Membrana PTFE expandida, com pré-filtro',
        'Microfibra de vidro com PTFE',
      ],
      highlight: false,
    },
    {
      id: 'retencao',
      cells: ['Retenção em gás', '0,01\u00a0µm', '0,01\u00a0µm', '0,01\u00a0µm'],
      highlight: false,
    },
    {
      id: 'vapor',
      cells: [
        'Esterilização a vapor, em ciclos de 30\u00a0min',
        'até 225 ciclos a 142\u00a0°C',
        'até 120 ciclos a 142\u00a0°C',
        'até 120 ciclos a 142\u00a0°C',
      ],
      highlight: false,
    },
    {
      id: 'temperatura',
      cells: ['Temperatura contínua máxima', '60\u00a0°C', '70\u00a0°C', '70\u00a0°C'],
      highlight: false,
    },
    {
      id: 'pressao',
      cells: [
        'Pressão diferencial máxima',
        '3,5\u00a0bar a 60\u00a0°C',
        '5,0\u00a0bar a 20\u00a0°C 3,0\u00a0bar a 60\u00a0°C',
        '3,5\u00a0bar a 70\u00a0°C',
      ],
      highlight: false,
    },
    {
      id: 'area',
      cells: ['Área efetiva do cartucho de 10"', 'sob consulta', '0,77\u00a0m²', '0,38\u00a0m²'],
      highlight: false,
    },
    {
      id: 'comprimentos',
      cells: ['Comprimentos', '1,5" a 30"', '2,5" a 30"', '2,5" a 40"'],
      highlight: false,
    },
    {
      id: 'materiais',
      cells: [
        'Materiais em contato',
        'FDA 21\u00a0CFR\u00a0177, USP\u00a0Classe\u00a0VI',
        '21\u00a0CFR\u00a0177, EC\u00a01935/2004, USP\u00a0Classe\u00a0VI',
        'FDA 21\u00a0CFR\u00a0177, USP\u00a0Classe\u00a0VI',
      ],
      highlight: false,
    },
  ],
  /** Rodapé da tabela: onde vai o que não cabe em célula. */
  note: 'Dados das fichas Parker domnick hunter. Conexões e outras condições sob consulta.',
  /** Ícone do rodapé. */
  noteIcon: 'info' satisfies IconName,
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  columns: readonly string[]
  rows: readonly SpecRow[]
  note: string
  noteIcon: IconName
}
