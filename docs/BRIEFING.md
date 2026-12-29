# Registro da LP — PROFILTRO, ar e gases (LP 04)

Este arquivo registra de onde veio cada coisa e onde a página se afasta do padrão, para o projeto ser retomado sem a conversa que o originou. O briefing do cliente e os originais ficam fora do repositório, que é público.

## Origem

| Campo               | Valor                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| Ficha de execução   | `docs/FICHA-LP.md`, de 23/12/2026, validada por `npm run ficha`                                         |
| Material do cliente | Briefing organizado da LP 04 (22/12/2026) e pacote de imagens, fora do git                              |
| Layout              | O mesmo da LP 01 (Filtração e drenos), a pedido do responsável: estrutura igual, conteúdo novo          |
| Padrão              | B2 LP Starter 2.8.0. O briefing cita a 2.9.0, que não existe no starter                                 |
| Fora desta execução | Grupos Vapor culinário (LP 05) e Líquidos (LP 06) e as demais LPs                                       |
| Publicação          | Vercel, projeto `lp-04-profiltro`; branch `wp-build` gerada pelo GitHub Actions para o plugin WordPress |

## Campanha

| Campo                        | Valor                                                                                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Campanha                     | 03 Processos, grupo Ar e gases                                                                                                                  |
| Palavra-chave principal      | `filtro ar estéril industrial`, na forma "filtro de ar estéril industrial": no H1 e no título da aba                                            |
| Área atendida                | Brasil, exceto RJ. A página diz "indústrias de todo o país" nas provas do topo, no selo e no texto da cotação: é o texto provisório do briefing |
| URL do anúncio               | `/processo-ar-gases` abre a mesma página                                                                                                        |
| Âncora de sitelink           | `#solucoes` (vitrine) e `#cotacao`                                                                                                              |
| Negativas e claims proibidos | `campaign` em `src/data/site.ts`; o `check:lp` falha se um claim proibido entrar na página                                                      |

| Família                         | Bloco que responde                    | Situação   |
| ------------------------------- | ------------------------------------- | ---------- |
| produto, modelo, marca          | vitrine e tabela técnica              | coberta    |
| contaminação em gases           | diferenciais                          | coberta    |
| fermentação, envase, laticínios | aplicações                            | coberta    |
| fornecedor, cotação e reposição | dados para enviar, selos e formulário | coberta    |
| preço                           | nenhum: a página não fala de preço    | **lacuna** |

## Regras de texto

Nada de esterilidade total nem de "remove todas as bactérias". FDA, EC e USP aparecem só como dado da ficha na tabela, nunca como selo. Sem prazo de entrega.

## Topo da página

Mesmo desenho da LP 01, com o título e o subtítulo do briefing. "Atendimento exclusivo para indústrias", do briefing, virou "Atendimento B2B para indústrias": "exclusivo" está nos claims proibidos.

Em 29/12/2026 a foto do topo virou a imagem da Parker com cápsulas e cartuchos, enviada pelo responsável. Saíram dela a barra preta, a logo e a faixa amarela do canto; o fundo foi alargado para a curva não cortar os filtros. Parte do texto das etiquetas não é legível, e as cápsulas não estão entre os produtos da página.

Os cinco cards de "O que você precisa resolver?" são as quatro aplicações do briefing mais a reposição, e já preenchem o "Interesse" na cotação.

## Vitrine

São três cartuchos, e o padrão pede pelo menos seis itens. Para manter o layout, a vitrine tem três cards e um card azul para quem não sabe qual pedir. O mínimo do contrato foi baixado para 3 em `lp.manifest.json`.

## Tabela e dados para a cotação

Os três cartuchos em colunas. No celular, o nome da característica ocupa a linha inteira e os valores ficam embaixo.

Dois dados que o briefing dava como ausentes estão nas imagens das fichas, no site da PROFILTRO, e entraram na tabela: os 120 ciclos de esterilização do TETPOR AIR (autoclave e SIP, 30 min a 142 °C) e os comprimentos dos três. A área efetiva do TETPOR II não está na ficha: a tabela diz "sob consulta".

Os seis dados para a cotação são os do briefing.

## Aplicações e perguntas

Os quatro textos e as quatro perguntas são os do briefing.

## Diferenciais

O título é a frase de autoridade do briefing. "Integridade testada" cita só o BIO-X e o TETPOR AIR, os dois cuja ficha fala em teste antes do envio.

## Cotação e rodapé

Iguais aos da LP 01. Mudam as opções de "Interesse" e o exemplo do campo técnico. No WordPress, o formulário do plugin entra dentro do cartão branco: se ele trouxer fundo ou borda próprios, desligue no plugin.

## Emendas entre as seções

