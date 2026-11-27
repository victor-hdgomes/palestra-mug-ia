# Palestra MUG Brasília

**Como as empresas estão usando IA hoje**
Da etapa do processo seletivo até a linha de receita: o que elas já mudaram, que profissional elas procuram e o que ainda não conseguem provar.

Evento: **Data & AI in Practice**, MongoDB User Group Brasília.
Sábado, 28 de novembro de 2026, das 09:00 às 12:00, Faculdade CCI.
Palestrantes: Victor Gomes (PowerComm) e Filipe Neves (Zetti), com **MQL vs SQL**.
56 slides, a manhã inteira em um arquivo só: abertura da comunidade, a palestra do Filipe sobre MQL e SQL, a palestra sobre IA e o fecho compartilhado.

## O que tem aqui

```
palestra-mug-ia/
├── research/
│   ├── DESIGN-SYSTEM.md      paleta e layouts do MUG Design Kit
│   ├── DADOS-E-FONTES.md     rodada 1: cada número com fonte e ressalva
│   ├── RODADA-2.md           rodada 2: etapas de entrevista, carreira, tipagem, testes, Playbook
│   ├── design-kit/           prints do Design Kit
│   └── co-speaker/           prints do deck do Filipe
└── site/
    ├── index.html            os 56 slides
    ├── styles.css            sistema visual, tela cheia
    ├── deck.js               navegação e transições
    ├── raffle.js             sorteio ao vivo
    ├── server.py             servidor local estático do deck
    ├── logo-mongodb*.svg     logo oficial da MongoDB, versão clara e escura
    ├── qr-mugfeedback.svg    QR oficial de feedback (mdb.link/mugfeedback)
    ├── qr-mug-brasilia.svg   QR do grupo (mdb.link/mug-brasilia)
    ├── qr-linkedin.svg       QR do seu LinkedIn
    ├── qr-skill.svg          QR do Skill Badge (mdb.link/mug-brasilia-skill)
    ├── qr-whatsapp.svg       QR do grupo de WhatsApp da MUG
    ├── qr-speakercall.svg    QR da chamada para palestrantes
    ├── qr-venuecall.svg      QR da chamada para espaços
    ├── qr-usergroups.svg     QR dos User Groups da MongoDB
    └── victor-gomes.webp     sua foto, usada no avatar da capa e do fecho
```

## Rodar

Servidor já registrado em `.claude/launch.json` da raiz, nome `palestra-mug-ia`, porta 4321.

```bash
python palestra-mug-ia/site/server.py 4321
```

Ele serve os arquivos sem cache e mapeia `/links` para `links.html`, igual à Vercel.

## Controles

| Tecla | Ação |
|---|---|
| `→` `espaço` `PageDown` | próximo slide |
| `←` `PageUp` | slide anterior |
| `Home` / `End` | primeiro / último |
| `O` | visão geral |
| `F` | tela cheia |
| clique na direita/esquerda | avança / volta |

A URL guarda o slide (`#/12`) e responde a mudança de hash, então dá para abrir direto num ponto.

## A história

Uma pergunta só: **onde a IA já entrou nas empresas e o que elas conseguem provar sobre ela**. Quatro portas, cada uma abrindo a seguinte.

| Slides | Bloco | O fio |
|---|---|---|
| 1 | Banner do evento | Abre a manhã, antes de qualquer fala |
| 2 a 6 | **MUG Brasília** | O que é um MUG, o grupo em 2026, como ajudar a construir e a mudança do Meetup para o Luma |
| 7 a 29 | **MQL vs SQL**, Filipe Neves | Dois jeitos de guardar o mesmo pedido, MQL lado a lado com SQL, modelagem e quando usar cada banco |
| 30 a 32 | Abertura da palestra sobre IA | Capa, quem fala, mapa das quatro áreas |
| 33 a 36 | **01 Recrutamento e seleção** | A entrevista ganhou uma rodada de IA sem perder a de algoritmo, a prova da Meta com IA do lado e a regra que não mudou: pensar antes de fazer |
| 37 a 41 | **02 Engenharia** | Span por gestor subindo, a camada do meio encolhendo, os três caminhos de carreira, tipagem voltando e teste virando gargalo |
| 42 a 46 | **03 Produto e receita** | OKR e KPI com IA dentro, a gravata-borboleta do ciclo de receita, cobrar por trabalho feito no lugar de acesso, RevOps |
| 47 a 50 | **04 Operação e qualidade** | Software contra agente, as três formas de avaliar, o dataset como ativo e o ciclo de observabilidade |
| 51 a 56 | Fecho compartilhado | Cinco coisas para levar, participe da MUG com QR, feedback oficial, sorteio ao vivo, Skill Badge e encerramento |

