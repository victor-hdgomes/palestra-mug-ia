# MUG Design Kit — notas extraídas

Fonte: [MUG - Design Kit](https://docs.google.com/presentation/d/1IM7YOgcuGklF2dctPBIbGh0UUdg84Cfpud1irlqBYjg/edit)
(14 slides, "LAST UPDATED October 2026"). Prints em `design-kit/`.

## Regras de uso declaradas no kit

1. **Always start with a new copy** — duplicar asset existente, trocar cidade/imagem.
2. **Download, don't screenshot** — File > Download > Selected Slide (PNG); fundo transparente para logos.
3. **Do not edit, just rewrite** — não mudar ordem nem tamanho dos itens; só trocar o texto.
4. **Request new templates** — não criar algo novo fora do kit; pedir ao community team.

## Decks disponibilizados

- **MUG Event Deck Slides** — slides prontos: Introducing the Event, Agenda, Call for Speakers, Venues, Feedback, Thank You.
- **MUG Blank Presentation Template** — template para palestrantes ("If you are a speaker on your event, please use it").

## Paleta (extraída do DOM do Google Slides)

| Token | Hex | Uso |
|---|---|---|
| Slate / base escura | `#001E2B` | fundo padrão dos slides de conteúdo |
| Spring Green | `#00ED64` | títulos, destaques, divisores de seção (fundo sólido) |
| Green 2 | `#05B861` | camadas intermediárias das composições diagonais |
| Forest Green | `#00684A` | logo MongoDB, camadas escuras |
| Evergreen | `#023430` | sombras das composições |
| Cream / Mist | `#FDFEEC` | variação clara de fundo (banners) |
| Amber | `#FFAD00` | acento raro |
| White | `#FFFFFF` | texto corpo sobre fundo escuro |

## Tipografia

- Títulos: **Special Gothic Expanded One** (caixa alta, muito expandida — o "MUG DESIGN KIT" da capa).
- Subtítulos / eyebrow: **Special Gothic Condensed One**.
- Corpo: sans neutra (no Slides sai Arial; no site uso Inter como stand-in do Euclid Circular A da MongoDB).
- Código: mono (JetBrains Mono).

## Elementos de layout recorrentes

- **Rodapé fixo**: folha MongoDB + wordmark à esquerda, microtexto `BUILD ANYTHING. CHANGE EVERYTHING.` ao centro-esquerda, número do slide à direita.
- **Divisor de seção**: fundo `#00ED64` 100%, numeral gigante branco (`01`) + título em duas linhas, alinhado à esquerda.
- **Composições geométricas**: retângulos/chevrons diagonais empilhados em camadas de verde (claro → escuro), saindo da direita ou subindo em "montanha". Usadas na capa e nos banners.
- **Cards**: caixa com borda fina verde sobre fundo escuro, título branco, corpo cinza-claro, link sublinhado em verde.
- **Listas numeradas**: numeral gigante verde + régua horizontal + título + descrição (padrão em 3 colunas).

## Deck do co-palestrante

Fonte: [MQL_VS_SQL](https://docs.google.com/presentation/d/1JqJxhFjJ3xv7c3c_bW0FkJ4d2aGqvBdxyG-HCQn40fA/edit) — prints em `co-speaker/`.

- **Evento**: MongoDB User Group Brasília — Faculdade CCI — **28/11**.
- **Palestrante**: Filipe Neves, líder da MUG Brasília (7+ anos, arquiteto de software, certificado MongoDB, autor MongoDB + C#, dev.to/filipe_neves).
- **Título**: MQL VS SQL — subtítulo "PENSANDO DIFERENTE SOBRE DADOS".
- **Agenda dele**: 01 Dois jeitos de pensar · 02 MQL na prática lado a lado com SQL · 03 Modelagem · 04 Caso real: engenharia de uma barra de busca · 05 Quando usar cada um.
- **Trilha da MUG Brasília**: 1) Comunidade + Onboard MongoDB · 2) MongoDB CRUD (com AWS) · 3) Hoje: MQL vs SQL.
- Estilo: fundo `#001E2B`, título em condensada verde caixa alta, blocos SQL/MQL lado a lado com label acima, avatar circular do palestrante na capa.

### Como conecto com ele

Ele fecha com **"pensando diferente sobre dados"**. Eu abro com **"pensando diferente sobre IA"** — mesmo verbo, outro objeto.
A ponte literal: ele mostra que *o formato da consulta é o formato do dado*; eu mostro que *o formato do teste tem que ser o formato da saída* — e a saída de um agente não é determinística, então o teste também não pode ser.