Cada seção termina com os cantos de baixo em curva, e a seguinte sobe por trás dela. Para criar outra: `seam-end` e um `z-index` maior na seção de cima; `seam-start` na de baixo. O raio é o `--spacing-seam`, em `src/styles/global.css`.

## Desvios do padrão

Os componentes redesenhados vêm da LP 01. Nenhum botão leva ao WhatsApp: todo CTA é link para `#cotacao`. O CTA secundário é "Enviar dados do processo".

### Chat e formulário na Vercel

Os dois shortcodes dependem do plugin de atendimento do WordPress. Na Vercel ele não roda, e o visitante veria o texto do shortcode. Por isso `src/pages/index.astro` escolhe pela variável `VERCEL`, que só existe na build da Vercel:

| Build                       | Chat, abaixo dos cards do topo    | Seção de cotação                               |
| --------------------------- | --------------------------------- | ---------------------------------------------- |
| Vercel                      | Nada                              | `provisorio/FormCotacao.astro` + `api/lead.js` |
| Qualquer outra (`wp-build`) | `[atendimento_chat id="default"]` | `[atendimento_form id="default-form"]`         |

Os valores dos shortcodes são os padrões do plugin: o briefing não informou outros.

## Imagens

| Arquivo em `src/assets`                          | Origem                                                                                                                                                                                               |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `vitrine/produto-1.png` a `produto-3.png`        | Pacote do cliente, recortadas do fundo original e sem o reflexo: TETPOR II, TETPOR AIR e BIO-X                                                                                                       |
| `LOGO.png`                                       | A mesma da LP 01, do catálogo em PDF do site da PROFILTRO                                                                                                                                            |
| `heroBg.jpg`                                     | Imagem da Parker enviada pelo responsável em 29/12/2026, com o fundo alargado                                                                                                                        |
| `diferenciais/cenario.jpg`                       | **Ilustrativa:** o mesmo ambiente da LP 01                                                                                                                                                           |
| `diferenciais/pessoa.png`                        | **Montagem:** HIGH FLOW BIO-X (girado) e TETPOR AIR, com sombra e reflexo                                                                                                                            |
| `aplicacoes/aplicacao-1.png` a `aplicacao-4.png` | Fotos do site da PROFILTRO, só recortadas: tanques de inox, envase, vasos sanitários domnick hunter e área limpa. A de laticínios mostra os vasos, não um laticínio, e o original é pequeno (365 px) |
| `og.jpg`                                         | Imagem de compartilhamento, com a arte e o título do topo                                                                                                                                            |

As montagens são ilustrativas: não mostram uma instalação da PROFILTRO, e o tamanho de um produto ao lado do outro não está em escala. Troque pelas fotos reais quando o cliente enviar.

## Conflitos com o padrão

| O que o material pedia                                   | O que entrou no lugar                                            |
| -------------------------------------------------------- | ---------------------------------------------------------------- |
| CTA "Solicitar avaliação técnica" e "Enviar solicitação" | "Solicite sua cotação", o vocabulário do padrão                  |
| Formulário com campos definidos na página                | Shortcode no WordPress; na Vercel, o provisório com esses campos |
| Telefone, e-mail e WhatsApp no bloco do formulário       | Nada: não entram na página                                       |
| Navegação por âncoras                                    | Sem menu; as âncoras existem só para sitelinks                   |

## Pendências

| O que falta                                                                 | Quem resolve      |
| --------------------------------------------------------------------------- | ----------------- |
| **Destino dos leads** (plugin no WordPress ou `LEAD_WEBHOOK_URL` na Vercel) | agência           |
| Valores dos shortcodes de chat e formulário                                 | agência           |
| Domínio e URL final (`site.url` ainda é o endereço da Vercel)               | cliente           |
| Medição: `PUBLIC_GTM_ID` na Vercel                                          | agência           |
| Como dizer a área atendida, já que a campanha exclui o RJ                   | cliente           |
| Área efetiva do HIGH FLOW TETPOR II e a linha mais vendida                  | cliente           |
| Clientes da PROFILTRO que usam estes cartuchos e autorizam aparecer         | cliente           |
| Documento de autorização de uso da marca Parker                             | cliente           |
| Fotos reais de aplicação e de instalação, vetor da logo e CEP               | cliente           |
| Pergunta sobre preço, família sem resposta na página                        | cliente e agência |

## Estado da entrega

- [x] `check:lp`, lint, prettier, tipos e as duas builds passam em 23/12/2026
- [x] Padrão B2 versão `2.8.0`
- [ ] Destino dos leads configurado

`npm run ficha` e `npm run verify` usam a biblioteca `LP-STARTER-B2`, que não acompanha este repositório. Sem ela, rode as etapas do CI: `check:lp`, `lint`, `format:check` e `build`.