A costura entre os blocos é a mesma frase dita de formas diferentes: **quando fica difícil julgar a saída, conserte o instrumento de medida**. Ela aparece na rubrica da entrevista, no grupo de controle do experimento e no dataset de avaliação. O slide 48 fecha o ciclo em voz alta: a linha de teste da tabela é o que a entrevista do bloco 01 passou a cobrar, ou seja, a entrevista cobra hoje o que a empresa ainda não sabe fazer.

## Abertura da comunidade (slides 2 a 6)

Cinco slides antes da palestra, para apresentar o grupo a quem chegou pela primeira vez. Saíram do deck `MUG_Brasilia_Comunidade` da organização, reescritos no sistema visual daqui.

| Slide | O que diz |
|---|---|
| 2 | Capa: MUG Brasília, MongoDB User Group |
| 3 | O que é um MUG: global, local, aberto |
| 4 | O grupo em 2026: 3 encontros, 309 inscrições somadas, nota 5,0, e a linha do tempo dos três |
| 5 | Como ajudar: palestrar, sediar, divulgar |
| 6 | **Saímos do Meetup, agora é no Luma**, com o QR do calendário e o do WhatsApp |

A mudança de plataforma é o ponto do bloco. `mdb.link/mug-brasilia` já redireciona para `luma.com/mug-brasilia`, então o QR que já existia continua valendo. O segundo QR leva ao grupo de WhatsApp.

Os números dos encontros vêm do Meetup e do Luma do grupo, novembro de 2026. A contagem de 517 membros ficou no Meetup e aparece no slide 6 como motivo para entrar no Luma, não como número do grupo hoje.

## MQL vs SQL, a palestra do Filipe (slides 7 a 29)

Veio do deck `MQL_VS_SQL`, que o Filipe pediu para juntar com o desta palestra, e foi reescrito no sistema visual daqui. O exemplo que atravessa o bloco é um pedido de delivery, guardado dos dois jeitos.

| Slides | O que tem |
|---|---|
| 7 a 9 | Capa, agenda e quem é o Filipe |
| 10 a 14 | **01 Dois jeitos de pensar**: as três tabelas contra um documento, e o dicionário de bolso |
| 15 a 21 | **02 MQL na prática**: `find`, operadores, array sem JOIN, pipeline de agregação, `$lookup` e update atômico |
| 22 a 25 | **03 Modelagem**: a regra de ouro, embutir ou referenciar, e o mito do "sem schema" |
| 26 a 29 | **04 Conclusão**: quando usar cada um, três ideias para levar e por onde começar |

O código usa um componente novo, `.vs` com dois `.cod`, SQL à esquerda e MQL à direita. Dentro do `<pre>`, `<em>` pinta palavra reservada de SQL, `<b>` pinta operador e método do MongoDB, `<i>` pinta string e número, `<u>` pinta comentário. Slides com muito código levam a classe `slide--cod`, que reduz a unidade base.

### O que ficou de fora, e por quê

- **Desafio relâmpago** e **A resposta**, a dupla do `$unwind`: tiradas a pedido do Victor.
- **Caso real: a engenharia de uma barra de busca**, que eram nove slides com índice invertido, BM25, Atlas Search e os números do experimento: tirados a pedido do Victor. Com isso o bloco 05 virou 04.
- **Comunidade + trilha até aqui**: já está nos slides 2 a 6.
- **Get involved** e **How did we do?**: viraram os slides 52 e 53, no fecho compartilhado, junto dos QR que já estavam lá.

## Transições

Cada transição diz o que vem pela frente, e **a cor da animação acompanha o fundo do slide que está chegando**. Entrar num divisor âmbar traz faixas em tons de âmbar, não em verde.

| Efeito | Quando entra |
|---|---|
| `panels` | divisores de bloco e o slide de feedback |
| `bars` | slides de número, crescendo do chão como gráfico |
| `rows` | tabelas, listas e grades |
| `expand` | capa, gêmeo digital e encerramento |
| `push` | dentro do mesmo assunto, sem interromper |

Controlado por `data-tr` e `data-bg` em cada `<section class="slide">`. A paleta por fundo fica em `PALETTE` dentro de `deck.js`.

## Fidelidade ao MUG Playbook

Tipografia e cor agora saem do Playbook, não de escolha minha:

- Corpo em **Special Gothic**, títulos e numerais em **Special Gothic Condensed One** aplicada em negrito.
- Cores: `#001E2B`, `#FFFFFF`, `#00ED64`, `#FFAD00`, `#FF4F00`, `#FDFFF5`.
- **Divisores trocam de cor a cada bloco**, como no Playbook: 01 âmbar, 02 laranja, 03 verde, 04 creme.
- Logo oficial da MongoDB, trocando entre versão clara e escura conforme o fundo.

### O que entrou por causa do Playbook

A lista de Quick Links do Playbook mostra o que o MUG Event Deck Slides já traz pronto, e portanto o que se espera num evento. Faltavam três coisas no deck e foram adicionadas:

1. **Código de conduta do evento** (slide 3).
2. **Feedback do evento com QR** (slide 28).
3. **Entre na MUG e redes** (slide 29, junto do obrigado).

Ainda cabe, se você quiser e sobrar tempo: slide de chamada para palestrantes, slide de chamada para locais e template de competição (trivia, geoguessr, typeracer).

## O que falta você preencher

Nada. Todos os marcadores saíram do deck.

Se quiser trazer o dado de horário da sua empresa depois, o lugar natural é o slide **Parar de vender acesso e passar a vender trabalho feito** (slide 45), logo abaixo do exemplo da saudação do Claude.

Os QR codes já estão prontos e não dependem de internet no dia.

## Sorteio (slide 54)

A lista de participantes é **colada na mão**. Nada de LinkedIn, nada de servidor: você junta os nomes como quiser, inscrição na porta, papel, planilha, e traz para cá.

**Como usar.** Cole a lista no campo, com um nome por linha. O Ctrl+V funciona em qualquer ponto do slide, não precisa clicar no campo antes. Escolha quantos ganhadores e clique em **Sortear**.

O campo aceita lista suja: tira numeração como `1)`, marcadores de lista, cabeçalho tipo "Nome", ponto e vírgula no fim e linhas vazias. Nome repetido entra uma vez só, mesmo escrito em caixa diferente.

Quem já ganhou sai da urna e não volta, nem recarregando a página. **Limpar urna** esvazia a lista, **Zerar sorteados** apaga o histórico e devolve todo mundo.

### O slide do Skill Badge

Logo depois do sorteio vem o slide âmbar com o QR do **mdb.link/mug-brasilia-skill**, e o link escrito embaixo para quem preferir digitar. O link leva ao Skill Check do curso **CRUD Operations in MongoDB** na MongoDB University, que entrega o **MongoDB CRUD Operations Skill Badge**. A página pede o e-mail antes de começar, e o comprovante de horas sai só para quem responder.

### A tela do pódio

Quando o sorteio termina, abre sozinha uma tela cheia com o nome dos ganhadores em letra grande, confete nas cores da marca, o nome do evento em cima, a data embaixo e a logo da MongoDB no canto. É a tela para chamar o pessoal na frente e tirar a foto.

O tamanho do nome se ajusta: um ganhador ocupa a tela inteira, dois ou três ficam empilhados, e de quatro em diante vai para duas colunas.

**Para sair:** clique em qualquer ponto da tela, aperte qualquer tecla, ou use o botão *Fechar* no canto. A própria tela avisa isso embaixo. O botão **Mostrar na tela** reabre o último resultado, caso você feche sem querer no meio da foto.

Não dependa só de Esc: em tela cheia o Esc sai da tela cheia antes de chegar no pódio. Por isso qualquer tecla serve.

### Limites honestos

- O estado fica no navegador, então use a **mesma janela** do começo ao fim do sorteio.
- Recarregar a página mantém a lista e o histórico. Trocar de navegador ou abrir uma aba anônima começa do zero.

## Pendências de acesso

O segundo link de Design Kit enviado (`1Jynp5RDg3MDwOXQGghlSquEsn5Pb_VFswNwckSifplY`) pede login do Google e não abriu. O Design Kit analisado é outro arquivo e abre normalmente. Se o novo tiver algo diferente, precisa ser compartilhado como "qualquer pessoa com o link".

## Decisões de redação

O texto evita travessão, listas com ritmo repetido e construções do tipo "não é X, é Y", que são as marcas mais reconhecíveis de texto gerado. Vale também para o que você acrescentar.
